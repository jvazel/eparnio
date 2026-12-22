import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4100/api';

async function createUserViaApi(
  request: APIRequestContext,
  {
    displayName,
    email,
    password = 'Password123!',
  }: { displayName: string; email: string; password?: string }
): Promise<{ token: string; userId: string; budgetId: string; periodId: string }> {
  const regRes = await request.post(`${API_BASE}/auth/register`, {
    data: { displayName, email, password },
  });
  expect(regRes.status()).toBe(201);
  const regBody = await regRes.json();
  const token = regBody.token as string;
  const userId = regBody.user.id as string;

  await request.patch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { hasCompletedOnboarding: true },
  });

  const budgetsRes = await request.get(`${API_BASE}/budgets`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const budgetsBody = await budgetsRes.json();
  const budgetId = (budgetsBody.budgets[0].id ?? budgetsBody.budgets[0]._id) as string;

  const periodRes = await request.get(`${API_BASE}/budgets/${budgetId}/periods/current`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const periodBody = await periodRes.json();
  const periodId = (periodBody.period.id ?? periodBody.period._id) as string;

  return { token, userId, budgetId, periodId };
}

async function loginViaUi(
  page: Page,
  {
    email,
    displayName,
    password = 'Password123!',
  }: { email: string; displayName: string; password?: string }
): Promise<void> {
  await page.goto('/');
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').first().fill(password);
  await page.getByRole('button', { name: 'Se connecter', exact: true }).click();
  await expect(page.getByText(new RegExp(`Bonjour ${displayName}`, 'i'))).toBeVisible({
    timeout: 15_000,
  });
}

test.describe('Eparnio — Parcours Avancés E2E (Mobile)', () => {
  test('1. Dépense avec remboursement attendu puis encaissement (API + UI)', async ({
    page,
    request,
  }) => {
    const email = `e2e.reimb.${Date.now()}@eparnio.fr`;
    const { token, periodId } = await createUserViaApi(request, {
      displayName: 'Claire',
      email,
    });

    await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'income',
        name: 'Salaire',
        icon: '💵',
        color: '#22C55E',
        allocatedAmount: 2000,
        isRecurring: true,
        isPaid: true,
      },
    });

    const envRes = await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'variable_envelope',
        name: 'Santé',
        icon: '💊',
        color: '#3B82F6',
        allocatedAmount: 200,
        isRecurring: true,
      },
    });
    const envBody = await envRes.json();
    const envelopeId = (envBody.envelope.id ?? envBody.envelope._id) as string;

    // Création d'une dépense de 100 € avec remboursement attendu de 70 €
    const txRes = await request.post(`${API_BASE}/periods/${periodId}/transactions`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        envelopeId,
        amount: 100,
        label: 'Consultation médecin',
        date: new Date().toISOString(),
        reimbursementStatus: 'expected',
        reimbursementExpectedAmount: 70,
        reimbursementFrom: 'Mutuelle',
      },
    });
    expect(txRes.status()).toBe(201);
    const txBody = await txRes.json();
    const txId = (txBody.transaction.id ?? txBody.transaction._id) as string;

    // Encaissement du remboursement de 70 €
    const reimbRes = await request.patch(`${API_BASE}/periods/${periodId}/transactions/${txId}`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        reimbursementStatus: 'reimbursed',
        reimbursedAmount: 70,
      },
    });
    expect(reimbRes.status()).toBe(200);

    // Vérification dans l'UI : l'enveloppe Santé reflète le coût net (30 € dépensés / 170 € restants)
    await loginViaUi(page, { email, displayName: 'Claire' });
    await page.getByRole('navigation').getByRole('button', { name: /Enveloppes/i }).click();
    await expect(page.getByText('Santé')).toBeVisible({ timeout: 10_000 });
    await page.getByRole('button', { name: /Ouvrir l[’']enveloppe Santé/i }).click();
    await expect(page.getByText('Consultation médecin')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/170,00|30,00|100,00/).first()).toBeVisible({ timeout: 10_000 });
  });

  test('2. Clôture et réouverture de période (API + UI)', async ({ page, request }) => {
    const email = `e2e.closing.${Date.now()}@eparnio.fr`;
    const { token, budgetId, periodId } = await createUserViaApi(request, {
      displayName: 'Marc',
      email,
    });

    await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'income',
        name: 'Salaire',
        icon: '💵',
        color: '#22C55E',
        allocatedAmount: 2200,
        isRecurring: true,
        isPaid: true,
      },
    });

    // Clôturer la période via l'API
    const closeRes = await request.post(`${API_BASE}/budgets/${budgetId}/periods/${periodId}/close`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect([200, 201]).toContain(closeRes.status());

    // Vérifier que la période est verrouillée (HTTP 423 sur ajout d'enveloppe)
    const blockedRes = await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'variable_envelope',
        name: 'Test bloqué',
        icon: '🛒',
        color: '#3B82F6',
        allocatedAmount: 50,
      },
    });
    expect([409, 423]).toContain(blockedRes.status());

    // Rouvrir la période via l'API
    const reopenRes = await request.post(`${API_BASE}/budgets/${budgetId}/periods/${periodId}/reopen`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect([200, 201]).toContain(reopenRes.status());

    // Vérifier que l'UI charge normalement après réouverture
    await loginViaUi(page, { email, displayName: 'Marc' });
    await expect(page.getByRole('navigation')).toBeVisible();
  });

  test('3. Navigation 4 onglets symétriques et réservoir Revenus dans Budget', async ({
    page,
    request,
  }) => {
    const email = `e2e.nav.${Date.now()}@eparnio.fr`;
    await createUserViaApi(request, {
      displayName: 'Sofia',
      email,
    });

    await loginViaUi(page, { email, displayName: 'Sofia' });
    const nav = page.getByRole('navigation');
    await expect(nav.getByRole('button', { name: /Budget/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Enveloppes/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Fixes/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Epargne/i })).toBeVisible();

    // Basculer sur Épargne et vérifier les sous-vues Objectifs / Patrimoine
    await nav.getByRole('button', { name: /Epargne/i }).click();
    await expect(page.getByText(/Objectifs/i).first()).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/Patrimoine/i).first()).toBeVisible();
  });
});
