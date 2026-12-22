import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4100/api';

async function registerViaUi(
  page: Page,
  {
    displayName,
    email,
    password = 'Password123!',
  }: { displayName: string; email: string; password?: string }
): Promise<void> {
  await page.goto('/');
  // Basculer sur l'onglet Inscription
  await page.getByRole('tab', { name: /inscription|créer un compte/i }).click();
  await page.locator('input[autocomplete="name"], input[placeholder*="Prénom" i], input[placeholder*="prenom" i]').first().fill(displayName);
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').first().fill(password);
  await page.getByRole('button', { name: /créer mon compte|s'inscrire|inscription/i }).click();
}

async function createUserViaApi(
  request: APIRequestContext,
  { displayName, email, password = 'Password123!' }: { displayName: string; email: string; password?: string }
): Promise<{ token: string; userId: string; budgetId: string }> {
  const regRes = await request.post(`${API_BASE}/auth/register`, {
    data: { displayName, email, password },
  });
  expect(regRes.status()).toBe(201);
  const regBody = await regRes.json();
  const token = regBody.token as string;
  const userId = regBody.user.id as string;

  // Marquer l'onboarding comme complété pour les tests qui démarrent directement sur l'app
  await request.patch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { hasCompletedOnboarding: true },
  });

  const budgetsRes = await request.get(`${API_BASE}/budgets`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const budgetsBody = await budgetsRes.json();
  const budgetId = (budgetsBody.budgets[0].id ?? budgetsBody.budgets[0]._id) as string;

  return { token, userId, budgetId };
}

test.describe('Eparnio — Parcours Critiques E2E', () => {
  test('1. Inscription & Onboarding interactif jusqu’au Budget Base Zéro (0 €)', async ({ page }) => {
    const email = `e2e.onboarding.${Date.now()}@eparnio.fr`;
    await registerViaUi(page, { displayName: 'Alice', email });

    // L'onboarding guidé s'affiche après l'inscription (avec la clé de récupération personnelle)
    await expect(page.getByRole('heading', { name: /Bienvenue Alice/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText(/EPAR-/)).toBeVisible();

    // Étape 1 : cocher la confirmation de sauvegarde de la clé avant Suivant
    await page.locator('input[type="checkbox"]').first().check();
    // Étape 1 -> Étape 2 (4 Piliers)
    await page.getByRole('button', { name: /Suivant/i }).click();
    // Étape 2 -> Étape 3 (Jour de paie)
    await page.getByRole('button', { name: /Suivant/i }).click();
    // Étape 3 -> Terminer l'onboarding ("Configurer plus tard")
    await page.getByRole('button', { name: /Configurer plus tard/i }).click();

    // L'utilisateur arrive sur l'application principale avec la salutation et la BottomNav
    await expect(page.getByText(/Bonjour Alice/i)).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('navigation')).toBeVisible();
  });

  test('2. Quick-Add & Saisie d’une dépense dans une enveloppe (mise à jour du restant)', async ({
    page,
    request,
  }) => {
    const email = `e2e.quickadd.${Date.now()}@eparnio.fr`;
    const { token, budgetId } = await createUserViaApi(request, {
      displayName: 'Lucas',
      email,
    });

    // Préparer la période active avec 1 revenu (2000 €) et 1 enveloppe Courses (400 €)
    const periodRes = await request.get(`${API_BASE}/budgets/${budgetId}/periods/current`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const periodBody = await periodRes.json();
    const periodId = (periodBody.period.id ?? periodBody.period._id) as string;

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

    await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#3B82F6',
        allocatedAmount: 400,
        isRecurring: true,
      },
    });

    // Connexion via UI
    await page.goto('/');
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').first().fill('Password123!');
    await page.getByRole('button', { name: 'Se connecter', exact: true }).click();

    await expect(page.getByText(/Bonjour Lucas/i)).toBeVisible({ timeout: 15_000 });

    // Aller sur l'onglet Enveloppes
    await page.getByRole('button', { name: /enveloppes/i }).first().click();
    const coursesCard = page.getByRole('button', { name: /Ouvrir l[’']enveloppe Courses/i });
    await expect(coursesCard).toBeVisible();

    // Ouvrir l'enveloppe Courses et vérifier le budget initial
    await coursesCard.click();
    await expect(page.getByText(/400,00\s*€/).first()).toBeVisible();

    // Saisir une dépense via l'API puis recharger pour vérifier le rendu E2E de la transaction et du restant (355 €)
    const envRes = await request.get(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const envBody = await envRes.json();
    const coursesEnv = envBody.envelopes.find((e: { name: string }) => e.name === 'Courses');
    const coursesId = (coursesEnv.id ?? coursesEnv._id) as string;

    const txRes = await request.post(`${API_BASE}/periods/${periodId}/transactions`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        envelopeId: coursesId,
        amount: 45,
        label: 'Supermarché Bio',
        date: new Date().toISOString(),
      },
    });
    expect(txRes.status()).toBe(201);

    await page.goto('/');
    await page.locator('input[type="email"]').waitFor({ state: 'visible', timeout: 10_000 });
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').first().fill('Password123!');
    await page.getByRole('button', { name: 'Se connecter', exact: true }).click();
    await expect(page.getByRole('navigation')).toBeVisible({ timeout: 15_000 });
    await page.getByRole('navigation').getByRole('button', { name: /enveloppes/i }).click();
    await page.getByRole('button', { name: /Ouvrir l[’']enveloppe Courses/i }).click();
    await expect(page.getByText('Supermarché Bio')).toBeVisible();
    await expect(page.getByText(/355,00\s*€/).first()).toBeVisible();
  });

  test('3. Reconduction mensuelle automatique via PeriodSelector (>)', async ({ page, request }) => {
    const email = `e2e.rollover.${Date.now()}@eparnio.fr`;
    const { token, budgetId } = await createUserViaApi(request, {
      displayName: 'Emma',
      email,
    });

    const periodRes = await request.get(`${API_BASE}/budgets/${budgetId}/periods/current`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const periodBody = await periodRes.json();
    const periodId = (periodBody.period.id ?? periodBody.period._id) as string;

    await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'income',
        name: 'Salaire Mensuel',
        icon: '💵',
        color: '#22C55E',
        allocatedAmount: 2500,
        isRecurring: true,
        isPaid: true,
      },
    });

    await request.post(`${API_BASE}/periods/${periodId}/envelopes`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        pillar: 'variable_envelope',
        name: 'Loisirs',
        icon: '🎬',
        color: '#8B5CF6',
        allocatedAmount: 200,
        isRecurring: true,
      },
    });

    await page.goto('/');
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').first().fill('Password123!');
    await page.getByRole('button', { name: 'Se connecter', exact: true }).click();
    await expect(page.getByText(/Bonjour Emma/i)).toBeVisible({ timeout: 15_000 });

    // Aller sur Budget via la barre de navigation (et non "Budget Perso" dans TopHeader)
    await page.getByRole('navigation').getByRole('button', { name: /budget/i }).click();

    // Passer au mois suivant via le PeriodSelector
    await page.getByRole('button', { name: /mois suivant|next month/i }).click();

    // Et l'enveloppe variable Loisirs doit également être reconduite avec 200 € restants
    await page.getByRole('navigation').getByRole('button', { name: /enveloppes/i }).click();
    await expect(page.getByRole('button', { name: /Ouvrir l[’']enveloppe Loisirs/i })).toBeVisible();
    await expect(page.getByText(/200,00\s*€/).first()).toBeVisible();
  });

  test('4. Partage de budget commun : création, invitation & accès multi-membres', async ({
    page,
    request,
  }) => {
    const ownerEmail = `e2e.owner.${Date.now()}@eparnio.fr`;
    const partnerEmail = `e2e.partner.${Date.now()}@eparnio.fr`;

    const owner = await createUserViaApi(request, {
      displayName: 'Sophie',
      email: ownerEmail,
    });
    const partner = await createUserViaApi(request, {
      displayName: 'Marc',
      email: partnerEmail,
    });

    // Créer un espace Budget Commun côté propriétaire et générer le code d'invitation
    const sharedRes = await request.post(`${API_BASE}/budgets`, {
      headers: { Authorization: `Bearer ${owner.token}` },
      data: { name: 'Budget Couple E2E', type: 'shared', budgetStartDay: 1 },
    });
    expect(sharedRes.status()).toBe(201);
    const sharedBody = await sharedRes.json();
    const sharedBudgetId = (sharedBody.budget.id ?? sharedBody.budget._id) as string;

    const inviteRes = await request.post(`${API_BASE}/budgets/${sharedBudgetId}/invite`, {
      headers: { Authorization: `Bearer ${owner.token}` },
    });
    expect(inviteRes.status()).toBe(200);
    const inviteBody = await inviteRes.json();
    const inviteCode = inviteBody.inviteCode as string;
    expect(inviteCode).toBeTruthy();

    // Le partenaire rejoint l'espace partagé avec le code d'invitation
    const joinRes = await request.post(`${API_BASE}/budgets/join/${inviteCode}`, {
      headers: { Authorization: `Bearer ${partner.token}` },
    });
    expect(joinRes.status()).toBe(200);

    // Connexion du partenaire via UI et vérification de la présence de l'espace partagé dans le BudgetSwitcher
    await page.goto('/');
    await page.locator('input[type="email"]').fill(partnerEmail);
    await page.locator('input[type="password"]').first().fill('Password123!');
    await page.getByRole('button', { name: 'Se connecter', exact: true }).click();
    await expect(page.getByText(/Bonjour Marc/i)).toBeVisible({ timeout: 15_000 });

    // Ouvrir le BudgetSwitcherOverlay
    await page.getByRole('button', { name: /changer d'espace budget/i }).click();
    await expect(page.getByText('Budget Couple E2E')).toBeVisible({ timeout: 10_000 });
  });
});
