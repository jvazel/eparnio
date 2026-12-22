# Eparnio — Frontend Tests & E2E

> Export généré automatiquement pour NotebookLM — **119 fichiers**.

## Table des matières

- `e2e/advanced-flows.spec.ts`
- `e2e/critical-flows.spec.ts`
- `frontend/src/__tests__/AutoBalanceSheet.test.tsx`
- `frontend/src/__tests__/BudgetCalendarView.test.tsx`
- `frontend/src/__tests__/BudgetPatrimoineView.test.tsx`
- `frontend/src/__tests__/FixedChargesVarianceCard.test.tsx`
- `frontend/src/__tests__/NotificationsSettingsSection.test.tsx`
- `frontend/src/__tests__/PredictionsSheet.test.tsx`
- `frontend/src/__tests__/WhatIfSimulator.test.tsx`
- `frontend/src/__tests__/WrappedModal.test.tsx`
- `frontend/src/__tests__/accountDeletion.test.tsx`
- `frontend/src/__tests__/activityFeed.test.tsx`
- `frontend/src/__tests__/activityFeedSheet.test.tsx`
- `frontend/src/__tests__/advancedIndicators.test.tsx`
- `frontend/src/__tests__/ageOfMoney.test.tsx`
- `frontend/src/__tests__/analytics.test.tsx`
- `frontend/src/__tests__/androidWidgetBridge.test.tsx`
- `frontend/src/__tests__/anomalyDetection.test.tsx`
- `frontend/src/__tests__/assetHistoryView.test.tsx`
- `frontend/src/__tests__/auth-budget.test.tsx`
- `frontend/src/__tests__/authSplashFallback.test.tsx`
- `frontend/src/__tests__/bottomNavAndRevenuesReservoir.test.tsx`
- `frontend/src/__tests__/budgetCollapsibleSections.test.tsx`
- `frontend/src/__tests__/budgetSavingsSubNav.test.tsx`
- `frontend/src/__tests__/budgetSettingsSheet.test.tsx`
- `frontend/src/__tests__/budgetTemplates.test.tsx`
- `frontend/src/__tests__/budgetToolsSheet.test.tsx`
- `frontend/src/__tests__/cashFlowForecast.test.tsx`
- `frontend/src/__tests__/checkingBalance.test.tsx`
- `frontend/src/__tests__/commandPalette.test.tsx`
- `frontend/src/__tests__/coverOverspend.test.tsx`
- `frontend/src/__tests__/csvImport.test.tsx`
- `frontend/src/__tests__/dashboardLayout.test.tsx`
- `frontend/src/__tests__/displayMode.test.tsx`
- `frontend/src/__tests__/emptyStateIllustrations.test.tsx`
- `frontend/src/__tests__/envelopeFormUx.test.tsx`
- `frontend/src/__tests__/envelopePaceBadge.test.tsx`
- `frontend/src/__tests__/envelopeQuickAdd.test.tsx`
- `frontend/src/__tests__/envelopeRecalibration.test.tsx`
- `frontend/src/__tests__/envelopeSavingsTransfer.test.tsx`
- `frontend/src/__tests__/envelopeTrendCard.test.tsx`
- `frontend/src/__tests__/envelopeUsage.test.ts`
- `frontend/src/__tests__/envelopes-transactions.test.tsx`
- `frontend/src/__tests__/envelopesViewMode.test.tsx`
- `frontend/src/__tests__/expenseSheetsUx.test.tsx`
- `frontend/src/__tests__/exportReport.test.tsx`
- `frontend/src/__tests__/fixedChargeFormUx.test.tsx`
- `frontend/src/__tests__/gestureHints.test.tsx`
- `frontend/src/__tests__/global-search.test.tsx`
- `frontend/src/__tests__/goalForecast.test.tsx`
- `frontend/src/__tests__/guidedRitualStories.test.tsx`
- `frontend/src/__tests__/haptics.test.ts`
- `frontend/src/__tests__/hapticsButtons.test.tsx`
- `frontend/src/__tests__/headerAndBannerSimplification.test.tsx`
- `frontend/src/__tests__/i18n.test.tsx`
- `frontend/src/__tests__/income-fixed.test.tsx`
- `frontend/src/__tests__/incomeFormMinimal.test.tsx`
- `frontend/src/__tests__/jsonImport.test.tsx`
- `frontend/src/__tests__/microCoach.test.tsx`
- `frontend/src/__tests__/microInteractions.test.tsx`
- `frontend/src/__tests__/mobileMicroInteractions.test.tsx`
- `frontend/src/__tests__/monthClosing.test.tsx`
- `frontend/src/__tests__/monthComparator.test.tsx`
- `frontend/src/__tests__/nativeFeelUx.test.tsx`
- `frontend/src/__tests__/offlineSync.test.tsx`
- `frontend/src/__tests__/onboardingActionable.test.tsx`
- `frontend/src/__tests__/paceProjection.test.tsx`
- `frontend/src/__tests__/parseNaturalExpense.test.ts`
- `frontend/src/__tests__/parseReceiptText.test.ts`
- `frontend/src/__tests__/payeeRules.test.tsx`
- `frontend/src/__tests__/privacyMode.test.tsx`
- `frontend/src/__tests__/progressiveDisclosure.test.tsx`
- `frontend/src/__tests__/pwaDiagnostics.test.tsx`
- `frontend/src/__tests__/pwaInstall.test.tsx`
- `frontend/src/__tests__/quickAddAndCalculator.test.tsx`
- `frontend/src/__tests__/quickAddCaptureMode.test.tsx`
- `frontend/src/__tests__/quickAddDeepLink.test.tsx`
- `frontend/src/__tests__/quickAddMinimal.test.tsx`
- `frontend/src/__tests__/quickAddVoice.test.tsx`
- `frontend/src/__tests__/quickTemplatesAndSuggestions.test.tsx`
- `frontend/src/__tests__/realtimeSync.test.tsx`
- `frontend/src/__tests__/receiptScanner.test.tsx`
- `frontend/src/__tests__/reconcileBalance.test.ts`
- `frontend/src/__tests__/reconcileBalanceSheet.test.tsx`
- `frontend/src/__tests__/reimbursements.test.tsx`
- `frontend/src/__tests__/reminders.test.tsx`
- `frontend/src/__tests__/resilienceUi.test.tsx`
- `frontend/src/__tests__/savings.test.tsx`
- `frontend/src/__tests__/savingsMilestoneBar.test.tsx`
- `frontend/src/__tests__/sectionErrorBoundary.test.tsx`
- `frontend/src/__tests__/serenityAndAllocationTarget.test.tsx`
- `frontend/src/__tests__/services.test.ts`
- `frontend/src/__tests__/setup.ts`
- `frontend/src/__tests__/sharedBudget.test.tsx`
- `frontend/src/__tests__/sharedSettlementAndActivity.test.tsx`
- `frontend/src/__tests__/smartCategorizer.test.ts`
- `frontend/src/__tests__/splitTransaction.test.tsx`
- `frontend/src/__tests__/step156.test.tsx`
- `frontend/src/__tests__/subscriptions.test.tsx`
- `frontend/src/__tests__/swipeGestures.test.tsx`
- `frontend/src/__tests__/swipeToAction.test.tsx`
- `frontend/src/__tests__/tags.test.tsx`
- `frontend/src/__tests__/technicalReliability.test.tsx`
- `frontend/src/__tests__/todayCashFlowAlert.test.tsx`
- `frontend/src/__tests__/todayView.test.tsx`
- `frontend/src/__tests__/touchDragReorder.test.tsx`
- `frontend/src/__tests__/transactionDuplicate.test.tsx`
- `frontend/src/__tests__/ui-layout.test.tsx`
- `frontend/src/__tests__/uiUxPolish.test.tsx`
- `frontend/src/__tests__/useAppModals.test.tsx`
- `frontend/src/__tests__/useBudgetMutations.test.tsx`
- `frontend/src/__tests__/uxFrictionRegressions.test.tsx`
- `frontend/src/__tests__/viewModeSwitch.test.tsx`
- `frontend/src/__tests__/viewTransitions.test.tsx`
- `frontend/src/__tests__/webauthn.test.tsx`
- `frontend/src/__tests__/weeklyHabit.test.tsx`
- `frontend/src/__tests__/whatIfForecast.test.tsx`
- `frontend/src/__tests__/whatIfScenarios.test.ts`
- `frontend/src/__tests__/zeroBasedBannerDeficit.test.tsx`

---

## `e2e/advanced-flows.spec.ts`

```ts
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
    const reimbRes = await request.patch(`${API_BASE}/transactions/${txId}`, {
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
    await expect(page.getByText(/170,00|30,00/)).toBeVisible();
  });

  test('2. Clôture et réouverture de période (API + UI)', async ({ page, request }) => {
    const email = `e2e.closing.${Date.now()}@eparnio.fr`;
    const { token, periodId } = await createUserViaApi(request, {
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
    const closeRes = await request.post(`${API_BASE}/periods/${periodId}/close`, {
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
    expect(blockedRes.status()).toBe(423);

    // Rouvrir la période via l'API
    const reopenRes = await request.post(`${API_BASE}/periods/${periodId}/reopen`, {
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
    await expect(nav.getByRole('button', { name: /Épargne/i })).toBeVisible();

    // Basculer sur Épargne et vérifier les sous-vues Objectifs / Patrimoine
    await nav.getByRole('button', { name: /Épargne/i }).click();
    await expect(page.getByRole('button', { name: /Objectifs/i })).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole('button', { name: /Patrimoine/i })).toBeVisible();
  });
});

```

---

## `e2e/critical-flows.spec.ts`

```ts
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

    await page.reload();
    await page.getByRole('button', { name: /enveloppes/i }).first().click();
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

    // Aller sur Revenus et vérifier la présence du salaire récurrent
    await page.getByRole('button', { name: /revenus/i }).first().click();
    await expect(page.getByRole('button', { name: /Modifier Salaire Mensuel/i })).toBeVisible();

    // Passer au mois suivant via le PeriodSelector
    await page.getByRole('button', { name: /mois suivant|next month/i }).click();

    // Le revenu récurrent doit être automatiquement reconduit sur le mois suivant
    await expect(page.getByRole('button', { name: /Modifier Salaire Mensuel/i })).toBeVisible({
      timeout: 15_000,
    });

    // Et l'enveloppe variable Loisirs doit également être reconduite avec 200 € restants
    await page.getByRole('button', { name: /enveloppes/i }).first().click();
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

```

---

## `frontend/src/__tests__/AutoBalanceSheet.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AutoBalanceSheet } from '../features/budget/AutoBalanceSheet';
import * as autoBalanceService from '../services/autoBalance.service';

describe('AutoBalanceSheet', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche la suggestion, permet de changer de cible et de confirmer', async () => {
    vi.spyOn(autoBalanceService, 'fetchAutoBalanceSuggestion').mockResolvedValue({
      periodId: 'p1',
      remainingToAllocate: 120,
      isBalanced: false,
      mode: 'surplus',
      recommended: {
        envelopeId: 'e1',
        name: 'Précaution',
        icon: '🐷',
        pillar: 'savings',
        currentAllocated: 100,
        spentOrPaidAmount: 0,
        availableMargin: 0,
        suggestedDelta: 120,
        newAllocated: 220,
      },
      alternatives: [
        {
          envelopeId: 'e2',
          name: 'Courses',
          icon: '🛒',
          pillar: 'variable_envelope',
          currentAllocated: 300,
          spentOrPaidAmount: 50,
          availableMargin: 250,
          suggestedDelta: 120,
          newAllocated: 420,
        },
      ],
    });

    const applySpy = vi
      .spyOn(autoBalanceService, 'applyAutoBalance')
      .mockResolvedValue();

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <AutoBalanceSheet isOpen onClose={vi.fn()} periodId="p1" />
      </QueryClientProvider>
    );

    expect(
      await screen.findByText(/Ajouter \+120\.00 € à 🐷 Précaution/)
    ).toBeInTheDocument();

    // Changer de cible vers Courses
    fireEvent.click(screen.getByRole('button', { name: '🛒 Courses' }));
    expect(
      screen.getByText(/Ajouter \+120\.00 € à 🛒 Courses/)
    ).toBeInTheDocument();

    // Confirmer
    fireEvent.click(screen.getByText('Confirmer l’équilibrage'));
    await waitFor(() => {
      expect(applySpy).toHaveBeenCalledWith('p1', 'e2', 120);
    });
  });
});

```

---

## `frontend/src/__tests__/BudgetCalendarView.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetCalendarView } from '../features/budget/calendar/BudgetCalendarView';
import * as calendarService from '../services/calendar.service';
import * as envelopeService from '../services/envelope.service';

vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 320, height: 180 }}>{children}</div>
    ),
  };
});

describe('BudgetCalendarView & CalendarDaySheet', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('formate les clés YYYY-MM-DD en DD/MM/YYYY', () => {
    expect(calendarService.formatDateKeyDDMMYYYY('2026-11-24')).toBe('24/11/2026');
  });

  it('affiche la grille, la courbe, les échéances périodiques et permet de pointer un jour', async () => {
    vi.spyOn(calendarService, 'fetchPeriodCalendar').mockResolvedValue({
      periodId: 'p1',
      budgetId: 'b1',
      startDateKey: '2026-11-01',
      endDateKey: '2026-11-03',
      todayKey: '2026-11-02',
      dailyVariablePace: 20,
      members: [],
      upcomingPeriodic: [
        {
          envelopeId: 'env-q',
          label: 'Assurance Auto',
          pillar: 'fixed_charge',
          amount: 180,
          emoji: '🚗',
          color: '#8B5CF6',
          recurrenceFrequency: 'quarterly',
          nextDateKey: '2027-01-15',
        },
      ],
      cashFlowCurve: [
        {
          dateKey: '2026-11-01',
          isToday: false,
          isFuture: false,
          realizedBalance: 2000,
          projectedBalance: 2000,
          projectedBalanceWithVariablePace: 2000,
        },
        {
          dateKey: '2026-11-02',
          isToday: true,
          isFuture: false,
          realizedBalance: 2000,
          projectedBalance: 1950,
          projectedBalanceWithVariablePace: 1950,
        },
        {
          dateKey: '2026-11-03',
          isToday: false,
          isFuture: true,
          realizedBalance: null,
          projectedBalance: 1950,
          projectedBalanceWithVariablePace: 1930,
        },
      ],
      days: [
        {
          dateKey: '2026-11-01',
          isToday: false,
          isPast: true,
          isFuture: false,
          netRealized: 2000,
          netPlanned: 0,
          netTotal: 2000,
          events: [
            {
              id: 'env_1',
              kind: 'envelope',
              pillar: 'income',
              dateKey: '2026-11-01',
              originalDate: '2026-11-01T12:00:00.000Z',
              label: 'Salaire',
              amount: 2000,
              emoji: '💵',
              color: '#22C55E',
              isPaid: true,
              isOverdue: false,
              envelopeId: 'env1',
              paidByUserId: null,
              paidByUser: null,
            },
          ],
        },
        {
          dateKey: '2026-11-02',
          isToday: true,
          isPast: false,
          isFuture: false,
          netRealized: 0,
          netPlanned: -50,
          netTotal: -50,
          events: [
            {
              id: 'env_2',
              kind: 'envelope',
              pillar: 'fixed_charge',
              dateKey: '2026-11-02',
              originalDate: '2026-11-02T12:00:00.000Z',
              label: 'Internet',
              amount: 50,
              emoji: '🌐',
              color: '#8B5CF6',
              isPaid: false,
              isOverdue: false,
              envelopeId: 'env2',
              paidByUserId: null,
              paidByUser: null,
            },
          ],
        },
        {
          dateKey: '2026-11-03',
          isToday: false,
          isPast: false,
          isFuture: true,
          netRealized: 0,
          netPlanned: 0,
          netTotal: 0,
          events: [],
        },
      ],
    });

    const updateSpy = vi
      .spyOn(envelopeService, 'updateEnvelope')
      .mockResolvedValue({} as never);

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <BudgetCalendarView periodId="p1" />
      </QueryClientProvider>
    );

    expect(await screen.findByText('Trésorerie projetée sur le cycle')).toBeInTheDocument();
    expect(screen.getByText('Assurance Auto')).toBeInTheDocument();
    expect(screen.getByText('Prévu le 15/01/2027')).toBeInTheDocument();

    // Cliquer sur le 02/11/2026
    fireEvent.click(screen.getByLabelText('Jour 2026-11-02'));
    expect(await screen.findByText('Lundi 2 novembre 2026')).toBeInTheDocument();
    expect(screen.getByText('Internet')).toBeInTheDocument();

    // Pointer l'échéance en 1 tap
    fireEvent.click(screen.getByLabelText('Pointer comme payé'));
    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith('p1', 'env2', { isPaid: true });
    });
  });
});

```

---

## `frontend/src/__tests__/BudgetPatrimoineView.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BudgetPatrimoineView } from '../features/budget/patrimoine/BudgetPatrimoineView';
import * as netWorthService from '../services/netWorth.service';

vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 320, height: 150 }}>{children}</div>
    ),
  };
});

describe('BudgetPatrimoineView', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche le patrimoine net, les projets liés et permet de mettre à jour un solde', async () => {
    vi.spyOn(netWorthService, 'fetchBudgetNetWorth').mockResolvedValue({
      budgetId: 'b1',
      totalAssets: 5000,
      totalLiabilities: 2000,
      netWorth: 3000,
      byCategory: [{ category: 'cash', label: 'Liquidités', amount: 5000 }],
      history: [{ dateKey: '2026-11-24', netWorth: 3000 }],
      accounts: [
        {
          id: 'a1',
          budgetId: 'b1',
          name: 'Livret A',
          category: 'cash',
          icon: '🏦',
          color: '#3B82F6',
          currentBalance: 5000,
          linkedGoals: [
            { id: 'g1', name: 'Vacances Italie', icon: '🇮🇹', currentAmount: 800 },
          ],
          updatedAt: '2026-11-24T12:00:00.000Z',
        },
      ],
    });

    const updateSpy = vi
      .spyOn(netWorthService, 'recordAssetOperation')
      .mockResolvedValue();

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <BudgetPatrimoineView budgetId="b1" />
      </QueryClientProvider>
    );

    expect(await screen.findByText('Patrimoine Net')).toBeInTheDocument();
    expect(screen.getByText('Livret A')).toBeInTheDocument();
    expect(screen.getByText(/• Projets : Vacances Italie/)).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Modifier Livret A'));
    expect(await screen.findByLabelText('Paramètres du compte')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));
    fireEvent.click(screen.getByText('Enregistrer'));
    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalled();
    });
  });
});

```

---

## `frontend/src/__tests__/FixedChargesVarianceCard.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  FixedChargesVarianceCard,
  VariancePill,
} from '../features/budget/FixedChargesVarianceCard';

describe('FixedChargesVarianceCard & VariancePill', () => {
  it('affiche les pilules hausse (↗) et baisse (↘)', () => {
    render(
      <div>
        <VariancePill deltaAmount={2} />
        <VariancePill deltaAmount={-5} />
      </div>
    );
    expect(screen.getByText(/↗ \+2,00 €/)).toBeInTheDocument();
    expect(screen.getByText(/↘ -5,00 €/)).toBeInTheDocument();
  });

  it('affiche la carte Évolution des charges fixes quand il y a des écarts', () => {
    render(
      <FixedChargesVarianceCard
        summary={{
          netDelta: 2,
          increasesCount: 1,
          decreasesCount: 0,
          items: [
            {
              envelopeId: 'e1',
              name: 'Netflix',
              icon: '🍿',
              pillar: 'fixed_charge',
              previousAmount: 13.99,
              currentAmount: 15.99,
              deltaAmount: 2,
              deltaPercent: 14.3,
            },
          ],
        }}
      />
    );

    expect(screen.getByText('Évolution des charges fixes')).toBeInTheDocument();
    expect(screen.getByText('Netflix')).toBeInTheDocument();
    expect(screen.getByText('Mois précédent : 13.99 €')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/NotificationsSettingsSection.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationsSettingsSection } from '../features/auth/NotificationsSettingsSection';
import * as notificationService from '../services/notification.service';

describe('NotificationsSettingsSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche les 3 interrupteurs et synchronise les préférences', async () => {
    vi.spyOn(notificationService, 'getNotificationPermission').mockReturnValue('granted');
    const updateSpy = vi
      .spyOn(notificationService, 'updateNotificationPreferences')
      .mockResolvedValue({
        dailyReminderEnabled: true,
        dailyReminderHour: '20:00',
        upcomingDueAlertEnabled: true,
        envelopeThresholdAlertEnabled: true,
      });

    render(<NotificationsSettingsSection />);

    expect(screen.getByText('Accordée')).toBeInTheDocument();

    const dailyToggle = screen.getByLabelText('Rappel quotidien de saisie');
    fireEvent.click(dailyToggle);

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith({ dailyReminderEnabled: true });
    });

    expect(screen.getByLabelText('Heure du rappel quotidien')).toBeInTheDocument();
  });

  it('gère le refus de permission et le bouton de notification test', async () => {
    vi.spyOn(notificationService, 'getNotificationPermission').mockReturnValue('denied');
    vi.spyOn(notificationService, 'subscribeToPushNotifications').mockResolvedValue(true);
    const testSpy = vi
      .spyOn(notificationService, 'sendTestPushNotification')
      .mockResolvedValue({ sent: 1 });

    render(<NotificationsSettingsSection />);
    expect(screen.getByText('Refusée')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Envoyer une notification test'));
    await waitFor(() => {
      expect(testSpy).toHaveBeenCalled();
    });
    expect(await screen.findByText('Notification test envoyée !')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/PredictionsSheet.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PredictionsSheet } from '../features/budget/PredictionsSheet';
import { getPeriodPredictions } from '../services/period.service';
import type { PeriodPredictionsResult } from '../types/prediction.types';

vi.mock('../services/period.service', () => ({
  getPeriodPredictions: vi.fn()
}));

const mockPredictions: PeriodPredictionsResult = {
  periodId: 'period-1',
  budgetId: 'budget-1',
  hasEnoughHistory: true,
  completedMonthsCount: 4,
  confidence: 'medium',
  landing: {
    daysElapsed: 15,
    daysTotal: 30,
    daysRemaining: 15,
    unpaidFixedChargesRemaining: 450,
    currentRemainingToLive: 900,
    projectedRemainingToLive: 650,
    atRiskEnvelopesCount: 1,
    envelopes: [
      {
        envelopeId: 'env-1',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 350,
        rolloverAmount: 0,
        effectiveBudget: 350,
        currentSpent: 280,
        projectedSpent: 450,
        projectedDelta: -100,
        willOverrun: true,
        estimatedOverrunDate: '2026-04-22',
        confidence: 'medium'
      }
    ]
  },
  nextMonthCalibration: [
    {
      envelopeId: 'env-1',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      currentAllocated: 350,
      suggestedAllocated: 420,
      delta: 70,
      monthsUsed: 4,
      seasonalAdjusted: false,
      reasonCode: 'weighted_median',
      confidence: 'medium'
    }
  ],
  incomeRange: {
    hasVariableIncome: true,
    monthsUsed: 4,
    conservative: 2100,
    median: 2600,
    optimistic: 3100,
    plannedFixedCharges: 1100,
    coversFixedCharges: true,
    safetyMargin: 1000
  },
  hiddenRecurring: [
    {
      key: 'spotify duo',
      label: 'Spotify Duo',
      envelopeId: 'env-2',
      envelopeName: 'Loisirs',
      averageAmount: 15,
      occurrences: 3,
      monthsSpan: 3,
      estimatedDayOfMonth: 12,
      lastDate: '2026-04-12',
      pillar: 'variable_envelope'
    }
  ]
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('PredictionsSheet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('affiche l’atterrissage, le calibrage et permet d’appliquer la sélection', async () => {
    vi.mocked(getPeriodPredictions).mockResolvedValue({
      status: 'ok',
      predictions: mockPredictions
    });
    const onApplyCalibration = vi.fn().mockResolvedValue(undefined);
    const onMarkRecurring = vi.fn().mockResolvedValue(undefined);

    renderWithQuery(
      <PredictionsSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        periodId="period-1"
        onApplyCalibration={onApplyCalibration}
        onMarkRecurring={onMarkRecurring}
      />
    );

    // Onglet Atterrissage par défaut
    expect(await screen.findByText('Courses')).toBeInTheDocument();
    expect(screen.getByText(/15 j restants/i)).toBeInTheDocument();

    // Basculer sur Calibrage et appliquer
    fireEvent.click(screen.getByRole('tab', { name: /Calibrage/i }));
    const applyBtn = await screen.findByRole('button', { name: /Appliquer à cette période \(1\)/i });
    fireEvent.click(applyBtn);

    await waitFor(() => {
      expect(onApplyCalibration).toHaveBeenCalledWith([
        { envelopeId: 'env-1', suggestedAllocated: 420 }
      ]);
    });

    // Basculer sur Revenus & Récurrences et marquer récurrent
    fireEvent.click(screen.getByRole('tab', { name: /Revenus/i }));
    expect(await screen.findByText('Spotify Duo')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Marquer récurrent/i }));

    await waitFor(() => {
      expect(onMarkRecurring).toHaveBeenCalledWith(mockPredictions.hiddenRecurring[0]);
    });
  });

  it('affiche le bandeau Cold Start lorsque l’historique est insuffisant', async () => {
    vi.mocked(getPeriodPredictions).mockResolvedValue({
      status: 'ok',
      predictions: {
        ...mockPredictions,
        hasEnoughHistory: false,
        completedMonthsCount: 1
      }
    });

    renderWithQuery(
      <PredictionsSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        periodId="period-1"
      />
    );

    expect(await screen.findByText(/Apprentissage en cours \(1\/2 mois complets\)/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/WhatIfSimulator.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { simulateWhatIf } from '../features/budget/whatIfSimulator';
import { WhatIfSimulatorSheet } from '../features/budget/WhatIfSimulatorSheet';
import * as envelopeService from '../services/envelope.service';
import * as transactionService from '../services/transaction.service';

describe('Simulateur Et si... ?', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('calcule correctement achat ponctuel, mensuel, Nx et seuils de faisabilité', () => {
    const oneTime = simulateWhatIf({
      type: 'one_time',
      amount: 100,
      remainingToLive: 500,
      remainingToAllocate: 0,
      daysRemaining: 10,
      totalIncome: 2000,
    });
    expect(oneTime.monthlyImpact).toBe(100);
    expect(oneTime.remainingToLiveAfter).toBe(400);
    expect(oneTime.dailyBudgetAfter).toBe(40);
    expect(oneTime.remainingToAllocateAfter).toBe(0);
    expect(oneTime.feasibility).toBe('compatible');

    const installments = simulateWhatIf({
      type: 'installments',
      amount: 400,
      installmentsCount: 4,
      remainingToLive: 150,
      remainingToAllocate: 100,
      daysRemaining: 10,
      totalIncome: 2000,
    });
    expect(installments.monthlyImpact).toBe(100);
    expect(installments.remainingToLiveAfter).toBe(50);
    expect(installments.remainingToAllocateAfter).toBe(0);
    expect(installments.feasibility).toBe('tight');

    const risk = simulateWhatIf({
      type: 'recurring_fixed',
      amount: 300,
      remainingToLive: 200,
      remainingToAllocate: 0,
      daysRemaining: 10,
      totalIncome: 2000,
    });
    expect(risk.remainingToLiveAfter).toBe(-100);
    expect(risk.feasibility).toBe('risk');
  });

  it('permet de saisir au NumericKeypad et d enregistrer réellement', async () => {
    const txSpy = vi
      .spyOn(transactionService, 'createTransaction')
      .mockResolvedValue({} as never);
    const envSpy = vi
      .spyOn(envelopeService, 'createEnvelope')
      .mockResolvedValue({} as never);

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <WhatIfSimulatorSheet
          isOpen
          onClose={vi.fn()}
          periodId="p1"
          remainingToLive={500}
          remainingToAllocate={0}
          daysRemaining={10}
          totalIncome={2000}
          variableEnvelopes={[
            {
              id: 'env1',
              budgetId: 'b1',
              budgetPeriodId: 'p1',
              pillar: 'variable_envelope',
              name: 'Courses',
              icon: '🛒',
              color: '#3B82F6',
              allocatedAmount: 300,
              spentOrPaidAmount: 50,
              rolloverEnabled: false,
              rolloverMode: 'positive_only',
              rolloverAmount: 0,
              date: '2026-11-01',
              isRecurring: false,
              recurrenceFrequency: 'monthly',
              isPaid: false,
              order: 0,
            },
          ]}
        />
      </QueryClientProvider>
    );

    // Saisir 50 au pavé numérique
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 5' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));

    fireEvent.click(screen.getByText('Enregistrer réellement'));

    await waitFor(() => {
      expect(txSpy).toHaveBeenCalledWith(
        'p1',
        expect.objectContaining({
          envelopeId: 'env1',
          amount: 50,
        })
      );
    });
    expect(envSpy).not.toHaveBeenCalled();
  });
});

```

---

## `frontend/src/__tests__/WrappedModal.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { WrappedModal } from '../features/budget/WrappedModal';
import * as wrappedService from '../services/wrapped.service';

describe('WrappedModal (Eparnio Wrapped)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche les 5 slides, permet de naviguer et de changer d année', async () => {
    const fetchSpy = vi.spyOn(wrappedService, 'fetchAnnualWrapped').mockResolvedValue({
      budgetId: 'b1',
      budgetName: 'Mon Budget',
      budgetType: 'personal',
      year: 2026,
      availableYears: [2025, 2026],
      periodsCount: 12,
      macro: {
        totalIncome: 36000,
        totalFixedCharges: 14000,
        totalVariableSpent: 10000,
        totalSaved: 6000,
        savingsRate: 16.7,
      },
      highlights: {
        bestMonth: {
          periodId: 'p1',
          label: 'Août 2026',
          month: 8,
          remainingToLive: 950,
        },
        topEnvelopes: [
          { name: 'Courses', icon: '🛒', color: '#3B82F6', totalSpent: 4800 },
        ],
        bestControlledEnvelope: {
          name: 'Loisirs',
          icon: '🎮',
          usagePercentage: 65,
        },
        zeroBasedScore: 10,
      },
      topTags: [{ tag: 'vacances', totalSpent: 1200, count: 4 }],
      memberBreakdown: [],
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <WrappedModal isOpen onClose={vi.fn()} budgetId="b1" />
      </QueryClientProvider>
    );

    expect(await screen.findByText('2026 en un coup d’œil')).toBeInTheDocument();

    // Slide 2 : Épargne
    fireEvent.click(screen.getByLabelText('Slide suivant'));
    expect(screen.getByText('Votre épargne 2026')).toBeInTheDocument();

    // Slide 3 : Enveloppes phares
    fireEvent.click(screen.getByLabelText('Slide suivant'));
    expect(screen.getByText('Vos enveloppes phares')).toBeInTheDocument();
    expect(screen.getByText('Courses')).toBeInTheDocument();

    // Changement d'année vers 2025
    fireEvent.click(screen.getByRole('button', { name: '2025' }));
    expect(fetchSpy).toHaveBeenCalledWith('b1', 2025);
  });
});

```

---

## `frontend/src/__tests__/accountDeletion.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

describe('Suppression de compte RGPD dans ProfileSheet (Étape 56)', () => {
  beforeEach(() => {
    useAuthStore.setState({
      token: 'jwt-test',
      user: {
        id: 'u1',
        email: 'alice@eparnio.test',
        displayName: 'Alice',
        avatarEmoji: '👩',
        hasBiometrics: false,
        hasCompletedOnboarding: true,
        preferences: {
          currency: 'EUR',
          budgetStartDay: 1,
          theme: 'light'
        },
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z'
      }
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    useAuthStore.getState().clearSession();
  });

  it('bloque le bouton tant que SUPPRIMER + mot de passe ne sont pas saisis puis appelle DELETE /auth/me', async () => {
    const deleteSpy = vi.spyOn(apiClient, 'delete').mockResolvedValueOnce({
      data: {
        status: 'ok',
        message: 'Compte supprimé',
        summary: {
          deletedBudgetsCount: 1,
          transferredBudgetsCount: 0,
          leftSharedBudgetsCount: 0
        }
      }
    });
    const onClose = vi.fn();
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen={true} onClose={onClose} />
      </QueryClientProvider>
    );

    // Aller dans l'onglet Sécurité
    fireEvent.click(screen.getByRole('tab', { name: /Sécurité/i }));

    // Déplier la zone danger
    fireEvent.click(screen.getByRole('button', { name: /Supprimer définitivement mon compte/i }));

    const confirmBtn = screen.getByRole('button', {
      name: /Confirmer la suppression définitive/i
    });
    expect(confirmBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/Mot de passe actuel pour supprimer/i), {
      target: { value: 'Password123' }
    });
    expect(confirmBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/Tapez SUPPRIMER pour confirmer/i), {
      target: { value: 'SUPPRIMER' }
    });
    expect(confirmBtn).not.toBeDisabled();

    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(deleteSpy).toHaveBeenCalledWith('/auth/me', {
        data: { currentPassword: 'Password123', confirmation: 'SUPPRIMER' }
      });
    });
    expect(useAuthStore.getState().token).toBeNull();
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/activityFeed.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import {
  ActivityFeedSheet,
  formatRelativeTimeFr
} from '../features/shared-budget/ActivityFeedSheet';
import type { BudgetActivityItem } from '../services/activity.service';

describe('Fil d’activité récente en Budget Commun — Étape 80', () => {
  it('formate correctement les horodatages relatifs en français', () => {
    const now = new Date('2026-11-29T15:00:00.000Z');
    expect(formatRelativeTimeFr('2026-11-29T14:59:40.000Z', now)).toBe('À l’instant');
    expect(formatRelativeTimeFr('2026-11-29T14:48:00.000Z', now)).toBe('il y a 12 min');
    expect(formatRelativeTimeFr('2026-11-29T13:00:00.000Z', now)).toBe('il y a 2 h');
    expect(formatRelativeTimeFr('2026-11-28T13:00:00.000Z', now)).toBe('Hier');
  });

  it('affiche les activités groupées et le bouton Charger plus', () => {
    const now = new Date();
    const items: BudgetActivityItem[] = [
      {
        id: 'act-1',
        budgetId: 'b-1',
        actorUserId: 'u-2',
        actorName: 'Marie',
        actionType: 'transaction_added',
        summary: 'a ajouté 38,50 € dans Courses',
        createdAt: now.toISOString()
      }
    ];
    const onLoadMore = vi.fn();

    render(
      <ActivityFeedSheet
        isOpen
        onClose={vi.fn()}
        items={items}
        hasMore
        onLoadMore={onLoadMore}
      />
    );

    expect(screen.getByText('Activité du budget commun')).toBeInTheDocument();
    expect(screen.getByText('Aujourd’hui')).toBeInTheDocument();
    expect(screen.getByText('Marie')).toBeInTheDocument();
    expect(screen.getByText(/a ajouté 38,50 € dans Courses/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Charger plus' }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('affiche l’état vide bienveillant quand aucune activité n’est présente', () => {
    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={[]} />);
    expect(screen.getByText('Aucune activité récente sur ce budget commun')).toBeInTheDocument();
  });

  it('affiche la cloche et la pastille non-lue dans TopHeader uniquement quand activée', () => {
    const onActivityClick = vi.fn();
    render(
      <TopHeader
        firstName="Alex"
        onActivityClick={onActivityClick}
        hasUnreadActivity
      />
    );

    expect(screen.getByLabelText('Nouvelle activité non lue')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Activité du budget commun' }));
    expect(onActivityClick).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/activityFeedSheet.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ActivityFeedSheet } from '../features/shared-budget/ActivityFeedSheet';
import type { BudgetActivityItem } from '../services/activity.service';

function makeItem(
  id: string,
  actionType: BudgetActivityItem['actionType'],
  daysAgo: number,
  summary: string
): BudgetActivityItem {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    id,
    budgetId: 'b-1',
    actorUserId: 'u-1',
    actorName: 'Johann',
    actionType,
    summary,
    createdAt: date.toISOString()
  };
}

describe('Étape 110 — ActivityFeedSheet (filtres & anti-surcharge)', () => {
  it('filtre par catégorie (Dépenses / Enveloppes / Épargne) et replie les anciennes activités au-delà de 10 entrées', async () => {
    const user = userEvent.setup();
    const items: BudgetActivityItem[] = [
      makeItem('1', 'transaction_added', 0, 'a ajouté Carrefour (45,00 €)'),
      makeItem('2', 'envelope_paid_toggled', 0, 'a pointé Loyer (850,00 €)'),
      makeItem('3', 'goal_contributed', 0, 'a versé Vacances (100,00 €)'),
      ...Array.from({ length: 9 }, (_, i) =>
        makeItem(`old-${i}`, 'transaction_added', 10, `ancienne dépense ${i}`)
      )
    ];

    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={items} />);

    // Plus de 10 entrées -> les 9 anciennes sont repliées par défaut
    expect(screen.getByText(/a ajouté Carrefour/)).toBeInTheDocument();
    expect(screen.queryByText(/ancienne dépense 0/)).not.toBeInTheDocument();

    const expandBtn = screen.getByRole('button', { name: /Afficher 9 activités plus anciennes/i });
    await user.click(expandBtn);
    expect(screen.getByText(/ancienne dépense 0/)).toBeInTheDocument();

    // Filtrage sur Enveloppes
    await user.click(screen.getByRole('button', { name: 'Enveloppes' }));
    expect(screen.getByText(/a pointé Loyer/)).toBeInTheDocument();
    expect(screen.queryByText(/a ajouté Carrefour/)).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/advancedIndicators.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EnvelopesAtRiskCard } from '../features/analytics/EnvelopesAtRiskCard';
import {
  SavingsHealthCard,
  computeEmergencyFundAmount
} from '../features/analytics/SavingsHealthCard';
import type { EnvelopeItem } from '../types/budget.types';

describe('Étape 22 — Indicateurs Avancés de Pilotage (Onglet Budget)', () => {
  it('affiche SavingsHealthCard avec le taux d’épargne et le matelas de sécurité', () => {
    render(
      <SavingsHealthCard
        plannedIncome={2000}
        plannedSavings={400}
        plannedFixedCharges={1000}
        totalSavingsGoals={3200}
      />
    );

    expect(screen.getByText('20%')).toBeInTheDocument();
    expect(screen.getByText('Excellent (≥ 20%)')).toBeInTheDocument();
    expect(screen.getByText('3.2 mois')).toBeInTheDocument();
  });

  it('calcule le matelas d’urgence en incluant uniquement les comptes liquidités (cash) sans double comptage', () => {
    const result = computeEmergencyFundAmount(
      [
        { currentAmount: 1000, assetAccountId: 'acc-livret' }, // déjà compté dans acc-livret
        { currentAmount: 500 }, // objectif non lié -> ajouté
        { currentAmount: 700, assetAccountId: 'acc-pea' } // lié à un compte non-liquide -> ajouté
      ],
      [
        { id: 'acc-livret', category: 'cash', currentBalance: 3000 },
        { id: 'acc-courant', category: 'cash', currentBalance: 1000 },
        { id: 'acc-pea', category: 'investment', currentBalance: 15000 },
        { id: 'acc-immo', category: 'real_estate', currentBalance: 200000 },
        { id: 'acc-crypto', category: 'crypto', currentBalance: 4000 },
        { id: 'acc-pret', category: 'liability', currentBalance: 10000 }
      ]
    );

    // liquidités = 3000 + 1000 = 4000 ; objectifs non liés à un compte cash = 500 + 700 = 1200
    expect(result.liquidAssetsTotal).toBe(4000);
    expect(result.totalAmount).toBe(5200);
  });

  it('affiche SavingsHealthCard avec le matelas combinant épargne et liquidités', () => {
    render(
      <SavingsHealthCard
        plannedIncome={2000}
        plannedSavings={300}
        plannedFixedCharges={1000}
        totalSavingsGoals={1000}
        emergencyFundAmount={5200}
        hasLiquidAssets={true}
      />
    );

    expect(screen.getByText('5.2 mois')).toBeInTheDocument();
    expect(screen.getByText('de charges fixes (incl. liquidités)')).toBeInTheDocument();
  });

  it('affiche EnvelopesAtRiskCard uniquement pour les enveloppes en tension (max 3)', () => {
    const envelopes: EnvelopeItem[] = [
      {
        id: '1',
        budgetId: 'b1',
        budgetPeriodId: 'p1',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#34D399',
        allocatedAmount: 300,
        spentOrPaidAmount: 270,
        date: '2026-11-01',
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      {
        id: '2',
        budgetId: 'b1',
        budgetPeriodId: 'p1',
        pillar: 'variable_envelope',
        name: 'Sorties',
        icon: '🍻',
        color: '#F472B6',
        allocatedAmount: 100,
        spentOrPaidAmount: 20,
        date: '2026-11-01',
        isRecurring: true,
        isPaid: false,
        order: 1
      }
    ];

    render(<EnvelopesAtRiskCard envelopes={envelopes} totalDays={30} daysRemaining={15} />);

    expect(screen.getByText('Enveloppes en tension')).toBeInTheDocument();
    expect(screen.getByText('Courses')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
    expect(screen.queryByText('Sorties')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/ageOfMoney.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SavingsHealthCard } from '../features/analytics/SavingsHealthCard';

describe('SavingsHealthCard — Indicateur Âge de l’Argent (Étape 60)', () => {
  it('affiche l’état d’apprentissage lorsque le nombre de dépenses est insuffisant', () => {
    render(
      <SavingsHealthCard
        plannedIncome={3000}
        plannedSavings={450}
        plannedFixedCharges={1200}
        ageOfMoney={{
          ageDays: null,
          status: 'learning',
          sampleSize: 4,
          minSamples: 10,
          inflowsCount: 1,
          deltaDays: null
        }}
      />
    );

    expect(screen.getByText(/Âge de l'argent/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Encore 6 dépenses pour calculer l'âge de ton argent/i)
    ).toBeInTheDocument();
  });

  it('affiche le message dédié si aucun revenu perçu n’est pointé', () => {
    render(
      <SavingsHealthCard
        plannedIncome={3000}
        plannedSavings={450}
        plannedFixedCharges={1200}
        ageOfMoney={{
          ageDays: null,
          status: 'learning',
          sampleSize: 0,
          minSamples: 10,
          inflowsCount: 0,
          deltaDays: null
        }}
      />
    );

    expect(
      screen.getByText(/Pointez au moins un revenu perçu pour démarrer le calcul/i)
    ).toBeInTheDocument();
  });

  it('affiche le palier Flux tendu (< 15 j) et ouvre l’infobulle pédagogique au clic sur ⓘ', () => {
    render(
      <SavingsHealthCard
        plannedIncome={3000}
        plannedSavings={300}
        plannedFixedCharges={1200}
        ageOfMoney={{
          ageDays: 9,
          status: 'tight',
          sampleSize: 12,
          minSamples: 10,
          inflowsCount: 2,
          deltaDays: -3
        }}
      />
    );

    expect(screen.getByText('9 jours')).toBeInTheDocument();
    expect(screen.getByText('Flux tendu (< 15 j)')).toBeInTheDocument();
    expect(screen.getByText('-3 j')).toBeInTheDocument();

    const progressbar = screen.getByRole('progressbar', {
      name: /Progression vers l'objectif des 30 jours/i
    });
    expect(progressbar).toHaveAttribute('aria-valuenow', '9');

    const infoButton = screen.getByRole('button', {
      name: /En savoir plus sur l'âge de l'argent/i
    });
    expect(infoButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(infoButton);
    expect(infoButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/méthode FIFO sur les 10 dernières sorties/i)).toBeInTheDocument();
  });

  it('affiche les paliers En progression (15–29 j) et Objectif atteint (≥ 30 j) en mode sombre', () => {
    document.documentElement.classList.add('dark');
    const { rerender } = render(
      <SavingsHealthCard
        plannedIncome={3000}
        plannedSavings={600}
        plannedFixedCharges={1200}
        ageOfMoney={{
          ageDays: 22,
          status: 'growing',
          sampleSize: 15,
          minSamples: 10,
          inflowsCount: 2,
          deltaDays: 5
        }}
      />
    );

    expect(screen.getByText('22 jours')).toBeInTheDocument();
    expect(screen.getByText('En progression (15–29 j)')).toBeInTheDocument();
    expect(screen.getByText('+5 j')).toBeInTheDocument();

    rerender(
      <SavingsHealthCard
        plannedIncome={3000}
        plannedSavings={600}
        plannedFixedCharges={1200}
        ageOfMoney={{
          ageDays: 38,
          status: 'target_reached',
          sampleSize: 25,
          minSamples: 10,
          inflowsCount: 3,
          deltaDays: 8
        }}
      />
    );

    expect(screen.getByText('38 jours')).toBeInTheDocument();
    expect(screen.getByText('Objectif atteint (≥ 30 j)')).toBeInTheDocument();
    const progressbar = screen.getByRole('progressbar', {
      name: /Progression vers l'objectif des 30 jours/i
    });
    expect(progressbar).toHaveAttribute('aria-valuenow', '30');

    document.documentElement.classList.remove('dark');
  });
});

```

---

## `frontend/src/__tests__/analytics.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { AllocationDonutCard } from '../features/analytics/AllocationDonut';
import { CashFlowSummaryCard } from '../features/analytics/CashFlowSummaryCard';
import { DailyBudgetCard } from '../features/analytics/DailyBudgetCard';
import { MemberBreakdownCard } from '../features/analytics/MemberBreakdownCard';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { TrendsCard } from '../features/analytics/TrendsCard';
import { EnvelopeBreakdownCard } from '../features/analytics/EnvelopeBreakdownCard';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import * as analyticsService from '../services/analytics.service';
import * as budgetService from '../services/budget.service';
import * as envelopeService from '../services/envelope.service';
import * as goalService from '../services/goal.service';
import * as periodService from '../services/period.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  MemberBreakdownItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../types/budget.types';
import { formatMonthLabel } from '../utils/format';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn()
  };
});

vi.mock('../services/envelope.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/envelope.service')>();
  return {
    ...actual,
    createEnvelope: vi.fn(),
    updateEnvelope: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

vi.mock('../services/goal.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/goal.service')>();
  return {
    ...actual,
    listGoals: vi.fn()
  };
});

vi.mock('../services/analytics.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/analytics.service')>();
  return {
    ...actual,
    getPeriodAnalytics: vi.fn(),
    fetchBudgetTrends: vi.fn()
  };
});

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

const finzeeAnalyticsSample: PeriodAnalytics = {
  periodId: 'period-sept-2025',
  budgetId: 'budget-shared-1',
  budgetType: 'shared',
  cashFlow: {
    plannedIncome: 2150.5,
    plannedFixedCharges: 864.99,
    plannedEnvelopes: 1163.51,
    spentVariables: 47,
    plannedSavings: 122,
    remainingToLive: 1116.51
  },
  dailyBudget: {
    startDate: '2025-09-01T00:00:00.000Z',
    endDate: '2025-09-30T23:59:59.999Z',
    referenceDate: '2025-09-03T12:00:00.000Z',
    totalDays: 30,
    daysRemaining: 28,
    remainingToLive: 1116.51,
    dailyAmount: 39.88
  },
  allocation: {
    totalOutflows: 1033.99,
    plannedIncome: 2150.5,
    items: [
      {
        key: 'fixed',
        label: 'Fixe',
        color: '#8B5CF6',
        amount: 864.99,
        percentage: 83.7,
        incomeSharePercentage: 40.2
      },
      {
        key: 'variable',
        label: 'Variable',
        color: '#3B82F6',
        amount: 47,
        percentage: 4.5,
        incomeSharePercentage: 2.2
      },
      {
        key: 'savings',
        label: 'Épargne',
        color: '#22C55E',
        amount: 122,
        percentage: 11.8,
        incomeSharePercentage: 5.7
      }
    ]
  },
  zeroBased: {
    plannedIncome: 2150.5,
    totalAllocated: 2150.5,
    remainingToAllocate: 0,
    isBalanced: true
  },
  memberBreakdown: [
    {
      userId: 'user-1',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      color: '#7C3AED',
      role: 'owner',
      incomeContributed: 1400,
      fixedChargesPaid: 564.99,
      variableExpensesPaid: 47,
      savingsContributed: 122,
      expensesPaid: 733.99,
      netBalance: 666.01,
      incomeSharePercentage: 65.1,
      expensesSharePercentage: 71
    },
    {
      userId: 'user-2',
      displayName: 'Camille',
      avatarEmoji: '🐼',
      color: '#EC4899',
      role: 'editor',
      incomeContributed: 750.5,
      fixedChargesPaid: 300,
      variableExpensesPaid: 0,
      savingsContributed: 0,
      expensesPaid: 300,
      netBalance: 450.5,
      incomeSharePercentage: 34.9,
      expensesSharePercentage: 29
    }
  ]
};

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  sessionStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.clearAllMocks();
});

describe('Onglet Budget — Composants analytiques Finzee', () => {
  it('affiche CashFlowSummaryCard avec les 5 lignes et Restant en gras', () => {
    render(<CashFlowSummaryCard cashFlow={finzeeAnalyticsSample.cashFlow} />);

    expect(screen.getByText("Entrées et sorties d'argent")).toBeInTheDocument();
    expect(screen.getByText('Revenus')).toBeInTheDocument();
    expect(screen.getByText('Dépenses fixes')).toBeInTheDocument();
    expect(screen.getByText('Dépenses variables')).toBeInTheDocument();
    expect(screen.getByText('Epargne')).toBeInTheDocument();
    expect(screen.getByText('Restant')).toBeInTheDocument();

    expect(
      screen.getByText((_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '2 150,50 €')
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '864,99 €')
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '47,00 €')
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '122,00 €')
    ).toBeInTheDocument();
    const restantAmount = screen.getByText(
      (_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '1 116,51 €'
    );
    expect(restantAmount).toHaveClass('font-bold');

    // Cas Restant négatif -> rouge
    const { rerender } = render(
      <CashFlowSummaryCard
        cashFlow={{ ...finzeeAnalyticsSample.cashFlow, remainingToLive: -50 }}
      />
    );
    rerender(
      <CashFlowSummaryCard
        cashFlow={{ ...finzeeAnalyticsSample.cashFlow, remainingToLive: -50 }}
      />
    );
    expect(
      screen.getAllByText(
        (_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '-50,00 €'
      )[0]
    ).toHaveClass('text-red-600');
  });

  it('affiche DailyBudgetCard (jours restants en rouge, montant/jour en vert) et gère la fin de période', () => {
    const { rerender } = render(<DailyBudgetCard dailyBudget={finzeeAnalyticsSample.dailyBudget} />);

    expect(screen.getByText('Gestion du budget quotidien')).toBeInTheDocument();
    const daysEl = screen.getByText('28 jours');
    expect(daysEl).toHaveClass('text-[#EF4444]');
    const dailyEl = screen.getByText(
      (_, node) => node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '39,88 €'
    );
    expect(dailyEl).toHaveClass('text-[#22C55E]');

    rerender(
      <DailyBudgetCard
        dailyBudget={{ ...finzeeAnalyticsSample.dailyBudget, daysRemaining: 1, dailyAmount: 100 }}
      />
    );
    expect(screen.getByText('1 jour')).toBeInTheDocument();

    rerender(
      <DailyBudgetCard
        dailyBudget={{
          ...finzeeAnalyticsSample.dailyBudget,
          daysRemaining: 0,
          dailyAmount: 0,
          remainingToLive: 250
        }}
      />
    );
    expect(screen.getByText(/Cette période budgétaire est terminée/i)).toBeInTheDocument();
  });

  it('affiche AllocationDonutCard (Violet Fixe 83.7%, Bleu Variable 4.5%, Vert Épargne 11.8%)', () => {
    const { rerender } = render(
      <AllocationDonutCard allocation={finzeeAnalyticsSample.allocation} />
    );

    expect(screen.getByText('Part des dépenses par rapport aux revenus')).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: /Fixe 83\.7%, Variable 4\.5%, Épargne 11\.8%/i
      })
    ).toBeInTheDocument();
    expect(screen.getByText('83.7%')).toBeInTheDocument();
    expect(screen.getByText('4.5%')).toBeInTheDocument();
    expect(screen.getByText('11.8%')).toBeInTheDocument();

    rerender(
      <AllocationDonutCard
        allocation={{
          totalOutflows: 0,
          plannedIncome: 0,
          items: finzeeAnalyticsSample.allocation.items.map((item) => ({
            ...item,
            amount: 0,
            percentage: 0
          }))
        }}
      />
    );
    expect(
      screen.getByRole('img', { name: 'Aucune dépense ou épargne saisie sur la période' })
    ).toBeInTheDocument();
  });

  it('affiche ZeroBasedBanner (équilibré / sur-alloué) et MemberBreakdownCard', () => {
    render(
      <div className="space-y-4">
        <ZeroBasedBanner remainingToAllocate={0} plannedIncome={2150.5} />
        <ZeroBasedBanner remainingToAllocate={-120} plannedIncome={2150.5} />
        <MemberBreakdownCard
          members={finzeeAnalyticsSample.memberBreakdown}
          currentUserId="user-1"
        />
      </div>
    );

    expect(
      screen.getByText('Parfait ! Chaque euro du mois a un rôle précis (0 € restant).')
    ).toBeInTheDocument();
    expect(screen.getByText(/Vos prévisions dépassent vos revenus de/i)).toBeInTheDocument();

    expect(screen.getByText('Bilan par membre')).toBeInTheDocument();
    expect(screen.getByText('Budget partagé')).toBeInTheDocument();
    expect(screen.getAllByText('Johann').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Moi')).toBeInTheDocument();
    expect(screen.getAllByText('Camille').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('65.1%')).toBeInTheDocument();
    expect(screen.getByText('71.0%')).toBeInTheDocument();

    const negativeMember: MemberBreakdownItem = {
      ...finzeeAnalyticsSample.memberBreakdown[1],
      netBalance: -90
    };
    const { container } = render(<MemberBreakdownCard members={[]} />);
    expect(container).toBeEmptyDOMElement();

    render(
      <MonthlyInsights
        analytics={{
          ...finzeeAnalyticsSample,
          budgetType: 'personal',
          memberBreakdown: [negativeMember]
        }}
      />
    );
    expect(screen.getAllByText('Camille').length).toBeGreaterThanOrEqual(1); // toujours présent dans le render précédent
  });

  it('affiche EnvelopeBreakdownCard avec Budget réparti, Budget consommé, Reste et Donut', () => {
    const sampleEnvelopes = [
      {
        id: 'env-1',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        pillar: 'variable_envelope' as const,
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 300,
        spentOrPaidAmount: 75,
        date: '2025-11-01',
        isPaid: false,
        isRecurring: false,
        order: 0
      },
      {
        id: 'env-2',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        pillar: 'variable_envelope' as const,
        name: 'Loisirs',
        icon: '🎮',
        color: '#EC4899',
        allocatedAmount: 270,
        spentOrPaidAmount: 100,
        date: '2025-11-01',
        isPaid: false,
        isRecurring: false,
        order: 1
      }
    ];

    render(<EnvelopeBreakdownCard envelopes={sampleEnvelopes} />);
    expect(screen.getByText('Détails des enveloppes')).toBeInTheDocument();
    expect(screen.getByText('Budget réparti')).toBeInTheDocument();
    expect(screen.getByText('570,00 €')).toBeInTheDocument();
    expect(screen.getByText('Budget consommé')).toBeInTheDocument();
    expect(screen.getByText('175,00 €')).toBeInTheDocument();
    expect(screen.getByText('395,00 €')).toBeInTheDocument();
    expect(screen.getByText('Courses :')).toBeInTheDocument();
    expect(screen.getByText('42.9 %')).toBeInTheDocument();
    expect(screen.getByText('Loisirs :')).toBeInTheDocument();
    expect(screen.getByText('57.1 %')).toBeInTheDocument();
    expect(screen.getByText('Total : 100%')).toBeInTheDocument();
  });

  it('affiche un état vide dans EnvelopeBreakdownCard quand aucune dépense variable n’est saisie', () => {
    render(
      <EnvelopeBreakdownCard
        envelopes={[
          {
            id: 'env-1',
            budgetId: 'b-1',
            budgetPeriodId: 'p-1',
            pillar: 'variable_envelope',
            name: 'Courses',
            icon: '🛒',
            color: '#16A34A',
            allocatedAmount: 300,
            spentOrPaidAmount: 0,
            date: '2025-11-01',
            isPaid: false,
            isRecurring: false,
            order: 0
          }
        ]}
      />
    );
    expect(screen.getByText('Aucune dépense variable ce mois-ci')).toBeInTheDocument();
  });

  it('affiche TrendsCard et permet de filtrer Tout / Variables / Épargne', () => {
    render(
      <TrendsCard
        items={[
          {
            periodId: 'p-1',
            year: 2026,
            month: 10,
            label: 'Octobre 2026',
            plannedIncome: 3000,
            plannedFixedCharges: 1000,
            spentVariables: 500,
            plannedSavings: 300
          },
          {
            periodId: 'p-2',
            year: 2026,
            month: 11,
            label: 'Novembre 2026',
            plannedIncome: 3000,
            plannedFixedCharges: 1050,
            spentVariables: 450,
            plannedSavings: 400
          }
        ]}
      />
    );
    expect(screen.getByText('Évolution sur 2 mois')).toBeInTheDocument();
    expect(screen.getByText('Octobre')).toBeInTheDocument();
    expect(screen.getByText('Novembre')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Variables' }));
    expect(screen.queryByText('Fixes')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Épargne' }));
    expect(screen.queryByText('Variables', { selector: 'span' })).not.toBeInTheDocument();
  });

  it('calcule correctement buildClientPeriodAnalytics en repli hors-ligne', () => {
    const period: BudgetPeriod = {
      id: 'p-1',
      budgetId: 'b-1',
      year: 2025,
      month: 9,
      label: 'Septembre 2025',
      startDate: '2025-09-01T00:00:00.000Z',
      endDate: '2025-09-30T23:59:59.999Z',
      summary: {
        plannedIncome: 2150.5,
        plannedFixedCharges: 864.99,
        plannedEnvelopes: 1163.51,
        plannedSavings: 122,
        spentVariables: 47,
        remainingToAllocate: 0,
        remainingToLive: 1116.51
      }
    };
    const budget: BudgetSpace = {
      id: 'b-1',
      name: 'Commun',
      type: 'shared',
      ownerId: 'u-1',
      contributionMode: 'equal_50_50',
      members: [
        {
          userId: 'u-1',
          role: 'owner',
          color: '#7C3AED',
          declaredMonthlyIncome: 2000,
          joinedAt: '2025-09-01T00:00:00.000Z'
        },
        {
          userId: 'u-2',
          role: 'editor',
          color: '#EC4899',
          declaredMonthlyIncome: 1500,
          joinedAt: '2025-09-01T00:00:00.000Z'
        }
      ],
      budgetStartDay: 1
    };
    const envelopes: EnvelopeItem[] = [
      {
        id: 'e-1',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        pillar: 'income',
        name: 'Salaire',
        icon: '💵',
        color: '#16A34A',
        allocatedAmount: 2150.5,
        spentOrPaidAmount: 0,
        date: '2025-09-01T12:00:00.000Z',
        isRecurring: true,
        isPaid: true,
        memberId: 'u-1',
        order: 0
      },
      {
        id: 'e-2',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        pillar: 'fixed_charge',
        name: 'Loyer',
        icon: '🏠',
        color: '#4F46E5',
        allocatedAmount: 864.99,
        spentOrPaidAmount: 0,
        date: '2025-09-01T12:00:00.000Z',
        isRecurring: true,
        isPaid: true,
        memberId: 'u-1',
        order: 0
      },
      {
        id: 'e-3',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        pillar: 'savings',
        name: 'Livret',
        icon: '🐷',
        color: '#22C55E',
        allocatedAmount: 122,
        spentOrPaidAmount: 122,
        date: '2025-09-01T12:00:00.000Z',
        isRecurring: false,
        isPaid: true,
        memberId: 'u-2',
        order: 0
      }
    ];

    const result = analyticsService.buildClientPeriodAnalytics(
      period,
      envelopes,
      budget,
      { id: 'u-1', displayName: 'Johann', avatarEmoji: '🧑' },
      new Date('2025-09-03T12:00:00.000Z')
    );

    expect(result.dailyBudget.daysRemaining).toBe(28);
    expect(result.dailyBudget.dailyAmount).toBe(39.88);
    expect(result.allocation.items[0].percentage).toBe(83.7);
    expect(result.allocation.items[1].percentage).toBe(4.5);
    expect(result.allocation.items[2].percentage).toBe(11.8);
    expect(result.zeroBased.isBalanced).toBe(true);
    expect(result.memberBreakdown[0].incomeSharePercentage).toBe(100);
    expect(result.memberBreakdown[1].savingsContributed).toBe(122);
  });

  it('gère les sous-onglets de MonthlyInsights (navigation, clavier, sessionStorage, mode sombre et budget perso/partagé)', async () => {
    const user = userEvent.setup();
    const onOpenCalculator = vi.fn();

    const sampleEnvelopes: EnvelopeItem[] = [
      {
        id: 'env-courses',
        budgetId: 'budget-shared-1',
        budgetPeriodId: 'period-sept-2025',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400,
        spentOrPaidAmount: 120,
        date: '2025-09-02T12:00:00.000Z',
        isPaid: false,
        isRecurring: false,
        order: 0
      }
    ];

    const sampleTrends = [
      {
        periodId: 'p-1',
        year: 2025,
        month: 8,
        label: 'Août 2025',
        plannedIncome: 2000,
        plannedFixedCharges: 900,
        spentVariables: 400,
        plannedSavings: 200
      },
      {
        periodId: 'p-2',
        year: 2025,
        month: 9,
        label: 'Septembre 2025',
        plannedIncome: 2150.5,
        plannedFixedCharges: 864.99,
        spentVariables: 47,
        plannedSavings: 122
      }
    ];

    document.documentElement.classList.add('dark');

    const { unmount, rerender } = render(
      <MonthlyInsights
        analytics={finzeeAnalyticsSample}
        envelopes={sampleEnvelopes}
        trends={[]}
        totalSavingsGoals={1500}
        currentUserId="user-1"
        onOpenCalculator={onOpenCalculator}
        budgetViewMode="advanced"
      />
    );

    // La 2e barre d'onglets a été remplacée par le ruban KPI + sections pliables
    expect(screen.queryByRole('tablist', { name: 'Sections du budget' })).not.toBeInTheDocument();
    expect(screen.getByTestId('budget-kpi-strip')).toBeInTheDocument();

    const essentialBtn = screen.getByRole('button', { name: /L'essentiel du mois/i });
    const healthBtn = screen.getByRole('button', { name: /Santé & Enveloppes/i });
    const trendsBtn = screen.getByRole('button', { name: /Tendances & Habitudes/i });

    expect(essentialBtn).toHaveAttribute('aria-expanded', 'true');
    expect(healthBtn).toHaveAttribute('aria-expanded', 'false');
    expect(trendsBtn).toHaveAttribute('aria-expanded', 'false');

    expect(screen.getByText("Entrées et sorties d'argent")).toBeInTheDocument();
    expect(screen.getByText('Bilan par membre')).toBeInTheDocument();
    expect(screen.queryByText('Projection de fin de mois')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Calculateur 50\/50 & Prorata/i }));
    expect(onOpenCalculator).toHaveBeenCalledTimes(1);

    // Ouverture de Santé & Enveloppes
    await user.click(healthBtn);
    expect(healthBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Détails des enveloppes')).toBeInTheDocument();

    // Ouverture de Tendances & Habitudes
    await user.click(trendsBtn);
    expect(trendsBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Projection de fin de mois')).toBeInTheDocument();
    expect(screen.getByText('Avancement du mois vs Enveloppes')).toBeInTheDocument();
    expect(screen.getByText("Santé de l'épargne")).toBeInTheDocument();
    expect(
      screen.getByText(
        'Vos tendances apparaîtront dès que plusieurs mois budgétaires seront enregistrés.'
      )
    ).toBeInTheDocument();

    rerender(
      <MonthlyInsights
        analytics={finzeeAnalyticsSample}
        envelopes={sampleEnvelopes}
        trends={sampleTrends}
        totalSavingsGoals={1500}
        currentUserId="user-1"
        budgetViewMode="advanced"
      />
    );
    expect(screen.getByText('Évolution sur 2 mois')).toBeInTheDocument();

    // En budget personnel, le bilan par membre n'est pas affiché
    unmount();
    render(
      <MonthlyInsights
        analytics={{
          ...finzeeAnalyticsSample,
          budgetType: 'personal',
          memberBreakdown: []
        }}
        envelopes={sampleEnvelopes}
        budgetViewMode="advanced"
      />
    );
    expect(screen.queryByText('Bilan par membre')).not.toBeInTheDocument();
  });

  it('affiche ZeroBasedBanner interactif (Auto-équilibrer à 0 €, sur-allocation et modes clair/sombre)', async () => {
    const user = userEvent.setup();
    const onAutoBalanceToEnvelope = vi.fn().mockResolvedValue(undefined);
    const onAutoBalanceToGoal = vi.fn().mockResolvedValue(undefined);
    const onNavigateToTab = vi.fn();

    const envCourses: EnvelopeItem = {
      id: 'env-1',
      budgetId: 'b-1',
      budgetPeriodId: 'p-1',
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      allocatedAmount: 300,
      spentOrPaidAmount: 40,
      date: '2025-09-01',
      isPaid: false,
      isRecurring: false,
      order: 0
    };

    const goalVacances: SavingsGoalItem = {
      id: 'goal-1',
      budgetId: 'b-1',
      name: 'Vacances',
      icon: '✈️',
      color: '#3B82F6',
      targetAmount: 2000,
      initialAmount: 200,
      currentAmount: 500,
      order: 0
    };

    document.documentElement.classList.add('dark');

    const { rerender } = render(
      <ZeroBasedBanner
        remainingToAllocate={150}
        plannedIncome={2000}
        variableEnvelopes={[envCourses]}
        goals={[goalVacances]}
        onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
        onAutoBalanceToGoal={onAutoBalanceToGoal}
        onNavigateToTab={onNavigateToTab}
      />
    );

    const statusBanner = screen.getByRole('status');
    expect(statusBanner).toHaveClass('dark:from-violet-950/50');

    const autoBalanceBtn = screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i });
    expect(autoBalanceBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(autoBalanceBtn);
    expect(autoBalanceBtn).toHaveAttribute('aria-expanded', 'true');

    // Affectation vers enveloppe variable
    await user.click(screen.getByRole('button', { name: /Courses/i }));
    expect(onAutoBalanceToEnvelope).toHaveBeenCalledWith(envCourses, 150);

    // Réouverture et affectation vers objectif d'épargne
    await user.click(screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i }));
    await user.click(screen.getByRole('button', { name: /Vacances/i }));
    expect(onAutoBalanceToGoal).toHaveBeenCalledWith(goalVacances, 150);

    // Cas reliquat positif sans cible : propose les raccourcis vers Enveloppes / Épargne
    rerender(
      <ZeroBasedBanner
        remainingToAllocate={80}
        plannedIncome={2000}
        variableEnvelopes={[]}
        goals={[]}
        onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
        onAutoBalanceToGoal={onAutoBalanceToGoal}
        onNavigateToTab={onNavigateToTab}
      />
    );
    await user.click(screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i }));
    await user.click(screen.getByRole('button', { name: 'Ouvrir Enveloppes' }));
    expect(onNavigateToTab).toHaveBeenCalledWith('enveloppes');

    // Cas sur-allocation (< 0) : alerte + classe dark: + raccourcis d'ajustement
    rerender(
      <ZeroBasedBanner
        remainingToAllocate={-120}
        plannedIncome={2000}
        currentTab="budget"
        onNavigateToTab={onNavigateToTab}
      />
    );
    expect(screen.getByRole('status')).toHaveClass('dark:bg-red-950/50');
    expect(screen.getByText('Sur-allocation')).toBeInTheDocument();
    expect(
      screen.getByText('Réduisez une enveloppe, une charge fixe ou une épargne pour revenir à 0 €.')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ajuster les enveloppes' }));
    expect(onNavigateToTab).toHaveBeenCalledWith('enveloppes');
    await user.click(screen.getByRole('button', { name: 'Ajuster les charges fixes' }));
    expect(onNavigateToTab).toHaveBeenCalledWith('depenses');

    // Sur l'onglet Enveloppes, propose d'ajuster les charges fixes et l'épargne
    rerender(
      <ZeroBasedBanner
        remainingToAllocate={-120}
        plannedIncome={2000}
        currentTab="enveloppes"
        onNavigateToTab={onNavigateToTab}
      />
    );
    await user.click(screen.getByRole('button', { name: 'Ajuster l’épargne' }));
    expect(onNavigateToTab).toHaveBeenCalledWith('epargne');

    // Gestion d'erreur si l'affectation échoue
    const failingAssign = vi.fn().mockRejectedValue(new Error('Network error'));
    rerender(
      <ZeroBasedBanner
        remainingToAllocate={90}
        plannedIncome={2000}
        variableEnvelopes={[envCourses]}
        onAutoBalanceToEnvelope={failingAssign}
      />
    );
    await user.click(screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i }));
    await user.click(screen.getByRole('button', { name: /Courses/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Impossible d’affecter ce reliquat pour le moment. Réessayez.'
    );
  });
});

describe('Intégration App — Onglet Budget (sans FAB +, analyses API & Bilan Membre)', () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  it('bascule sur Budget, masque le bouton + et navigue entre Essentiel, Pilotage, Tendances et Foyer', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-shared-1',
        name: 'Budget Commun',
        type: 'shared',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [
          {
            userId: 'user-1',
            role: 'owner',
            color: '#7C3AED',
            declaredMonthlyIncome: 2500,
            joinedAt: '2025-09-01T00:00:00.000Z'
          },
          {
            userId: 'user-2',
            role: 'editor',
            color: '#EC4899',
            declaredMonthlyIncome: 2000,
            joinedAt: '2025-09-01T00:00:00.000Z'
          }
        ],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: {
        id: 'period-sept-2025',
        budgetId: 'budget-shared-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2150.5,
          plannedFixedCharges: 864.99,
          plannedEnvelopes: 1163.51,
          plannedSavings: 122,
          spentVariables: 47,
          remainingToAllocate: 0,
          remainingToLive: 1116.51
        }
      },
      envelopes: []
    });

    vi.mocked(goalService.listGoals).mockResolvedValue({
      status: 'ok',
      goals: []
    });

    vi.mocked(analyticsService.getPeriodAnalytics).mockResolvedValue({
      status: 'ok',
      analytics: finzeeAnalyticsSample
    });

    vi.mocked(analyticsService.fetchBudgetTrends).mockResolvedValue({
      months: 6,
      items: []
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'johann@eparnio.fr',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light',
        budgetViewMode: 'advanced',
        defaultBudgetSubView: 'synthese'
      }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    // Sur Dépenses fixes par défaut, un FAB + est présent
    expect(
      await screen.findByRole('button', { name: 'Ajouter une dépense fixe' })
    ).toBeInTheDocument();

    // Aller sur l'onglet Budget
    await user.click(screen.getByRole('button', { name: 'Budget' }));

    // Vérifier absence de bouton flottant + sur l'onglet Budget
    expect(screen.queryByRole('button', { name: /Ajouter/i })).not.toBeInTheDocument();

    // Section Essentiel ouverte par défaut + Bilan par membre (budget partagé)
    expect(
      await screen.findByText("Entrées et sorties d'argent", {}, { timeout: 5000 })
    ).toBeInTheDocument();
    expect(analyticsService.getPeriodAnalytics).toHaveBeenCalledWith('period-sept-2025');
    expect(screen.getByText('Gestion du budget quotidien')).toBeInTheDocument();
    expect(await screen.findByText('28 jours')).toBeInTheDocument();
    expect(screen.getByText('Bilan par membre')).toBeInTheDocument();
    expect(screen.getAllByText('Camille').length).toBeGreaterThanOrEqual(1);

    // Section Santé & Enveloppes (pliable)
    await user.click(screen.getByRole('button', { name: /Santé & Enveloppes/i }));
    expect(screen.getByText('Part des dépenses par rapport aux revenus')).toBeInTheDocument();
    expect(screen.getByText('83.7%')).toBeInTheDocument();
    expect(screen.getByText('Détails des enveloppes')).toBeInTheDocument();

    // Section Tendances & Habitudes (pliable)
    await user.click(screen.getByRole('button', { name: /Tendances & Habitudes/i }));
    expect(screen.getByText('Projection de fin de mois')).toBeInTheDocument();
    expect(screen.getByText('Avancement du mois vs Enveloppes')).toBeInTheDocument();
    expect(screen.getByText("Santé de l'épargne")).toBeInTheDocument();
    expect(screen.getByText('Évolution multi-mois')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Calculateur 50\/50 & Prorata/i })
    ).toBeInTheDocument();
  }, 15000);

  it('auto-équilibre le reliquat Base Zéro à 0 € vers une enveloppe ou un objectif depuis Budget', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const initialEnvelope: EnvelopeItem = {
      id: 'env-courses-1',
      budgetId: 'budget-1',
      budgetPeriodId: 'period-1',
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      allocatedAmount: 300,
      spentOrPaidAmount: 0,
      date: new Date(year, month - 1, 1).toISOString(),
      isRecurring: true,
      isPaid: false,
      order: 0
    };

    const initialGoal: SavingsGoalItem = {
      id: 'goal-1',
      budgetId: 'budget-1',
      name: 'Vacances',
      icon: '✈️',
      color: '#3B82F6',
      targetAmount: 2000,
      initialAmount: 0,
      currentAmount: 100,
      order: 0
    };

    const initialPeriod: BudgetPeriod = {
      id: 'period-1',
      budgetId: 'budget-1',
      year,
      month,
      label: formatMonthLabel(new Date(year, month - 1, 1)),
      startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
      endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
      summary: {
        plannedIncome: 2000,
        plannedFixedCharges: 1550,
        plannedEnvelopes: 300,
        plannedSavings: 0,
        spentVariables: 0,
        remainingToAllocate: 150,
        remainingToLive: 450
      }
    };

    const balancedPeriod: BudgetPeriod = {
      ...initialPeriod,
      summary: {
        ...initialPeriod.summary,
        plannedEnvelopes: 450,
        remainingToAllocate: 0
      }
    };

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'custom',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: initialPeriod,
      envelopes: [initialEnvelope]
    });

    vi.mocked(goalService.listGoals).mockResolvedValue({
      status: 'ok',
      goals: [initialGoal]
    });

    let isEnvelopeBalanced = false;
    vi.mocked(analyticsService.getPeriodAnalytics).mockImplementation(async () => ({
      status: 'ok',
      analytics: {
        ...finzeeAnalyticsSample,
        periodId: 'period-1',
        budgetId: 'budget-1',
        budgetType: 'personal',
        zeroBased: isEnvelopeBalanced
          ? {
              plannedIncome: 2000,
              totalAllocated: 2000,
              remainingToAllocate: 0,
              isBalanced: true
            }
          : {
              plannedIncome: 2000,
              totalAllocated: 1850,
              remainingToAllocate: 150,
              isBalanced: false
            },
        memberBreakdown: []
      }
    }));

    vi.mocked(analyticsService.fetchBudgetTrends).mockResolvedValue({
      months: 6,
      items: []
    });

    vi.mocked(envelopeService.updateEnvelope).mockImplementation(async () => {
      isEnvelopeBalanced = true;
      return {
        status: 'ok',
        envelope: { ...initialEnvelope, allocatedAmount: 450 },
        period: balancedPeriod
      };
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'johann@eparnio.fr',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light',
        budgetViewMode: 'advanced',
        defaultBudgetSubView: 'synthese'
      }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    await user.click(await screen.findByRole('button', { name: 'Budget' }));
    await user.click(
      await screen.findByRole('button', { name: /Auto-équilibrer à 0 €/i }, { timeout: 5000 })
    );
    await user.click(screen.getByRole('button', { name: /Courses/i }));

    expect(envelopeService.updateEnvelope).toHaveBeenCalledWith('period-1', 'env-courses-1', {
      allocatedAmount: 450
    });
    expect(
      await screen.findByText('Parfait ! Chaque euro du mois a un rôle précis (0 € restant).')
    ).toBeInTheDocument();
  }, 15000);

  it('auto-équilibre le reliquat Base Zéro vers un objectif d’épargne depuis Budget', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const initialGoal: SavingsGoalItem = {
      id: 'goal-vacances',
      budgetId: 'budget-shared-1',
      name: 'Vacances été',
      icon: '✈️',
      color: '#3B82F6',
      targetAmount: 2000,
      initialAmount: 0,
      currentAmount: 100,
      order: 0
    };

    const initialPeriod: BudgetPeriod = {
      id: 'period-2',
      budgetId: 'budget-shared-1',
      year,
      month,
      label: formatMonthLabel(new Date(year, month - 1, 1)),
      startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
      endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
      summary: {
        plannedIncome: 2500,
        plannedFixedCharges: 2300,
        plannedEnvelopes: 0,
        plannedSavings: 0,
        spentVariables: 0,
        remainingToAllocate: 200,
        remainingToLive: 200
      }
    };

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-shared-1',
        name: 'Foyer',
        type: 'shared',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [
          {
            userId: 'user-1',
            role: 'owner',
            color: '#7C3AED',
            declaredMonthlyIncome: 2500,
            joinedAt: '2025-09-01T00:00:00.000Z'
          }
        ],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: initialPeriod,
      envelopes: []
    });

    vi.mocked(goalService.listGoals).mockResolvedValue({
      status: 'ok',
      goals: [initialGoal]
    });

    vi.mocked(analyticsService.getPeriodAnalytics).mockResolvedValue({
      status: 'ok',
      analytics: {
        ...finzeeAnalyticsSample,
        periodId: 'period-2',
        budgetId: 'budget-shared-1',
        budgetType: 'shared',
        zeroBased: {
          plannedIncome: 2500,
          totalAllocated: 2300,
          remainingToAllocate: 200,
          isBalanced: false
        }
      }
    });

    vi.mocked(analyticsService.fetchBudgetTrends).mockResolvedValue({
      months: 6,
      items: []
    });

    vi.mocked(envelopeService.createEnvelope).mockResolvedValue({
      status: 'ok',
      envelope: {
        id: 'env-sav-2',
        budgetId: 'budget-shared-1',
        budgetPeriodId: 'period-2',
        pillar: 'savings',
        linkedGoalId: 'goal-vacances',
        name: 'Équilibrage Vacances été',
        icon: '✈️',
        color: '#3B82F6',
        allocatedAmount: 200,
        spentOrPaidAmount: 200,
        date: new Date(Date.UTC(year, month - 1, 1, 12, 0, 0)).toISOString(),
        isRecurring: false,
        isPaid: true,
        memberId: 'user-1',
        order: 0
      },
      period: {
        ...initialPeriod,
        summary: {
          ...initialPeriod.summary,
          plannedSavings: 200,
          remainingToAllocate: 0
        }
      }
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'johann@eparnio.fr',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light',
        budgetViewMode: 'advanced',
        defaultBudgetSubView: 'synthese'
      }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    await user.click(await screen.findByRole('button', { name: 'Budget' }));
    await user.click(
      await screen.findByRole('button', { name: /Auto-équilibrer à 0 €/i }, { timeout: 5000 })
    );
    await user.click(screen.getByRole('button', { name: /Vacances été/i }));

    expect(envelopeService.createEnvelope).toHaveBeenCalledWith(
      'period-2',
      expect.objectContaining({
        pillar: 'savings',
        linkedGoalId: 'goal-vacances',
        name: 'Équilibrage Vacances été',
        allocatedAmount: 200,
        isRecurring: false,
        isPaid: true,
        memberId: 'user-1'
      })
    );
  }, 15000);
});

```

---

## `frontend/src/__tests__/androidWidgetBridge.test.tsx`

```tsx
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isAndroidNativeApp,
  selectTopWidgetEnvelopes,
  subscribeNativeAppUrlOpen,
  syncAndroidWidgetData
} from '../utils/androidWidgetBridge';
import { parseNativeQuickAddUrl } from '../utils/quickAddDeepLink';

describe('androidWidgetBridge & Deep-Link natif Android', () => {
  afterEach(() => {
    delete (window as unknown as { Capacitor?: unknown }).Capacitor;
  });

  it('est un no-op sûr sur navigateur web (hors Capacitor)', async () => {
    expect(isAndroidNativeApp()).toBe(false);

    const synced = await syncAndroidWidgetData({
      dailyBudget: 28.5,
      remainingToLive: 420,
      daysRemaining: 15,
      budgetName: 'Budget Perso',
      isNegative: false
    });
    expect(synced).toBe(false);

    const unsubscribe = subscribeNativeAppUrlOpen(() => {});
    expect(() => unsubscribe()).not.toThrow();
  });

  it('transmet les données au plugin WidgetBridge sur plateforme native', async () => {
    const updateWidgetData = vi.fn().mockResolvedValue(undefined);
    (window as unknown as { Capacitor?: unknown }).Capacitor = {
      isNativePlatform: () => true,
      Plugins: {
        WidgetBridge: { updateWidgetData }
      }
    };

    expect(isAndroidNativeApp()).toBe(true);
    const synced = await syncAndroidWidgetData({
      dailyBudget: 28.556,
      remainingToLive: 420.123,
      daysRemaining: 15,
      budgetName: 'Budget Perso',
      isNegative: false
    });

    expect(synced).toBe(true);
    expect(updateWidgetData).toHaveBeenCalledWith({
      dailyBudget: 28.56,
      remainingToLive: 420.12,
      daysRemaining: 15,
      budgetName: 'Budget Perso',
      isNegative: false
    });
  });

  it('parse correctement les deep-links natifs eparnio://quick-add (voice & ocr)', () => {
    const voice = parseNativeQuickAddUrl('eparnio://quick-add?mode=voice');
    expect(voice).toEqual({
      source: 'deep_link',
      mode: 'voice'
    });

    const ocr = parseNativeQuickAddUrl('eparnio://quick-add?mode=ocr&envelope=Courses');
    expect(ocr).toEqual({
      source: 'deep_link',
      mode: 'ocr',
      envelopeName: 'Courses'
    });

    const fromEnvelopeWidget = parseNativeQuickAddUrl(
      'eparnio://quick-add?envelopeId=env-123&budgetId=bud-456'
    );
    expect(fromEnvelopeWidget).toEqual({
      source: 'deep_link',
      envelopeId: 'env-123',
      budgetId: 'bud-456'
    });
  });

  it('sélectionne jusqu’à 4 enveloppes prioritaires avec rolloverAmount', () => {
    const result = selectTopWidgetEnvelopes([
      { id: '1', name: 'Loisirs', icon: '🎮', allocatedAmount: 100, spentOrPaidAmount: 20 },
      { id: '2', name: 'Courses', icon: '🛒', allocatedAmount: 400, rolloverAmount: 50, spentOrPaidAmount: 405 },
      { id: '3', name: 'Sorties', icon: '🍔', allocatedAmount: 150, spentOrPaidAmount: 165 },
      { id: '4', name: 'Essence', icon: '⛽', allocatedAmount: 120, spentOrPaidAmount: 60 },
      { id: '5', name: 'Santé', icon: '💊', allocatedAmount: 80, spentOrPaidAmount: 0 }
    ]);

    expect(result).toHaveLength(4);
    expect(result[0]).toMatchObject({ id: '3', remaining: -15, percentUsed: 110 });
    expect(result[1]).toMatchObject({ id: '2', allocated: 450, remaining: 45, percentUsed: 90 });
    expect(result[2]).toMatchObject({ id: '4', remaining: 60, percentUsed: 50 });
    expect(result[3]).toMatchObject({ id: '1', remaining: 80, percentUsed: 20 });
  });
});

```

---

## `frontend/src/__tests__/anomalyDetection.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnomalousExpensesCard } from '../features/analytics/AnomalousExpensesCard';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPES = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    allocatedAmount: 300,
    spentOrPaidAmount: 50,
    icon: '🛒',
    color: '#22C55E',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  }
] as unknown as EnvelopeItem[];

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.classList.remove('dark');
});

describe('Étape 34 — Détection des Dépenses Atypiques (Frontend)', () => {
  it('affiche le bandeau préventif en temps réel dans QuickAddExpenseSheet (mode clair)', () => {
    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        anomalyThresholds={{
          'env-1': { median: 25, historyCount: 6, warningThreshold: 50 }
        }}
        onSubmit={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 8' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));

    expect(screen.getByRole('status')).toHaveTextContent(/Montant inhabituel/);
  });

  it('affiche AnomalousExpensesCard et acquitte une alerte (mode sombre)', () => {
    document.documentElement.classList.add('dark');
    const onDismiss = vi.fn();

    render(
      <AnomalousExpensesCard
        anomalies={[
          {
            transactionId: 'tx-1',
            envelopeId: 'env-1',
            envelopeName: 'Courses',
            label: 'Traiteur',
            amount: 160,
            date: '2026-11-15T00:00:00.000Z',
            severity: 'warning',
            reason: '4x superieur a la mediane habituelle'
          }
        ]}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText('Dépenses atypiques du mois')).toBeInTheDocument();
    expect(screen.getByText(/Traiteur/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: "C'est normal" }));
    expect(onDismiss).toHaveBeenCalledWith('tx-1');
  });
});

```

---

## `frontend/src/__tests__/assetHistoryView.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AssetHistoryView } from '../features/budget/patrimoine/AssetHistoryView';
import type { AssetAccountDTO } from '../services/netWorth.service';

function buildAccount(): AssetAccountDTO {
  const now = new Date();
  const currentMonthDate = new Date(now.getFullYear(), now.getMonth(), 10, 12, 0, 0).toISOString();
  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 15, 12, 0, 0).toISOString();
  const lastYearDate = new Date(now.getFullYear() - 1, 2, 5, 12, 0, 0).toISOString();

  return {
    id: 'asset-1',
    budgetId: 'budget-1',
    name: 'Livret A',
    category: 'cash',
    icon: '🏦',
    color: '#10B981',
    currentBalance: 2450,
    linkedGoals: [],
    updatedAt: currentMonthDate,
    operations: [
      {
        id: 'op-1',
        date: currentMonthDate,
        type: 'add',
        amount: 300,
        label: 'Versement mensuel',
        balanceAfter: 2450,
        counterpartyType: 'external',
        counterpartyName: 'Compte courant'
      },
      {
        id: 'op-2',
        date: prevMonthDate,
        type: 'withdraw',
        amount: 150,
        label: 'Retrait vacances',
        balanceAfter: 2150,
        counterpartyType: 'external'
      },
      {
        id: 'op-3',
        date: lastYearDate,
        type: 'transfer_in',
        amount: 500,
        label: 'Virement prime',
        balanceAfter: 2300,
        counterpartyType: 'asset',
        counterpartyName: 'LDDS'
      }
    ]
  };
}

describe('AssetHistoryView', () => {
  it('affiche par défaut tous les mouvements tous mois confondus et les totaux', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    expect(screen.getByText('Livret A')).toBeInTheDocument();
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.getByText('Virement prime')).toBeInTheDocument();
    expect(screen.getByText('3 opérations')).toBeInTheDocument();
  });

  it('filtre par type, par recherche et permet de réinitialiser les filtres', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Sorties/i }));
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.queryByText('Versement mensuel')).not.toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Rechercher/i);
    fireEvent.change(searchInput, { target: { value: 'introuvable' } });
    expect(screen.getByText(/Aucune opération correspondante/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Réinitialiser les filtres/i }));
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.getByText('Retrait vacances')).toBeInTheDocument();
    expect(screen.getByText('Virement prime')).toBeInTheDocument();
  });

  it('filtre par plage de dates (Ce mois et Plage personnalisée)', () => {
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ce mois' }));
    expect(screen.getByText('Versement mensuel')).toBeInTheDocument();
    expect(screen.queryByText('Retrait vacances')).not.toBeInTheDocument();
    expect(screen.queryByText('Virement prime')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Plage' }));
    expect(screen.getByLabelText('Du')).toBeInTheDocument();
    expect(screen.getByLabelText('Au')).toBeInTheDocument();
  });

  it('exige une confirmation en 2 temps avant de supprimer une opération', () => {
    const onDeleteOperation = vi.fn();
    render(
      <AssetHistoryView
        account={buildAccount()}
        onBack={vi.fn()}
        onDeleteOperation={onDeleteOperation}
      />
    );

    const deleteBtn = screen.getByRole('button', {
      name: /Supprimer l'opération Versement mensuel/i
    });
    fireEvent.click(deleteBtn);
    expect(onDeleteOperation).not.toHaveBeenCalled();

    const confirmBtn = screen.getByRole('button', {
      name: /Supprimer l'opération Versement mensuel/i
    });
    fireEvent.click(confirmBtn);
    expect(onDeleteOperation).toHaveBeenCalledTimes(1);
    expect(onDeleteOperation).toHaveBeenCalledWith('asset-1', 'op-1');
  });
});

```

---

## `frontend/src/__tests__/auth-budget.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import * as authService from '../services/auth.service';
import * as budgetService from '../services/budget.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type { BudgetSpace, UserProfile } from '../types/budget.types';

vi.mock('../services/auth.service', () => ({
  browserSupportsWebAuthn: () => false,
  fetchAuthConfig: vi.fn().mockResolvedValue({ registrationRequiresInviteCode: false }),
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  fetchMe: vi.fn(),
  updateMe: vi.fn(),
  updatePassword: vi.fn(),
  regenerateRecoveryKey: vi.fn(),
  requestPasswordResetCode: vi.fn()
}));

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn(),
    createBudget: vi.fn(),
    updateBudget: vi.fn(),
    deleteBudget: vi.fn(),
    generateBudgetInvite: vi.fn()
  };
});

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false }
    }
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}

const sampleUser: UserProfile = {
  id: 'user-1',
  email: 'camille@eparnio.fr',
  displayName: 'Camille',
  avatarEmoji: '👩',
  hasCompletedOnboarding: true,
  preferences: {
    currency: 'EUR',
    budgetStartDay: 1,
    theme: 'light'
  }
};

const defaultBudget: BudgetSpace = {
  id: 'budget-1',
  name: 'Budget Perso',
  type: 'personal',
  ownerId: 'user-1',
  contributionMode: 'equal_50_50',
  members: [
    {
      userId: 'user-1',
      role: 'owner',
      color: '#7C3AED',
      declaredMonthlyIncome: 0,
      joinedAt: '2026-01-01T00:00:00.000Z'
    }
  ],
  budgetStartDay: 1
};

const sharedBudget: BudgetSpace = {
  id: 'budget-2',
  name: 'Budget Couple',
  type: 'shared',
  ownerId: 'user-1',
  contributionMode: 'income_prorata',
  members: defaultBudget.members,
  budgetStartDay: 28
};

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  vi.clearAllMocks();
});

describe('Étape 2 — Auth, Création de compte, Mot de passe, Onboarding & Multi-Budgets', () => {
  it('permet de créer un compte puis de compléter l’Onboarding en 3 étapes', async () => {
    const user = userEvent.setup();
    vi.mocked(authService.registerUser).mockResolvedValue({
      status: 'ok',
      token: 'jwt-new',
      user: { ...sampleUser, hasCompletedOnboarding: false, recoveryKeyHint: 'EPAR-****-CD34' },
      defaultBudget,
      recoveryKey: 'EPAR-AB12-CD34'
    });
    vi.mocked(authService.updateMe).mockResolvedValue({
      ...sampleUser,
      hasCompletedOnboarding: true,
      preferences: { ...sampleUser.preferences, budgetStartDay: 28 }
    });
    vi.mocked(budgetService.listBudgets).mockResolvedValue([defaultBudget]);

    renderApp();

    // Bascule sur Création de compte & rejet d'un mot de passe faible
    await user.click(await screen.findByRole('tab', { name: 'Créer un compte' }));
    await user.click(screen.getByRole('radio', { name: 'Avatar 👩' }));
    await user.type(screen.getByLabelText('Prénom ou pseudo'), 'Camille');
    await user.type(screen.getByLabelText('Adresse e-mail'), 'camille@eparnio.fr');
    const pwdInput = screen.getByLabelText('Mot de passe');
    await user.type(pwdInput, 'abcdefgh');
    await user.click(screen.getByRole('button', { name: 'Créer mon compte' }));
    expect(
      screen.getByText(
        'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre.'
      )
    ).toBeInTheDocument();
    expect(authService.registerUser).not.toHaveBeenCalled();

    await user.clear(pwdInput);
    await user.type(pwdInput, 'MotDePasseSolide9!');
    await user.click(screen.getByRole('button', { name: 'Créer mon compte' }));

    await waitFor(() => {
      expect(authService.registerUser).toHaveBeenCalledWith({
        displayName: 'Camille',
        avatarEmoji: '👩',
        email: 'camille@eparnio.fr',
        password: 'MotDePasseSolide9!'
      });
    });

    // Étape 1 -> 2 -> 3 de l'Onboarding Base Zéro (+ Clé de récupération personnelle)
    expect(await screen.findByText('Le principe du Budget Base Zéro')).toBeInTheDocument();
    expect(screen.getByText('Clé de récupération personnelle')).toBeInTheDocument();
    expect(screen.getByText('EPAR-AB12-CD34')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Copier la clé' }));
    expect(await screen.findByText('Clé copiée')).toBeInTheDocument();
    const downloadClickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    try {
      await user.click(screen.getByRole('button', { name: 'Télécharger (.txt)' }));
      expect(await screen.findByText('Fichier téléchargé')).toBeInTheDocument();
      expect(downloadClickSpy).toHaveBeenCalledTimes(1);
    } finally {
      downloadClickSpy.mockRestore();
    }
    await user.click(screen.getByRole('button', { name: 'Suivant : découvrir les 4 piliers' }));
    expect(screen.getByText('4 piliers clairs et saisie au pouce')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Suivant' }));

    expect(screen.getByText('Quel jour commence votre mois ?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Le 28' }));
    await user.click(
      screen.getByRole('button', { name: /configurer plus tard|passer|terminer/i })
    );

    await waitFor(() => {
      expect(authService.updateMe).toHaveBeenCalledWith({
        budgetStartDay: 28,
        hasCompletedOnboarding: true,
        defaultTab: 'budget'
      });
    });

    expect(await screen.findByText('Bonjour Camille')).toBeInTheDocument();
  });

  it('permet de mettre à jour le mot de passe depuis l’écran de connexion puis de se connecter', async () => {
    const user = userEvent.setup();
    vi.mocked(authService.updatePassword).mockResolvedValue({
      status: 'ok',
      message: 'Mot de passe mis à jour avec succès'
    });
    vi.mocked(authService.loginUser).mockResolvedValue({
      status: 'ok',
      token: 'jwt-login',
      user: sampleUser
    });
    vi.mocked(budgetService.listBudgets).mockResolvedValue([defaultBudget]);

    renderApp();

    // Ouvrir l'écran de mise à jour du mot de passe
    await user.click(await screen.findByRole('button', { name: 'Mot de passe oublié / Mettre à jour' }));
    await user.type(screen.getByLabelText('Adresse e-mail'), 'camille@eparnio.fr');
    await user.type(
      screen.getByLabelText('Clé de récupération ou mot de passe actuel'),
      'epar-ab12-cd34'
    );
    await user.type(screen.getByLabelText('Nouveau mot de passe'), 'NouveauSecret2026!');
    await user.click(screen.getByRole('button', { name: 'Mettre à jour mon mot de passe' }));

    await waitFor(() => {
      expect(authService.updatePassword).toHaveBeenCalledWith({
        email: 'camille@eparnio.fr',
        recoveryKey: 'EPAR-AB12-CD34',
        newPassword: 'NouveauSecret2026!'
      });
    });

    expect(
      await screen.findByText('Mot de passe mis à jour avec succès. Vous pouvez vous connecter.')
    ).toBeInTheDocument();

    // Connexion avec le nouveau mot de passe
    await user.type(screen.getByLabelText('Mot de passe'), 'NouveauSecret2026!');
    await user.click(screen.getByRole('button', { name: 'Se connecter' }));

    await waitFor(() => {
      expect(authService.loginUser).toHaveBeenCalledWith({
        email: 'camille@eparnio.fr',
        password: 'NouveauSecret2026!'
      });
    });
    expect(await screen.findByText('Bonjour Camille')).toBeInTheDocument();
  });

  it('permet de demander un code e-mail gratuit (SMTP) et réinitialiser avec un code à 6 chiffres', async () => {
    const user = userEvent.setup();
    vi.mocked(authService.requestPasswordResetCode).mockResolvedValue({
      status: 'ok',
      message: 'Un code à 6 chiffres a été envoyé par e-mail.'
    });
    vi.mocked(authService.updatePassword).mockResolvedValue({
      status: 'ok',
      message: 'Mot de passe mis à jour avec succès'
    });

    renderApp();

    await user.click(await screen.findByRole('button', { name: 'Mot de passe oublié / Mettre à jour' }));
    await user.type(screen.getByLabelText('Adresse e-mail'), 'camille@eparnio.fr');
    await user.click(screen.getByRole('button', { name: 'Recevoir un code par e-mail (gratuit)' }));

    await waitFor(() => {
      expect(authService.requestPasswordResetCode).toHaveBeenCalledWith('camille@eparnio.fr');
    });
    expect(
      await screen.findByText('Un code à 6 chiffres a été envoyé par e-mail.')
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Clé de récupération ou mot de passe actuel'), '123456');
    await user.type(screen.getByLabelText('Nouveau mot de passe'), 'NouveauSecret2026!');
    await user.click(screen.getByRole('button', { name: 'Mettre à jour mon mot de passe' }));

    await waitFor(() => {
      expect(authService.updatePassword).toHaveBeenCalledWith({
        email: 'camille@eparnio.fr',
        emailCode: '123456',
        newPassword: 'NouveauSecret2026!'
      });
    });
  });

  it('gère ProfileSheet (édition profil, changement mot de passe, déconnexion)', async () => {
    const user = userEvent.setup();
    useAuthStore.getState().setSession('jwt-1', sampleUser);
    vi.mocked(budgetService.listBudgets).mockResolvedValue([defaultBudget]);
    vi.mocked(authService.updateMe).mockResolvedValue({
      ...sampleUser,
      displayName: 'Camille Pro',
      preferences: { ...sampleUser.preferences, budgetStartDay: 25, theme: 'dark' }
    });
    vi.mocked(authService.updatePassword).mockResolvedValue({
      status: 'ok',
      message: 'Mot de passe mis à jour avec succès'
    });
    vi.mocked(authService.regenerateRecoveryKey).mockResolvedValue({
      status: 'ok',
      recoveryKey: 'EPAR-ZX98-QP76',
      user: { ...sampleUser, recoveryKeyHint: 'EPAR-****-QP76' }
    });

    renderApp();

    await user.click(screen.getByRole('button', { name: 'Profil de Camille' }));
    const nameInput = await screen.findByLabelText('Prénom ou pseudo', {}, { timeout: 5000 });
    expect(screen.getByRole('button', { name: 'Enregistrer le profil' })).toBeDisabled();
    await user.clear(nameInput);
    await user.type(nameInput, 'Camille Pro');
    expect(screen.getByRole('button', { name: 'Enregistrer le profil' })).not.toBeDisabled();
    await user.click(screen.getByRole('tab', { name: /préférences/i }));
    await user.click(screen.getByRole('button', { name: 'Sombre' }));
    await user.click(screen.getByRole('button', { name: 'Enregistrer les préférences' }));

    await waitFor(() => {
      expect(authService.updateMe).toHaveBeenCalledWith(
        expect.objectContaining({
          displayName: 'Camille Pro',
          avatarEmoji: '👩',
          theme: 'dark'
        })
      );
    });
    expect(
      await screen.findByText('Modification du profil enregistrée !')
    ).toBeInTheDocument();

    // Réouvrir ProfileSheet pour la mise à jour du mot de passe
    await user.click(screen.getByRole('button', { name: 'Profil de Camille Pro' }));
    await user.click(await screen.findByRole('tab', { name: /sécurité/i }));
    await user.type(screen.getByLabelText('Mot de passe actuel'), 'AncienPass1!');
    await user.type(screen.getByLabelText('Nouveau mot de passe (8 caractères min.)'), 'NouveauPass2!');
    await user.click(screen.getByRole('button', { name: 'Mettre à jour le mot de passe' }));

    await waitFor(() => {
      expect(authService.updatePassword).toHaveBeenCalledWith({
        currentPassword: 'AncienPass1!',
        newPassword: 'NouveauPass2!'
      });
    });

    // Régénération de la clé de récupération dans ProfileSheet
    await user.click(screen.getByRole('button', { name: 'Générer une nouvelle clé de secours' }));
    await waitFor(() => {
      expect(authService.regenerateRecoveryKey).toHaveBeenCalled();
    });
    expect(await screen.findByText('EPAR-ZX98-QP76')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Copier' }));
    expect(await screen.findByText(/Copié/i)).toBeInTheDocument();
    const profileDownloadSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});
    try {
      await user.click(screen.getByRole('button', { name: 'Télécharger (.txt)' }));
      expect(await screen.findByText('Fichier téléchargé')).toBeInTheDocument();
      expect(profileDownloadSpy).toHaveBeenCalledTimes(1);
    } finally {
      profileDownloadSpy.mockRestore();
    }

    // Déconnexion (retour sur l'onglet Profil)
    await user.click(screen.getByRole('tab', { name: 'Profil' }));
    await user.click(screen.getByRole('button', { name: 'Se déconnecter' }));
    expect(await screen.findByRole('button', { name: 'Se connecter' })).toBeInTheDocument();
  });

  it('gère BudgetSwitcherOverlay, ShareBudgetModal et BudgetSettingsSheet (création, édition, suppression)', async () => {
    const user = userEvent.setup();
    useAuthStore.getState().setSession('jwt-1', sampleUser);
    vi.mocked(budgetService.listBudgets).mockResolvedValue([defaultBudget, sharedBudget]);
    vi.mocked(budgetService.createBudget).mockResolvedValue({
      ...sharedBudget,
      id: 'budget-3',
      name: 'Budget Vacances'
    });
    vi.mocked(budgetService.updateBudget).mockResolvedValue({
      ...defaultBudget,
      name: 'Budget Perso Renommé'
    });
    vi.mocked(budgetService.deleteBudget).mockResolvedValue({
      status: 'ok',
      message: 'Espace budgétaire supprimé'
    });
    vi.mocked(budgetService.generateBudgetInvite).mockResolvedValue({
      status: 'ok',
      inviteCode: 'REGEN24H',
      inviteExpiresAt: '2026-11-16T12:00:00.000Z',
      budget: {
        ...defaultBudget,
        inviteCode: 'REGEN24H',
        inviteExpiresAt: '2026-11-16T12:00:00.000Z'
      }
    });

    renderApp();

    // Ouvrir le sélecteur d'espace
    await user.click(screen.getByRole('button', { name: "Changer d'espace budget" }));
    expect(
      await screen.findByRole('dialog', { name: 'Sélecteur d’espace budget' })
    ).toBeInTheDocument();
    expect(screen.getByText('Espace actuel')).toBeInTheDocument();

    // Naviguer vers la carte suivante puis revenir
    await user.click(screen.getByRole('button', { name: 'Espace budget suivant' }));
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Espace budget précédent' }));
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    // Ouvrir la modale de partage
    await user.click(screen.getByRole('button', { name: 'Partager Budget Perso' }));
    expect(
      screen.getByText('Partagez votre espace Eparnio avec vos proches !')
    ).toBeInTheDocument();
    expect(screen.getByText('Lien et QR Code valables 24 heures')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Régénérer le code (24h)' }));
    await waitFor(() => {
      expect(budgetService.generateBudgetInvite).toHaveBeenCalledWith('budget-1');
    });
    await user.click(screen.getByRole('button', { name: 'Envoyer par SMS' }));
    expect(await screen.findByText(/Invitation SMS préparée/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Scanner le QR Code' }));
    expect(await screen.findByText(/QR Code disponible au partage/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: "Copier l'URL d'invitation" }));
    expect(
      await screen.findByText(/URL d’invitation copiée dans le presse-papiers/i)
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Annuler' }));

    // Ouvrir les options ••• et renommer + supprimer
    await user.click(screen.getByRole('button', { name: 'Options pour Budget Perso' }));
    const spaceNameInput = await screen.findByLabelText('Nom de l’espace', {}, { timeout: 5000 });
    await user.clear(spaceNameInput);
    await user.type(spaceNameInput, 'Budget Perso Renommé');
    await user.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }));

    await waitFor(() => {
      expect(budgetService.updateBudget).toHaveBeenCalledWith('budget-1', {
        name: 'Budget Perso Renommé',
        budgetStartDay: 1
      });
    });

    // Créer un nouvel espace depuis le BudgetSwitcher
    await user.click(screen.getByRole('button', { name: "Changer d'espace budget" }));
    await user.click(screen.getByRole('button', { name: 'Nouvel espace budget' }));
    await user.type(screen.getByLabelText('Nom de l’espace'), 'Budget Vacances');
    await user.click(screen.getByRole('button', { name: 'Créer l’espace' }));

    await waitFor(() => {
      expect(budgetService.createBudget).toHaveBeenCalledWith({
        name: 'Budget Vacances',
        type: 'shared',
        budgetStartDay: 1
      });
    });

    // Supprimer l'espace secondaire via Options
    await user.click(screen.getByRole('button', { name: "Changer d'espace budget" }));
    await user.click(screen.getByRole('button', { name: 'Options pour Budget Perso' }));
    await user.click(screen.getByRole('button', { name: 'Supprimer cet espace' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer la suppression' }));

    await waitFor(() => {
      expect(budgetService.deleteBudget).toHaveBeenCalledWith('budget-1');
    });
  }, 15000);
});

```

---

## `frontend/src/__tests__/authSplashFallback.test.tsx`

```tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSplashFallback } from '../features/app/AuthSplashFallback';
import {
  getSplashTips,
  LAST_SPLASH_TIP_STORAGE_KEY
} from '../features/app/splashTips';
import { changeLanguage } from '../i18n';

describe('AuthSplashFallback (Étape 166)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    changeLanguage('fr');
  });

  afterEach(() => {
    vi.useRealTimers();
    window.localStorage.clear();
    changeLanguage('fr');
  });

  it('affiche le logo SVG Eparnio sans carte d’astuce avant 1,5 s (anti-flash)', () => {
    render(<AuthSplashFallback />);

    expect(screen.getByTestId('eparnio-splash-logo')).toBeInTheDocument();
    expect(screen.getByText('Eparnio')).toBeInTheDocument();
    expect(screen.queryByTestId('splash-tip-card')).not.toBeInTheDocument();
    expect(screen.queryByText('€')).not.toBeInTheDocument();
  });

  it('affiche le statut de connexion et une astuce après 1,5 s, puis le message de réveil serveur après 6 s', () => {
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Connexion à votre espace…')).toBeInTheDocument();
    expect(screen.getByTestId('splash-tip-card')).toBeInTheDocument();
    expect(screen.getByText('Budget Base Zéro')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(4500);
    });

    expect(
      screen.getByText('Le serveur se réveille, encore quelques secondes…')
    ).toBeInTheDocument();
  });

  it('passe à l’astuce suivante au tap, tourne automatiquement toutes les 9 s et mémorise dans localStorage', () => {
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    const card = screen.getByTestId('splash-tip-card');
    expect(screen.getByText('1/40')).toBeInTheDocument();

    fireEvent.click(card);
    expect(screen.getByText('2/40')).toBeInTheDocument();
    expect(screen.getByText('Tableau de bord Budget unifié')).toBeInTheDocument();
    expect(window.localStorage.getItem(LAST_SPLASH_TIP_STORAGE_KEY)).toBe('1');

    act(() => {
      vi.advanceTimersByTime(9000);
    });

    expect(screen.getByText('3/40')).toBeInTheDocument();
    expect(screen.getByText('Clôture de fin de mois')).toBeInTheDocument();
  });

  it('reprend à l’astuce suivante lors d’une nouvelle ouverture grâce à localStorage', () => {
    window.localStorage.setItem(LAST_SPLASH_TIP_STORAGE_KEY, '4');

    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('6/40')).toBeInTheDocument();
    expect(screen.getByText('Pointage bancaire (✓)')).toBeInTheDocument();
  });

  it('supporte la parité FR / EN avec 40 astuces dans chaque langue', () => {
    const frTips = getSplashTips('fr');
    const enTips = getSplashTips('en');
    expect(frTips).toHaveLength(40);
    expect(enTips).toHaveLength(40);
    expect(frTips.map((t) => t.id)).toEqual(enTips.map((t) => t.id));

    changeLanguage('en');
    render(<AuthSplashFallback />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Connecting to your workspace…')).toBeInTheDocument();
    expect(screen.getByText('Zero-Based Budget')).toBeInTheDocument();
    expect(screen.getByText('Tap for another tip')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/bottomNavAndRevenuesReservoir.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BottomNav, BOTTOM_NAV_ITEMS } from '../components/layout/BottomNav';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import { RevenuesTab } from '../features/tabs/RevenuesTab';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2850,
  plannedFixedCharges: 1200,
  plannedEnvelopes: 800,
  plannedSavings: 450,
  spentVariables: 320,
  remainingToAllocate: 400,
  remainingToLive: 880
};

const mockIncome: EnvelopeItem = {
  id: 'inc-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'income',
  name: 'Salaire',
  icon: '💶',
  color: '#16A34A',
  allocatedAmount: 2850,
  spentOrPaidAmount: 2850,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: true,
  isPaid: true,
  order: 0
};

describe('Étape 172 — BottomNav 4 onglets symétriques, + centré & Retour Budget depuis Revenus', () => {
  it('rend exactement 4 onglets symétriques autour du bouton + centré dans BottomNav', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onQuickAdd = vi.fn();

    expect(BOTTOM_NAV_ITEMS.map((item) => item.id)).toEqual([
      'budget',
      'enveloppes',
      'depenses',
      'epargne'
    ]);

    const { container } = render(
      <BottomNav
        activeTab="budget"
        onChange={onChange}
        actionSlot={
          <QuickAddButton variant="docked" onClick={onQuickAdd} ariaLabel="Ajouter une dépense" />
        }
      />
    );

    const listItems = container.querySelectorAll('nav ul > li');
    expect(listItems).toHaveLength(5);

    // Le 3e élément (index 2) est le bouton + centré dans la barre
    const centerButton = listItems[2].querySelector('button');
    expect(centerButton).toHaveAttribute('aria-label', 'Ajouter une dépense');

    await user.click(centerButton!);
    expect(onQuickAdd).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Fixes' }));
    expect(onChange).toHaveBeenCalledWith('depenses');
  });

  it('affiche le bouton Retour au Budget dans RevenuesTab lorsque onBackToBudget est fourni', async () => {
    const user = userEvent.setup();
    const onBackToBudget = vi.fn();

    render(
      <RevenuesTab
        items={[mockIncome]}
        summary={mockSummary}
        onAddIncome={vi.fn()}
        onEditIncome={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteIncome={vi.fn()}
        onBackToBudget={onBackToBudget}
      />
    );

    const backBtn = screen.getByRole('button', { name: 'Retour au Budget' });
    await user.click(backBtn);
    expect(onBackToBudget).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/budgetCollapsibleSections.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BudgetKpiStrip } from '../features/analytics/BudgetKpiStrip';
import {
  COLLAPSIBLE_SECTION_STORAGE_PREFIX,
  CollapsibleSection
} from '../features/analytics/CollapsibleSection';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import type { EnvelopeItem, PeriodAnalytics } from '../types/budget.types';

const sampleAnalytics: PeriodAnalytics = {
  periodId: 'period-1',
  budgetId: 'budget-1',
  budgetType: 'personal',
  cashFlow: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 1200,
    spentVariables: 400,
    plannedSavings: 600,
    remainingToLive: 800
  },
  dailyBudget: {
    startDate: '2025-11-01T00:00:00.000Z',
    endDate: '2025-11-30T23:59:59.999Z',
    referenceDate: '2025-11-11T12:00:00.000Z',
    totalDays: 30,
    daysRemaining: 20,
    remainingToLive: 800,
    dailyAmount: 40
  },
  allocation: {
    totalOutflows: 2200,
    plannedIncome: 3000,
    items: [
      { key: 'fixed', label: 'Fixe', color: '#8B5CF6', amount: 1200, percentage: 54.5, incomeSharePercentage: 40 },
      { key: 'variable', label: 'Variable', color: '#3B82F6', amount: 400, percentage: 18.2, incomeSharePercentage: 13.3 },
      { key: 'savings', label: 'Épargne', color: '#22C55E', amount: 600, percentage: 27.3, incomeSharePercentage: 20 }
    ]
  },
  zeroBased: {
    plannedIncome: 3000,
    totalAllocated: 3000,
    remainingToAllocate: 0,
    isBalanced: true
  },
  memberBreakdown: [],
  serenityScore: {
    status: 'ready',
    score: 84,
    level: 'serein',
    levelLabel: 'Serein',
    levelDescription: 'Budget bien maîtrisé',
    deltaFromPreviousMonth: 4,
    pillars: [],
    allocationComparison: {
      actual: { fixedPct: 40, variablePct: 40, savingsPct: 20 },
      target: { fixedPct: 50, variablePct: 30, savingsPct: 20, preset: 'classic' }
    },
    tips: [],
    history: []
  }
};

const envelopeAtRisk: EnvelopeItem = {
  id: 'env-risk',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#22C55E',
  allocatedAmount: 400,
  spentOrPaidAmount: 380,
  isRecurring: false,
  isPaid: false,
  date: '2025-11-01T00:00:00.000Z',
  order: 0
};

afterEach(() => {
  sessionStorage.clear();
  vi.clearAllMocks();
});

describe('Étape 103 — BudgetKpiStrip & CollapsibleSection', () => {
  it('affiche les KPIs essentiels en mode Essentiel et ajoute Sérénité + Solde en mode Détaillé', async () => {
    const user = userEvent.setup();
    const onSelectSerenity = vi.fn();
    const onSelectReconcile = vi.fn();

    const { rerender } = render(
      <BudgetKpiStrip
        analytics={sampleAnalytics}
        budgetViewMode="essential"
        activeBalance={1450}
        showCheckingKpi
        onSelectSerenity={onSelectSerenity}
        onSelectReconcile={onSelectReconcile}
      />
    );

    expect(screen.getByTestId('budget-kpi-strip')).toBeInTheDocument();
    expect(screen.getByText('Reste à vivre')).toBeInTheDocument();
    expect(screen.getByText('Budget / jour')).toBeInTheDocument();
    expect(screen.getByText('0 € ✓')).toBeInTheDocument();
    expect(screen.queryByText('84/100')).not.toBeInTheDocument();
    expect(screen.queryByText('Solde estimé')).not.toBeInTheDocument();

    rerender(
      <BudgetKpiStrip
        analytics={sampleAnalytics}
        budgetViewMode="advanced"
        activeBalance={1450}
        showCheckingKpi
        onSelectSerenity={onSelectSerenity}
        onSelectReconcile={onSelectReconcile}
      />
    );

    await user.click(screen.getByRole('button', { name: /Sérénité/i }));
    expect(onSelectSerenity).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Solde estimé/i }));
    expect(onSelectReconcile).toHaveBeenCalledTimes(1);
  });

  it('persiste l’état ouvert/plié de CollapsibleSection dans sessionStorage et affiche le badge d’alerte', async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <CollapsibleSection
        sectionId="health"
        title="Santé & Enveloppes"
        icon={<span>❤️</span>}
        summary="Répartition, enveloppes et sérénité"
        alertBadge="2 alertes"
        defaultOpen={false}
      >
        <div>Contenu santé</div>
      </CollapsibleSection>
    );

    const toggleBtn = screen.getByRole('button', { name: /Santé & Enveloppes/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('2 alertes')).toBeInTheDocument();
    expect(screen.queryByText('Contenu santé')).not.toBeInTheDocument();

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Contenu santé')).toBeInTheDocument();
    expect(sessionStorage.getItem(`${COLLAPSIBLE_SECTION_STORAGE_PREFIX}health`)).toBe('true');

    unmount();
    render(
      <CollapsibleSection
        sectionId="health"
        title="Santé & Enveloppes"
        icon={<span>❤️</span>}
        defaultOpen={false}
      >
        <div>Contenu santé</div>
      </CollapsibleSection>
    );
    expect(screen.getByText('Contenu santé')).toBeInTheDocument();
  });

  it('affiche le mode Essentiel sans accordéon et affiche le badge d’alerte + Outils en mode Détaillé', async () => {
    const user = userEvent.setup();
    const onOpenWhatIf = vi.fn();
    const onOpenWrapped = vi.fn();

    const { rerender } = render(
      <MonthlyInsights
        analytics={sampleAnalytics}
        envelopes={[envelopeAtRisk]}
        budgetViewMode="essential"
        onOpenWhatIf={onOpenWhatIf}
        onOpenWrapped={onOpenWrapped}
      />
    );

    expect(screen.queryByTestId('budget-kpi-strip')).not.toBeInTheDocument();
    expect(screen.queryByTestId('collapsible-section-health')).not.toBeInTheDocument();
    expect(screen.getByText("Entrées et sorties d'argent")).toBeInTheDocument();

    rerender(
      <MonthlyInsights
        analytics={sampleAnalytics}
        envelopes={[envelopeAtRisk]}
        budgetViewMode="advanced"
        onOpenWhatIf={onOpenWhatIf}
        onOpenWrapped={onOpenWrapped}
      />
    );

    expect(screen.getByTestId('budget-kpi-strip')).toBeInTheDocument();

    expect(screen.getByRole('tab', { name: /Essentiel/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Santé/i })).toBeInTheDocument();
    expect(screen.getByText('1 alerte')).toBeInTheDocument();

    const toolsTab = screen.getByRole('tab', { name: /Outils/i });
    await user.click(toolsTab);
    await user.click(screen.getByRole('button', { name: /Simuler un achat/i }));
    await user.click(screen.getByRole('button', { name: /Bilan annuel/i }));

    expect(onOpenWhatIf).toHaveBeenCalledTimes(1);
    expect(onOpenWrapped).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/budgetSavingsSubNav.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetSubViewSwitcher } from '../features/budget/BudgetSubViewSwitcher';
import { SavingsTab } from '../features/tabs/SavingsTab';
import { EMPTY_SUMMARY } from '../hooks/useBudgetQueries';

vi.mock('../features/budget/patrimoine/BudgetPatrimoineView', () => ({
  BudgetPatrimoineView: ({ budgetId }: { budgetId: string }) => (
    <div data-testid="mock-patrimoine-view">Patrimoine:{budgetId}</div>
  )
}));

describe('Étape 169 — Simplification sous-navigation Budget & Patrimoine dans Épargne', () => {
  it('n’allume pas le point violet du bouton Outils uniquement pour un layout personnalisé', () => {
    const onChangeSubView = vi.fn();
    const onOpenTools = vi.fn();

    const { rerender } = render(
      <BudgetSubViewSwitcher
        visibleSubViews={['aujourdhui', 'synthese', 'calendrier']}
        activeSubView="aujourdhui"
        onChangeSubView={onChangeSubView}
        hasRecommendedRitual={false}
        onOpenTools={onOpenTools}
      />
    );

    expect(screen.queryByTestId('budget-tools-indicator')).toBeNull();
    expect(screen.queryByText('Patrimoine')).toBeNull();

    rerender(
      <BudgetSubViewSwitcher
        visibleSubViews={['aujourdhui', 'synthese', 'calendrier']}
        activeSubView="aujourdhui"
        onChangeSubView={onChangeSubView}
        hasRecommendedRitual={true}
        onOpenTools={onOpenTools}
      />
    );

    expect(screen.getByTestId('budget-tools-indicator')).toBeInTheDocument();
  });

  it('permet de basculer entre Objectifs et Patrimoine dans SavingsTab', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });
    render(
      <QueryClientProvider client={queryClient}>
        <SavingsTab
          activeBudgetId="budget-1"
          activePeriodId="period-1"
          goals={[]}
          savingsEnvelopes={[]}
          summary={EMPTY_SUMMARY}
          members={[]}
          currentUserId="user-1"
          isSharedBudget={false}
          onAddGoal={vi.fn()}
          onEditGoal={vi.fn()}
          onDeleteGoal={vi.fn()}
          onAddContribution={vi.fn()}
          onEditContribution={vi.fn()}
          onDeleteContribution={vi.fn()}
          onAddWithdrawal={vi.fn()}
          onEditWithdrawal={vi.fn()}
          onDeleteWithdrawal={vi.fn()}
        />
      </QueryClientProvider>
    );

    const patrimoineTab = screen.getByRole('tab', { name: 'Patrimoine' });
    fireEvent.click(patrimoineTab);

    expect(await screen.findByTestId('mock-patrimoine-view')).toHaveTextContent(
      'Patrimoine:budget-1'
    );
  });
});

```

---

## `frontend/src/__tests__/budgetSettingsSheet.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BudgetSettingsSheet } from '../features/budget/BudgetSettingsSheet';
import type { BudgetSpace } from '../types/budget.types';

const sharedBudget: BudgetSpace = {
  id: 'budget-shared-1',
  name: 'Budget Couple',
  type: 'shared',
  ownerId: 'user-1',
  budgetStartDay: 25,
  contributionMode: 'income_prorata',
  inviteCode: 'INVITE123',
  members: [
    { userId: 'user-1', role: 'owner', color: '#7C3AED', declaredMonthlyIncome: 2500, joinedAt: '2026-01-01T00:00:00.000Z' },
    { userId: 'user-2', role: 'editor', color: '#3B82F6', declaredMonthlyIncome: 2000, joinedAt: '2026-01-02T00:00:00.000Z' }
  ]
};

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('BudgetSettingsSheet — Refonte UI/UX (Étape 131)', () => {
  it('affiche le bandeau identité, les chips de cycle, désactive Enregistrer tant que non modifié et isole la Zone de danger', async () => {
    const user = userEvent.setup();
    const onOpenCalculator = vi.fn();

    renderWithQuery(
      <BudgetSettingsSheet
        isOpen={true}
        onClose={vi.fn()}
        budget={sharedBudget}
        canDelete={true}
        currentUserId="user-1"
        onBudgetCreated={vi.fn()}
        onBudgetDeleted={vi.fn()}
        onOpenCalculator={onOpenCalculator}
        budgetViewMode="advanced"
      />
    );

    // Bandeau identité
    expect(screen.getByText('Budget Couple')).toBeInTheDocument();
    expect(screen.getByText('Partagé · 2 membres')).toBeInTheDocument();
    expect(screen.getByText('Cycle du 25 au 24')).toBeInTheDocument();

    // Compteur sur l'onglet Membres
    expect(screen.getByRole('tab', { name: 'Membres (2)' })).toBeInTheDocument();

    // Aperçu du cycle & bouton Enregistrer désactivé tant que non modifié
    expect(screen.getByText('Votre mois budgétaire ira du 25 au 24.')).toBeInTheDocument();
    const saveButton = screen.getByRole('button', { name: 'Enregistrer les modifications' });
    expect(saveButton).toBeDisabled();

    // Cliquer sur le chip rapide "1er" met à jour l'aperçu et active Enregistrer
    await user.click(screen.getByRole('button', { name: '1er' }));
    expect(
      screen.getByText('Votre mois budgétaire suit le mois calendaire (du 1er au dernier jour).')
    ).toBeInTheDocument();
    expect(saveButton).toBeEnabled();

    // Zone de danger isolée et absence de "Créer un nouvel espace budget"
    expect(screen.getByText('Zone de danger')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Créer un nouvel espace budget' })
    ).not.toBeInTheDocument();

    // Le Calculateur 50/50 & Prorata n'est plus dans Général mais dans Membres
    expect(screen.queryByText('Calculateur 50/50 & Prorata')).not.toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Membres (2)' }));
    const calcButton = screen.getByRole('button', { name: /Calculateur 50\/50 & Prorata/i });
    expect(calcButton).toBeInTheDocument();
    await user.click(calcButton);
    expect(onOpenCalculator).toHaveBeenCalledWith(sharedBudget);
  });

  it('regroupe les actions de l’onglet Données en 2 sections (Rapports & Exports / Sauvegarde & Restauration)', async () => {
    const user = userEvent.setup();

    renderWithQuery(
      <BudgetSettingsSheet
        isOpen={true}
        onClose={vi.fn()}
        budget={sharedBudget}
        canDelete={false}
        currentUserId="user-1"
        onBudgetCreated={vi.fn()}
        onBudgetDeleted={vi.fn()}
        budgetViewMode="advanced"
      />
    );

    await user.click(screen.getByRole('tab', { name: 'Données' }));
    expect(screen.getByText('Rapports & Exports')).toBeInTheDocument();
    expect(screen.getByText('Sauvegarde & Restauration')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/budgetTemplates.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BudgetTemplatesSheet } from '../features/budget/templates/BudgetTemplatesSheet';
import { apiClient } from '../services/api';

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('BudgetTemplatesSheet (Étape 52)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche l’état vide puis permet de capturer le mois actif en scénario', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: { status: 'ok', templates: [] }
    });
    const postSpy = vi.spyOn(apiClient, 'post').mockResolvedValueOnce({
      data: {
        status: 'ok',
        template: {
          id: 'tpl-1',
          budgetId: 'budget-1',
          name: 'Mois Normal',
          icon: '🌿',
          color: '#7C3AED',
          items: [],
          totalVariableAmount: 400,
          totalSavingsAmount: 200,
          totalAllocatedAmount: 600,
          createdBy: 'u1',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z'
        }
      }
    });

    renderWithQueryClient(
      <BudgetTemplatesSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        activePeriodId="period-1"
        activePeriodLabel="Mai 2026"
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/Aucun scénario enregistré/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Enregistrer ce mois comme scénario/i }));
    fireEvent.change(screen.getByLabelText(/Nom du scénario/i), {
      target: { value: 'Mois Normal' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/budgets/budget-1/templates',
        expect.objectContaining({ name: 'Mois Normal', sourcePeriodId: 'period-1' })
      );
    });
  });

  it('affiche l’aperçu Avant/Après (mise à 0 € + alerte dépassement) et applique le scénario', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: {
        status: 'ok',
        templates: [
          {
            id: 'tpl-2',
            budgetId: 'budget-1',
            name: 'Mois Serré',
            icon: '❄️',
            color: '#3B82F6',
            items: [
              {
                pillar: 'variable_envelope',
                name: 'Courses',
                icon: '🛒',
                color: '#22C55E',
                allocatedAmount: 250
              }
            ],
            totalVariableAmount: 250,
            totalSavingsAmount: 0,
            totalAllocatedAmount: 250,
            createdBy: 'u1',
            createdAt: '2026-01-01T00:00:00.000Z',
            updatedAt: '2026-01-01T00:00:00.000Z'
          }
        ]
      }
    });

    const postSpy = vi
      .spyOn(apiClient, 'post')
      .mockResolvedValueOnce({
        data: {
          status: 'ok',
          dryRun: true,
          template: {
            id: 'tpl-2',
            name: 'Mois Serré'
          },
          changes: [
            {
              pillar: 'variable_envelope',
              name: 'Courses',
              icon: '🛒',
              color: '#22C55E',
              status: 'updated',
              previousAmount: 400,
              newAmount: 250,
              deltaAmount: -150,
              spentOrPaidAmount: 300,
              exceedsSpent: true,
              resetToZero: false
            },
            {
              pillar: 'variable_envelope',
              name: 'Sorties',
              icon: '🍽️',
              color: '#F59E0B',
              status: 'reset_to_zero',
              previousAmount: 150,
              newAmount: 0,
              deltaAmount: -150,
              spentOrPaidAmount: 0,
              exceedsSpent: false,
              resetToZero: true
            }
          ],
          summaryBefore: {
            plannedIncome: 2000,
            plannedFixedCharges: 800,
            plannedEnvelopes: 550,
            plannedSavings: 200,
            spentVariables: 300,
            remainingToAllocate: 450,
            remainingToLive: 700
          },
          summaryAfter: {
            plannedIncome: 2000,
            plannedFixedCharges: 800,
            plannedEnvelopes: 250,
            plannedSavings: 200,
            spentVariables: 300,
            remainingToAllocate: 750,
            remainingToLive: 700
          },
          warnings: ['« Courses » a déjà 300.00 € dépensés (nouveau plafond : 250.00 €).']
        }
      })
      .mockResolvedValueOnce({
        data: {
          status: 'ok',
          dryRun: false,
          changes: [],
          warnings: []
        }
      });

    renderWithQueryClient(
      <BudgetTemplatesSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetId="budget-1"
        activePeriodId="period-1"
        activePeriodLabel="Mai 2026"
      />
    );

    await waitFor(() => {
      expect(screen.getByText('Mois Serré')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Appliquer sur Mai 2026/i }));

    await waitFor(() => {
      expect(screen.getByText(/Mise à 0 € · conservée/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Points d’attention/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Appliquer ce scénario/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith('/periods/period-1/apply-template', {
        templateId: 'tpl-2',
        dryRun: false
      });
    });
  });
});

```

---

## `frontend/src/__tests__/budgetToolsSheet.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ViewModePillBar } from '../features/analytics/ViewModePillBar';
import { BudgetToolsSheet } from '../features/budget/BudgetToolsSheet';

describe('BudgetToolsSheet & ViewModePillBar (Étape 119)', () => {
  it('renders all tool sections and triggers each callback while closing the sheet', () => {
    const onClose = vi.fn();
    const onOpenWhatIf = vi.fn();
    const onOpenMonthComparator = vi.fn();
    const onOpenWeeklyDigest = vi.fn();
    const onOpenWrapped = vi.fn();
    const onOpenMonthClosing = vi.fn();
    const onOpenCsvImport = vi.fn();
    const onExportCsv = vi.fn();
    const onExportPdf = vi.fn();
    const onExportAnnualPdf = vi.fn();
    const onExportJson = vi.fn();

    render(
      <BudgetToolsSheet
        isOpen
        onClose={onClose}
        hasWeeklyDigest
        onOpenWhatIf={onOpenWhatIf}
        onOpenMonthComparator={onOpenMonthComparator}
        onOpenWeeklyDigest={onOpenWeeklyDigest}
        onOpenWrapped={onOpenWrapped}
        onOpenMonthClosing={onOpenMonthClosing}
        onOpenCsvImport={onOpenCsvImport}
        onExportCsv={onExportCsv}
        onExportPdf={onExportPdf}
        onExportAnnualPdf={onExportAnnualPdf}
        onExportJson={onExportJson}
      />
    );

    expect(screen.getByText('Outils & Bilans')).toBeInTheDocument();
    expect(screen.getByText('Simuler & Comparer')).toBeInTheDocument();
    expect(screen.getByText('Bilans & Clôture')).toBeInTheDocument();
    expect(screen.getByText('Exporter & Rapports')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Simulateur « Et si… ? »'));
    expect(onOpenWhatIf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Comparateur de mois'));
    expect(onOpenMonthComparator).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan hebdomadaire'));
    expect(onOpenWeeklyDigest).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan annuel (Wrapped)'));
    expect(onOpenWrapped).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Clôture du mois'));
    expect(onOpenMonthClosing).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan PDF du mois'));
    expect(onExportPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Bilan PDF annuel'));
    expect(onExportAnnualPdf).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Export CSV (Excel)'));
    expect(onExportCsv).toHaveBeenCalledTimes(1);

    expect(onClose).toHaveBeenCalledTimes(8);
  });

  it('shows closed period description when isPeriodClosed is true', () => {
    render(
      <BudgetToolsSheet
        isOpen
        onClose={vi.fn()}
        isPeriodClosed
        onOpenMonthClosing={vi.fn()}
      />
    );

    expect(
      screen.getByText('Période clôturée — consultez ou rouvrez le bilan')
    ).toBeInTheDocument();
  });

  it('renders Outils & Bilans button in ViewModePillBar and calls onOpenTools', () => {
    const onOpenTools = vi.fn();
    render(
      <ViewModePillBar
        budgetViewMode="essential"
        onSwitchMode={vi.fn()}
        onOpenTools={onOpenTools}
      />
    );

    const toolsBtn = screen.getByRole('button', { name: 'Outils & Bilans' });
    fireEvent.click(toolsBtn);
    expect(onOpenTools).toHaveBeenCalledTimes(1);
  });

  it('renders Display section in BudgetToolsSheet (Essentiel/Détaillé + Personnaliser) — Étape 128', () => {
    const onClose = vi.fn();
    const onSwitchViewMode = vi.fn();
    const onOpenCustomize = vi.fn();

    render(
      <BudgetToolsSheet
        isOpen
        onClose={onClose}
        budgetViewMode="essential"
        isCustomLayout
        onSwitchViewMode={onSwitchViewMode}
        onOpenCustomize={onOpenCustomize}
      />
    );

    expect(screen.getByText('Affichage')).toBeInTheDocument();
    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });
    expect(essentialBtn).toHaveAttribute('aria-pressed', 'true');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(detailedBtn);
    expect(onSwitchViewMode).toHaveBeenCalledWith('advanced');

    fireEvent.click(screen.getByText('Personnaliser le dashboard'));
    expect(onOpenCustomize).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('affiche les badges contextuels (Nouveau, Annuel, Recommandé) selon la période — Étape 164', () => {
    render(
      <BudgetToolsSheet
        isOpen
        onClose={vi.fn()}
        hasWeeklyDigest
        daysRemaining={3}
        isWrappedSeason
        onOpenWeeklyDigest={vi.fn()}
        onOpenWrapped={vi.fn()}
        onOpenMonthClosing={vi.fn()}
      />
    );

    expect(screen.getByText('Nouveau')).toBeInTheDocument();
    expect(screen.getByText('Annuel')).toBeInTheDocument();
    expect(screen.getByText('Recommandé')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/cashFlowForecast.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CashFlowProjectionChart } from '../features/budget/CashFlowProjectionChart';
import * as calendarService from '../services/calendar.service';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="recharts-container">{children}</div>
  ),
  LineChart: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  ReferenceLine: () => null,
}));

const sampleCycleCurve: calendarService.CashFlowPoint[] = [
  {
    dateKey: '2026-01-01',
    isToday: true,
    isFuture: false,
    realizedBalance: 500,
    projectedBalance: 500,
    projectedBalanceWithVariablePace: 500,
  },
  {
    dateKey: '2026-01-31',
    isToday: false,
    isFuture: true,
    realizedBalance: null,
    projectedBalance: 800,
    projectedBalanceWithVariablePace: 600,
  },
];

const mockForecast3m: calendarService.CashFlowForecastData = {
  budgetId: 'budget-1',
  months: 3,
  startDateKey: '2026-01-01',
  endDateKey: '2026-04-01',
  startingBalance: 1000,
  balanceSource: 'checking_account',
  selectedAccountId: null,
  checkingAccounts: [{ id: 'acc-1', name: 'Compte Courant', icon: '💳', currentBalance: 1000 }],
  monthlyVariableBudget: 400,
  estimatedNonRecurringIncome: 2400,
  autoEstimatedNonRecurringIncome: 2400,
  incomeEstimationSource: 'average_3m',
  incomeEstimationMonthsCount: 3,
  minBalance: 200,
  minBalanceDate: '2026-02-10',
  minBalanceWithVariables: -145,
  minBalanceWithVariablesDate: '2026-03-18',
  endBalance: 1800,
  endBalanceWithVariables: 600,
  overdraftDaysCount: 0,
  overdraftDaysCountWithVariables: 5,
  points: [
    {
      dateKey: '2026-01-01',
      projectedBalance: 1000,
      projectedBalanceWithVariables: 1000,
      eventsSummary: [],
    },
    {
      dateKey: '2026-03-18',
      projectedBalance: 200,
      projectedBalanceWithVariables: -145,
      eventsSummary: [
        {
          label: 'Assurance auto',
          emoji: '🚗',
          amount: -600,
          pillar: 'fixed_charge',
          recurrenceFrequency: 'yearly',
        },
      ],
    },
  ],
  majorEvents: [
    {
      dateKey: '2026-03-18',
      label: 'Assurance auto',
      emoji: '🚗',
      amount: -600,
      pillar: 'fixed_charge',
      recurrenceFrequency: 'yearly',
      kind: 'periodic',
    },
  ],
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('CashFlowProjectionChart (Multi-mois 3 / 6 / 12 mois)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('bascule sur 3 mois, affiche l’alerte découvert, les échéances majeures et gère le toggle variables', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue(mockForecast3m);

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    expect(screen.getByText('Trésorerie projetée sur le cycle')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 3, undefined, undefined);
      expect(screen.getByRole('alert')).toHaveTextContent('Risque de découvert détecté');
    });

    // Par défaut includeVariablesMultiMonth = true -> minBalanceWithVariables = -145 (< 0)
    expect(screen.getByRole('alert')).toHaveTextContent('18/03/2026');
    expect(screen.getByText('Échéances majeures à venir')).toBeInTheDocument();
    expect(screen.getByText('Assurance auto')).toBeInTheDocument();

    // Désactiver les enveloppes variables -> minBalance = 200 (plus d'alerte découvert)
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('permet de basculer sur 6 mois et 12 mois', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue({ ...mockForecast3m, months: 12 });

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: '12 mois' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 12, undefined, undefined);
      expect(screen.getByText('Projection de solde sur 12 mois')).toBeInTheDocument();
    });
  });

  it('permet de modifier puis réinitialiser le revenu mensuel estimé', async () => {
    const spy = vi
      .spyOn(calendarService, 'fetchCashFlowForecast')
      .mockResolvedValue(mockForecast3m);

    renderWithQuery(
      <CashFlowProjectionChart
        budgetId="budget-1"
        curve={sampleCycleCurve}
        dailyVariablePace={15}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(screen.getByText(/moy\. 3 mois/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Modifier' }));
    const input = screen.getByLabelText('Revenu mensuel estimé');
    fireEvent.change(input, { target: { value: '2000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Appliquer' }));

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('budget-1', 3, undefined, 2000);
    });
  });
});

```

---

## `frontend/src/__tests__/checkingBalance.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CheckingAccountCard } from '../features/budget/CheckingAccountCard';
import { apiClient } from '../services/api';

describe('CheckingAccountCard (Étape 59)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('affiche un message de confirmation obligatoire avant d’appeler PUT /checking-balance', async () => {
    const putSpy = vi.spyOn(apiClient, 'put').mockResolvedValueOnce({
      data: {
        status: 'ok',
        checkingAccount: {
          id: 'acc-1',
          name: 'Compte courant',
          currentBalance: 1450.5,
          isCheckingAccount: true,
          updatedAt: '2026-11-26T15:00:00.000Z'
        }
      }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <CheckingAccountCard budgetId="b1" currentBalance={1200} />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Mettre à jour/i }));
    fireEvent.change(screen.getByLabelText(/Nouveau solde de votre compte courant/i), {
      target: { value: '1450,50' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    // Étape de confirmation obligatoire : aucun appel API encore !
    expect(screen.getByText(/Confirmez-vous la mise à jour du solde/i)).toBeInTheDocument();
    expect(putSpy).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /Confirmer la mise à jour/i }));

    await waitFor(() => {
      expect(putSpy).toHaveBeenCalledWith('/budgets/b1/checking-balance', {
        balance: 1450.5
      });
    });
  });
});

```

---

## `frontend/src/__tests__/commandPalette.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import {
  filterQuickActions,
  type QuickPaletteAction
} from '../features/budget/search/quickActions';
import * as searchService from '../services/search.service';

describe('Étape 158 — Palette de Recherche & Actions Rapides Unifiée', () => {
  const createSampleActions = (): QuickPaletteAction[] => [
    {
      id: 'add-expense',
      title: 'Ajouter une dépense',
      description: 'Saisie rapide au pouce',
      keywords: ['depense', 'expense', 'achat'],
      category: 'action',
      icon: 'plus',
      isAvailable: true,
      onRun: vi.fn()
    },
    {
      id: 'export-pdf',
      title: 'Exporter le bilan PDF',
      description: 'Télécharger le rapport de la période',
      keywords: ['pdf', 'export', 'bilan'],
      category: 'export',
      icon: 'file-text',
      isAvailable: true,
      onRun: vi.fn()
    },
    {
      id: 'calculator',
      title: 'Calculateur 50/50 & Prorata',
      description: 'Répartir les apports',
      keywords: ['50/50', 'prorata', 'couple'],
      category: 'tool',
      icon: 'users',
      isAvailable: false,
      onRun: vi.fn()
    },
    {
      id: 'month-closing',
      title: 'Clôturer le mois',
      description: 'Bilan de fin de période',
      keywords: ['cloture', 'close', 'rollover'],
      category: 'tool',
      icon: 'lock',
      isAvailable: true,
      onRun: vi.fn()
    }
  ];

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('filtre les actions de façon insensible aux accents/casse et masque les actions indisponibles', () => {
    const actions = createSampleActions();

    // Sans requête : retourne uniquement les actions disponibles
    const idle = filterQuickActions(actions, '', 4);
    expect(idle.map((a) => a.id)).toEqual(['add-expense', 'export-pdf', 'month-closing']);

    // Requête sans accent sur un titre accentué
    const closing = filterQuickActions(actions, 'CLOTURER');
    expect(closing.map((a) => a.id)).toEqual(['month-closing']);

    // Requête par mot-clé anglais
    const pdf = filterQuickActions(actions, 'pdf');
    expect(pdf.map((a) => a.id)).toEqual(['export-pdf']);

    // Action indisponible (budget perso) jamais retournée
    const calc = filterQuickActions(actions, 'prorata');
    expect(calc).toHaveLength(0);
  });

  it('affiche les raccourcis à l’état vide et exécute une action en fermant la modale', () => {
    const actions = createSampleActions();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={actions}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    expect(screen.getByText('Actions rapides')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Exporter le bilan PDF/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(actions[1].onRun).toHaveBeenCalledTimes(1);
  });

  it('affiche les actions correspondantes lors de la saisie et supporte la navigation clavier (ArrowDown + Enter)', async () => {
    vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      items: [],
      totalCount: 0,
      summary: { count: 0, totalAmount: 0, expensesTotal: 0, incomesTotal: 0 }
    });

    const actions = createSampleActions();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={actions}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'pdf' } });

    await waitFor(() => {
      expect(screen.getByText('Actions & Outils')).toBeInTheDocument();
      expect(screen.getByText('Exporter le bilan PDF')).toBeInTheDocument();
    });

    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(actions[1].onRun).toHaveBeenCalledTimes(1);
  });

  it('ferme la palette avec la touche Escape', () => {
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="b-1"
        quickActions={createSampleActions()}
        onClose={onClose}
        onSelectResult={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/coverOverspend.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CoverOverspendSheet } from '../features/budget/CoverOverspendSheet';
import type { EnvelopeItem } from '../types/budget.types';
import { computeRebalancePlan } from '../utils/rebalanceSuggestions';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 300,
    spentOrPaidAmount: 340,
    isRecurring: false,
    isPaid: false,
    order: 0,
    ...overrides
  } as EnvelopeItem;
}

describe('Rééquilibrage d’enveloppe en 1 tap — Étape 79', () => {
  it('priorise l’enveloppe tampon (Imprévus) si elle couvre le déficit', () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 340 });
    const resto = makeEnvelope({ id: 'resto', name: 'Restaurants', allocatedAmount: 200, spentOrPaidAmount: 50 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', icon: '🛡️', allocatedAmount: 100, spentOrPaidAmount: 20 });

    const plan = computeRebalancePlan(target, [target, resto, imprevus]);

    expect(plan.deficit).toBe(40);
    expect(plan.canFullyCover).toBe(true);
    expect(plan.recommendedSteps).toHaveLength(1);
    expect(plan.recommendedSteps[0].envelope.id).toBe('imprevus');
    expect(plan.recommendedSteps[0].amount).toBe(40);
    expect(plan.recommendedSteps[0].remainingAfter).toBe(40);
  });

  it('propose un plan multi-enveloppes si aucune source unique ne suffit', () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 380 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', allocatedAmount: 50, spentOrPaidAmount: 0 });
    const loisirs = makeEnvelope({ id: 'loisirs', name: 'Loisirs', allocatedAmount: 60, spentOrPaidAmount: 10 });

    const plan = computeRebalancePlan(target, [target, imprevus, loisirs]);

    expect(plan.deficit).toBe(80);
    expect(plan.canFullyCover).toBe(true);
    expect(plan.recommendedSteps).toHaveLength(2);
    expect(plan.recommendedSteps[0]).toMatchObject({ amount: 50 });
    expect(plan.recommendedSteps[1]).toMatchObject({ amount: 30 });
  });

  it('permet de combler le dépassement en 1 tap depuis CoverOverspendSheet', async () => {
    const target = makeEnvelope({ id: 'courses', name: 'Courses', allocatedAmount: 300, spentOrPaidAmount: 325 });
    const imprevus = makeEnvelope({ id: 'imprevus', name: 'Imprévus', icon: '🛡️', allocatedAmount: 100, spentOrPaidAmount: 10 });
    const onConfirm = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <CoverOverspendSheet
        isOpen
        onClose={onClose}
        targetEnvelope={target}
        allEnvelopes={[target, imprevus]}
        onConfirmTransfer={onConfirm}
      />
    );

    expect(screen.getByText('Combler le dépassement')).toBeInTheDocument();
    const submitBtn = screen.getByRole('button', { name: /Combler \(\+25/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(onConfirm).toHaveBeenCalledWith([{ sourceEnvelopeId: 'imprevus', amount: 25 }]);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});

```

---

## `frontend/src/__tests__/csvImport.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CsvImportSheet } from '../features/transactions/CsvImportSheet';
import * as transactionService from '../services/transaction.service';
import type { EnvelopeItem as Envelope, TransactionItem as Transaction } from '../types/budget.types';
import { parseBankStatement } from '../utils/csvParser';

const ENVELOPES = [
  {
    id: 'env-1',
    budgetPeriodId: 'period-1',
    name: 'Courses',
    allocatedAmount: 400,
    icon: '🛒',
    color: '#22C55E'
  },
  {
    id: 'env-2',
    budgetPeriodId: 'period-1',
    name: 'Transport',
    allocatedAmount: 150,
    icon: '🚆',
    color: '#3B82F6'
  }
] as unknown as Envelope[];

const PAST_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    envelopeId: 'env-1',
    amount: 42.5,
    label: 'Carrefour Market',
    date: '2026-11-02T00:00:00.000Z',
    type: 'expense',
    authorId: 'user-1',
    paidByUserId: 'user-1',
    createdAt: '2026-11-02T00:00:00.000Z'
  }
];

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.classList.remove('dark');
});

describe('Étape 30 — Parseur CSV/OFX, Boîte de tri & Réconciliation (Frontend)', () => {
  it('parse un relevé CSV français avec point-virgule, virgule décimale et suggère les enveloppes', () => {
    const csv = [
      'Date;Libellé;Débit;Crédit',
      '10/11/2026;Carrefour Market;-38,90;',
      '11/11/2026;SNCF Transport;25,00;',
      '12/11/2026;Virement Salaire;;2000,00'
    ].join('\n');

    const ops = parseBankStatement(csv, ENVELOPES, PAST_TRANSACTIONS);
    expect(ops).toHaveLength(2);
    expect(ops[0]).toMatchObject({
      date: '2026-11-10',
      label: 'Carrefour Market',
      amount: 38.9,
      suggestedEnvelopeId: 'env-1'
    });
    expect(ops[1]).toMatchObject({
      date: '2026-11-11',
      label: 'SNCF Transport',
      amount: 25,
      suggestedEnvelopeId: 'env-2'
    });
  });

  it('parse un relevé OFX basique', () => {
    const ofx = `
      <OFX>
        <STMTTRN>
          <DTPOSTED>20261114
          <TRNAMT>-19.90
          <NAME>Boulangerie Paul
        </STMTTRN>
      </OFX>
    `;
    const ops = parseBankStatement(ofx, ENVELOPES, []);
    expect(ops).toHaveLength(1);
    expect(ops[0]).toMatchObject({
      date: '2026-11-14',
      label: 'Boulangerie Paul',
      amount: 19.9
    });
  });

  it('affiche la boîte de tri dans CsvImportSheet, exclut en 1 tap et importe le lot (mode clair)', async () => {
    const importSpy = vi.spyOn(transactionService, 'importTransactions').mockResolvedValue({
      status: 'ok',
      importedCount: 1,
      skippedDuplicatesCount: 0,
      transactions: [],
      envelopes: ENVELOPES,
      period: {} as never
    });

    const onImported = vi.fn();
    const onClose = vi.fn();

    render(
      <CsvImportSheet
        isOpen={true}
        onClose={onClose}
        periodId="period-1"
        envelopes={ENVELOPES}
        existingTransactions={PAST_TRANSACTIONS}
        onImported={onImported}
      />
    );

    const fileContent = [
      'Date;Libellé;Débit',
      '10/11/2026;Boulangerie;12,50',
      '11/11/2026;Pharmacie;25,00'
    ].join('\n');

    const file = new File([fileContent], 'releve.csv', { type: 'text/csv' });
    Object.defineProperty(file, 'text', {
      value: () => Promise.resolve(fileContent)
    });

    const input = screen.getByLabelText('Fichier CSV ou OFX');
    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText('Boulangerie')).toBeInTheDocument();
      expect(screen.getByText('Pharmacie')).toBeInTheDocument();
    });

    // Exclure Boulangerie en 1 tap
    fireEvent.click(screen.getByRole('button', { name: 'Exclure Boulangerie' }));

    const submitBtn = screen.getByRole('button', { name: 'Importer 1 opération' });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(importSpy).toHaveBeenCalledWith('period-1', [
        {
          envelopeId: 'env-1',
          amount: 25,
          label: 'Pharmacie',
          date: '2026-11-11'
        }
      ]);
      expect(onImported).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

});

```

---

## `frontend/src/__tests__/dashboardLayout.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import {
  ALL_DASHBOARD_WIDGET_IDS,
  isDashboardWidgetVisible,
  resolveDashboardLayout
} from '../features/analytics/dashboardWidgets';

describe('Étape 90 — Dashboard modulable (dashboardWidgets & BudgetDashboardConfigSheet)', () => {
  it('résout les presets par défaut selon budgetViewMode et intègre les nouveaux widgets', () => {
    const essential = resolveDashboardLayout(undefined, 'essential');
    expect(essential.isCustom).toBe(false);
    expect(essential.visibleOrder).toContain('cash_flow');
    expect(essential.visibleOrder).toContain('daily_budget');
    expect(essential.visibleOrder).toContain('zero_based_banner');
    expect(essential.visibleOrder).not.toContain('allocation_donut');
    expect(essential.visibleOrder).not.toContain('serenity_score');
    expect(essential.visibleOrder).not.toContain('trends');

    const advanced = resolveDashboardLayout(undefined, 'advanced');
    expect(advanced.isCustom).toBe(false);
    expect(advanced.visibleOrder).toContain('allocation_donut');
    expect(advanced.visibleOrder).toContain('serenity_score');
    expect(advanced.visibleOrder).toContain('envelope_recalibration');
    expect(advanced.visibleOrder).toContain('trends');
    expect(advanced.visibleOrder).not.toContain('habit_milestones');
    expect(advanced.visibleOrder).not.toContain('weekly_digest');

    const custom = resolveDashboardLayout(
      {
        order: ['daily_budget', 'cash_flow', 'daily_budget'],
        hidden: ['trends'],
        hiddenSubViews: ['patrimoine']
      },
      'essential'
    );
    expect(custom.isCustom).toBe(true);
    expect(custom.order[0]).toBe('daily_budget');
    expect(custom.order[1]).toBe('cash_flow');
    expect(custom.order.length).toBe(ALL_DASHBOARD_WIDGET_IDS.length);
    expect(isDashboardWidgetVisible('trends', { hidden: ['trends'] }, 'advanced')).toBe(false);
    expect(isDashboardWidgetVisible('cash_flow', { hidden: ['trends'] }, 'advanced')).toBe(true);
  });

  it('permet de masquer une carte, réordonner, masquer Calendrier et enregistrer', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={onClose}
        budgetViewMode="advanced"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    // Masquer le sous-onglet Calendrier
    fireEvent.click(screen.getByRole('switch', { name: 'Calendrier' }));

    // Monter "Budget quotidien" en 1re position (onglet Essentiel actif par défaut)
    fireEvent.click(screen.getByRole('button', { name: 'Monter Budget quotidien' }));

    // Basculer sur l'onglet Tendances pour masquer "Tendances multi-mois"
    fireEvent.click(screen.getByRole('tab', { name: /Tendances/i }));
    fireEvent.click(screen.getByRole('switch', { name: /Masquer Tendances multi-mois/i }));

    // Enregistrer
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer la disposition/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    const saved = onSave.mock.calls[0]?.[0];
    expect(saved.order[0]).toBe('daily_budget');
    expect(saved.hidden).toContain('trends');
    expect(saved.hiddenSubViews).toEqual(['calendrier']);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('permet de réinitialiser la disposition par défaut', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={onClose}
        budgetViewMode="essential"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Réinitialiser par défaut/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledWith(null));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/displayMode.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { BudgetSettingsSheet } from '../features/budget/BudgetSettingsSheet';
import { CreationFormModal } from '../features/budget/CreationFormModal';
import { useAuthStore } from '../store/useAuthStore';
import type { BudgetSpace, PeriodAnalytics, UserProfile } from '../types/budget.types';

vi.mock('../services/auth.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/auth.service')>();
  return {
    ...actual,
    updateMe: vi.fn()
  };
});

const mockUser: UserProfile = {
  id: 'u1',
  email: 'test@eparnio.fr',
  displayName: 'Alex',
  avatarEmoji: '🧑',
  hasCompletedOnboarding: true,
  preferences: {
    currency: 'EUR',
    budgetStartDay: 1,
    theme: 'light',
    defaultTab: 'depenses',
    budgetViewMode: 'essential'
  }
};

const mockAnalytics: PeriodAnalytics = {
  periodId: 'p1',
  budgetId: 'b1',
  budgetType: 'personal',
  cashFlow: {
    plannedIncome: 2500,
    plannedFixedCharges: 1000,
    plannedEnvelopes: 800,
    spentVariables: 300,
    plannedSavings: 400,
    remainingToLive: 800
  },
  dailyBudget: {
    startDate: '2026-11-01T00:00:00.000Z',
    endDate: '2026-11-30T23:59:59.999Z',
    referenceDate: '2026-11-20T00:00:00.000Z',
    totalDays: 30,
    daysRemaining: 10,
    remainingToLive: 800,
    dailyAmount: 80
  },
  allocation: {
    totalOutflows: 1700,
    plannedIncome: 2500,
    items: [
      { key: 'fixed', label: 'Fixe', color: '#8B5CF6', amount: 1000, percentage: 58.8, incomeSharePercentage: 40 },
      { key: 'variable', label: 'Variable', color: '#3B82F6', amount: 300, percentage: 17.6, incomeSharePercentage: 12 },
      { key: 'savings', label: 'Épargne', color: '#22C55E', amount: 400, percentage: 23.6, incomeSharePercentage: 16 }
    ]
  },
  zeroBased: {
    plannedIncome: 2500,
    totalAllocated: 2200,
    remainingToAllocate: 300,
    isBalanced: false
  },
  memberBreakdown: []
};

const mockBudget: BudgetSpace = {
  id: 'b1',
  name: 'Budget Perso',
  type: 'personal',
  ownerId: 'u1',
  budgetStartDay: 1,
  contributionMode: 'custom',
  members: [
    {
      userId: 'u1',
      role: 'owner',
      color: '#7C3AED',
      declaredMonthlyIncome: 2500,
      joinedAt: '2026-01-01T00:00:00.000Z',
      displayName: 'Alex',
      avatarEmoji: '🧑'
    }
  ]
};

function renderWithQueryClient(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Mode essentiel / Mode détaillé (Étape 63)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ token: 'tok', user: mockUser });
  });

  it('n’affiche plus le réglage Mode essentiel / Mode détaillé dans ProfileSheet (déplacé dans l’onglet Budget)', () => {
    renderWithQueryClient(<ProfileSheet isOpen onClose={vi.fn()} />);

    expect(screen.queryByRole('button', { name: 'Mode essentiel' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Mode détaillé' })).not.toBeInTheDocument();
  });

  it('ne rend aucun toggle Essentiel/Avancé dans MonthlyInsights et masque Pilotage/Tendances/Import CSV/Exports et Clôture (> 5 j) en mode essentiel', () => {
    const { rerender } = render(
      <MonthlyInsights
        analytics={mockAnalytics}
        budgetViewMode="essential"
        onOpenCsvImport={vi.fn()}
        onOpenMonthClosing={vi.fn()}
        onExportCsv={vi.fn()}
        onExportPdf={vi.fn()}
      />
    );

    expect(screen.queryByRole('group', { name: /mode d'affichage du budget/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'Pilotage' })).not.toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'Tendances' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /importer un relevé csv/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /réconcilier mon solde bancaire/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /clôturer le mois/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /exporter en csv/i })).not.toBeInTheDocument();

    rerender(
      <MonthlyInsights
        analytics={{
          ...mockAnalytics,
          dailyBudget: { ...mockAnalytics.dailyBudget, daysRemaining: 3 }
        }}
        budgetViewMode="essential"
        onOpenMonthClosing={vi.fn()}
      />
    );
    expect(screen.getByRole('button', { name: /clôturer le mois/i })).toBeInTheDocument();
  });

  it('affiche Santé, Tendances et Outils (Import CSV) en mode détaillé dans MonthlyInsights', () => {
    render(
      <MonthlyInsights
        analytics={mockAnalytics}
        budgetViewMode="advanced"
        onOpenCsvImport={vi.fn()}
      />
    );

    expect(screen.getByRole('tab', { name: /Santé/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Tendances/i })).toBeInTheDocument();
    const toolsTab = screen.getByRole('tab', { name: /Outils/i });
    expect(toolsTab).toBeInTheDocument();

    fireEvent.click(toolsTab);
    expect(screen.getByRole('button', { name: /importer un relevé csv/i })).toBeInTheDocument();
  });

  it('masque Scénarios, Règles et Apple Pay dans BudgetSettingsSheet en mode essentiel et les affiche en mode détaillé', () => {
    const { rerender } = renderWithQueryClient(
      <BudgetSettingsSheet
        isOpen
        onClose={vi.fn()}
        budget={mockBudget}
        canDelete={false}
        currentUserId="u1"
        onBudgetCreated={vi.fn()}
        onBudgetDeleted={vi.fn()}
        budgetViewMode="essential"
      />
    );

    expect(screen.queryByText(/scénarios de budget/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/règles d’auto-catégorisation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/apple pay/i)).not.toBeInTheDocument();

    rerender(
      <QueryClientProvider client={new QueryClient()}>
        <BudgetSettingsSheet
          isOpen
          onClose={vi.fn()}
          budget={mockBudget}
          canDelete={false}
          currentUserId="u1"
          onBudgetCreated={vi.fn()}
          onBudgetDeleted={vi.fn()}
          budgetViewMode="advanced"
        />
      </QueryClientProvider>
    );

    expect(screen.getAllByText(/scénarios de budget/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/règles d’auto-catégorisation/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/apple pay/i).length).toBeGreaterThanOrEqual(1);
  });

  it('masque l’option Rollover dans CreationFormModal quand showRolloverOption est false', () => {
    const { rerender } = render(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        showRolloverOption={false}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.queryByText(/reporter le solde au mois suivant/i)).not.toBeInTheDocument();

    rerender(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        showRolloverOption
        onSubmit={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /options avancées/i }));
    expect(screen.getByText(/reporter le solde au mois suivant/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/emptyStateIllustrations.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  EmptyStateIllustration,
  type EmptyStateVariant
} from '../components/ui/EmptyStateIllustration';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { IncomeList } from '../features/budget/IncomeList';
import { SavingsGoalsList } from '../features/savings/SavingsGoalsList';
import type { BudgetPeriodSummary } from '../types/budget.types';

const emptySummary: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

describe('Étape 104 — États vides illustrés (EmptyStateIllustration)', () => {
  it('rend les 5 variantes SVG pastel avec aria-hidden="true"', () => {
    const variants: EmptyStateVariant[] = [
      'revenues',
      'fixed_charges',
      'envelopes',
      'savings',
      'trends'
    ];

    for (const variant of variants) {
      const { unmount } = render(<EmptyStateIllustration variant={variant} />);
      const svg = screen.getByTestId(`empty-illustration-${variant}`);
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      unmount();
    }
  });

  it('affiche l’illustration dans les états vides de Revenus, Dépenses fixes, Enveloppes et Épargne', () => {
    const noop = vi.fn();

    const { unmount: unmountIncome } = render(
      <IncomeList
        items={[]}
        summary={emptySummary}
        onAddIncome={noop}
        onEditIncome={noop}
        onTogglePaid={noop}
        onReorder={noop}
        onDeleteIncome={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-revenues')).toBeInTheDocument();
    unmountIncome();

    const { unmount: unmountFixed } = render(
      <FixedChargesList
        items={[]}
        summary={emptySummary}
        onAddFixedCharge={noop}
        onEditFixedCharge={noop}
        onTogglePaid={noop}
        onReorder={noop}
        onDeleteFixedCharge={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-fixed_charges')).toBeInTheDocument();
    unmountFixed();

    const { unmount: unmountEnvelopes } = render(
      <EnvelopesList
        items={[]}
        summary={emptySummary}
        onAddEnvelope={noop}
        onSelectEnvelope={noop}
      />
    );
    expect(screen.getByTestId('empty-illustration-envelopes')).toBeInTheDocument();
    unmountEnvelopes();

    render(
      <QueryClientProvider client={new QueryClient()}>
        <SavingsGoalsList
          goals={[]}
          savingsEnvelopes={[]}
          summary={emptySummary}
          onAddGoal={noop}
          onEditGoal={noop}
          onDeleteGoal={noop}
          onAddContribution={noop}
          onEditContribution={noop}
          onDeleteContribution={noop}
        />
      </QueryClientProvider>
    );
    expect(screen.getByTestId('empty-illustration-savings')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/envelopeFormUx.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('Étape 109 — Refonte UI/UX de la création d’une enveloppe variable', () => {
  it('affiche l’aperçu pastel temps réel, pré-remplit via chip 1-tap, déplie l’apparence et affiche le repère hebdomadaire', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={300}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Aperçu pastel temps réel présent
    const preview = screen.getByTestId('envelope-live-preview');
    expect(preview).toBeInTheDocument();

    // Tap sur le chip 1-tap Courses
    await user.click(screen.getByRole('button', { name: /Courses/i }));
    expect(preview).toHaveTextContent('Courses');

    // Remplissage du montant via Solder -> affiche le repère hebdomadaire ≈ X €/sem
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    const weeklyHint = screen.getByTestId('envelope-weekly-hint');
    expect(weeklyHint).toHaveTextContent(/\/sem/);

    // Pastille icône/couleur déplie le sélecteur d'emoji + couleurs
    const iconBtn = screen.getByRole('button', { name: "Modifier l'icône et la couleur" });
    expect(iconBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(iconBtn);
    expect(iconBtn).toHaveAttribute('aria-expanded', 'true');

    // Validation via le bouton sticky avec montant
    await user.click(screen.getByRole('button', { name: /Ajouter · 300,00\s*€/i }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        allocatedAmount: 300
      })
    );
  });
});

```

---

## `frontend/src/__tests__/envelopePaceBadge.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeDetailPage } from '../features/transactions/EnvelopeDetailPage';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPE: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#7C3AED',
  allocatedAmount: 400,
  spentOrPaidAmount: 142,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: 0
};

function renderPage(paceComparison: Parameters<typeof EnvelopeDetailPage>[0]['paceComparison']) {
  return render(
    <EnvelopeDetailPage
      envelope={ENVELOPE}
      allEnvelopes={[ENVELOPE]}
      transactions={[]}
      paceComparison={paceComparison}
      members={[]}
      currentUserId="user-1"
      isSharedBudget={false}
      onBack={vi.fn()}
      onAddExpense={vi.fn()}
      onEditExpense={vi.fn()}
      onDeleteExpense={vi.fn()}
      onEditEnvelope={vi.fn()}
      onRebalanceEnvelope={vi.fn()}
      onDeleteEnvelope={vi.fn()}
    />
  );
}

describe('EnvelopeDetailPage — repère discret vs mois dernier', () => {
  it('affiche la pilule verte quand on dépense moins que le mois dernier à J+11', () => {
    renderPage({
      status: 'ok',
      hasComparison: true,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 142,
      previousSpent: 160,
      delta: -18
    });

    const badge = screen.getByTestId('envelope-pace-badge');
    expect(badge).toHaveTextContent(/18,00/);
    expect(badge).toHaveTextContent(/vs mois dernier à J\+11/);
    expect(badge.className).toContain('emerald');
  });

  it('affiche la pilule ambre quand on dépense plus vite que le mois dernier', () => {
    renderPage({
      status: 'ok',
      hasComparison: true,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 184.5,
      previousSpent: 160,
      delta: 24.5
    });

    const badge = screen.getByTestId('envelope-pace-badge');
    expect(badge).toHaveTextContent(/\+24,50/);
    expect(badge.className).toContain('amber');
  });

  it('n’affiche aucune pilule si hasComparison est false', () => {
    renderPage({
      status: 'ok',
      hasComparison: false,
      dayOffset: 11,
      isFullPeriod: false,
      currentSpent: 0,
      previousSpent: 0,
      delta: 0
    });

    expect(screen.queryByTestId('envelope-pace-badge')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/envelopeQuickAdd.test.tsx`

```tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PastelEnvelopeCard } from '../components/ui/PastelEnvelopeCard';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPE: EnvelopeItem = {
  id: 'env-courses',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#16A34A',
  allocatedAmount: 400,
  spentOrPaidAmount: 120,
  date: '2026-12-01',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('PastelEnvelopeCard — Saisie directe 1-tap & appui long (Étape 122)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('ouvre le détail au clic normal et la saisie rapide au clic sur le bouton + sans ouvrir le détail', () => {
    const onSelect = vi.fn();
    const onQuickAddExpense = vi.fn();

    render(
      <PastelEnvelopeCard
        envelope={ENVELOPE}
        onSelect={onSelect}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const plusBtn = screen.getByRole('button', { name: 'Ajouter une dépense dans Courses' });
    fireEvent.click(plusBtn);

    expect(onQuickAddExpense).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(ENVELOPE);
    expect(onSelect).not.toHaveBeenCalled();

    const cardBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    fireEvent.click(cardBtn);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(ENVELOPE);
  });

  it('déclenche onQuickAddExpense sur appui long (>= 450ms) sans ouvrir le détail', () => {
    vi.useFakeTimers();
    const onSelect = vi.fn();
    const onQuickAddExpense = vi.fn();

    render(
      <PastelEnvelopeCard
        envelope={ENVELOPE}
        onSelect={onSelect}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const cardBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    fireEvent.touchStart(cardBtn, { touches: [{ clientX: 50, clientY: 50 }] });

    act(() => {
      vi.advanceTimersByTime(460);
    });

    fireEvent.touchEnd(cardBtn);
    fireEvent.click(cardBtn);

    expect(onQuickAddExpense).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(ENVELOPE);
    expect(onSelect).not.toHaveBeenCalled();
  });
});

```

---

## `frontend/src/__tests__/envelopeRecalibration.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeRecalibrationCard } from '../features/analytics/EnvelopeRecalibrationCard';

describe('Étape 88 — EnvelopeRecalibrationCard', () => {
  it('affiche les suggestions de recalibrage et applique un nouveau plafond en 1 tap', async () => {
    const onApply = vi.fn().mockResolvedValue(undefined);

    render(
      <EnvelopeRecalibrationCard
        suggestions={[
          {
            envelopeId: 'env-1',
            name: 'Courses',
            icon: '🛒',
            color: '#16A34A',
            currentAllocated: 300,
            average3mSpent: 412,
            suggestedAllocated: 410,
            deltaAmount: 110,
            deltaPercent: 37,
            direction: 'underestimated',
            historyMonthsCount: 3
          }
        ]}
        onApplySuggestion={onApply}
      />
    );

    expect(screen.getByText('Recalibrage intelligent')).toBeInTheDocument();
    expect(screen.getByText('Courses')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Appliquer' }));

    await waitFor(() => {
      expect(onApply).toHaveBeenCalledWith('env-1', 410);
    });
    expect(screen.getByText('Appliqué')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/envelopeSavingsTransfer.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeSavingsTransferSheet } from '../features/budget/EnvelopeSavingsTransferSheet';
import type { EnvelopeItem, SavingsGoalItem } from '../types/budget.types';

const mockEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    name: 'Courses',
    pillar: 'variable_envelope',
    allocatedAmount: 400,
    spentOrPaidAmount: 300,
    icon: '🛒',
    color: '#3B82F6',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  }
];

const mockGoals: SavingsGoalItem[] = [
  {
    id: 'goal-1',
    budgetId: 'b-1',
    name: 'Fonds d’urgence',
    targetAmount: 2000,
    initialAmount: 500,
    currentAmount: 500,
    icon: '🛡️',
    color: '#10B981',
    withdrawals: [],
    order: 0
  }
];

describe('Étape 162 — EnvelopeSavingsTransferSheet', () => {
  it('pré-remplit le surplus disponible, applique la puce 50 % et soumet le transfert Enveloppe → Épargne', async () => {
    const onSubmit = vi.fn();

    render(
      <EnvelopeSavingsTransferSheet
        isOpen
        onClose={vi.fn()}
        envelopes={mockEnvelopes}
        goals={mockGoals}
        initialDirection="envelope_to_savings"
        initialEnvelopeId="env-1"
        onSubmit={onSubmit}
      />
    );

    const amountInput = screen.getByLabelText(/Montant à transférer/i) as HTMLInputElement;
    expect(amountInput.value).toBe('100');

    fireEvent.click(screen.getByRole('button', { name: '50 %' }));
    expect(amountInput.value).toBe('50');

    expect(screen.getByText(/Base Zéro préservée/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Transférer$/i }));
    expect(onSubmit).toHaveBeenCalledWith({
      direction: 'envelope_to_savings',
      envelopeId: 'env-1',
      goalId: 'goal-1',
      amount: 50
    });
  });

  it('permet de basculer en sens Épargne → Enveloppe et de transférer depuis un objectif', () => {
    const onSubmit = vi.fn();

    render(
      <EnvelopeSavingsTransferSheet
        isOpen
        onClose={vi.fn()}
        envelopes={mockEnvelopes}
        goals={mockGoals}
        initialDirection="envelope_to_savings"
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: /Épargne → Enveloppe/i }));
    const amountInput = screen.getByLabelText(/Montant à transférer/i);
    fireEvent.change(amountInput, { target: { value: '120' } });

    fireEvent.click(screen.getByRole('button', { name: /^Transférer$/i }));
    expect(onSubmit).toHaveBeenCalledWith({
      direction: 'savings_to_envelope',
      envelopeId: 'env-1',
      goalId: 'goal-1',
      amount: 120
    });
  });
});

```

---

## `frontend/src/__tests__/envelopeTrendCard.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeTrendCard } from '../features/transactions/EnvelopeTrendCard';
import type { EnvelopeHistoryResponse } from '../services/envelope.service';

const sampleHistory: EnvelopeHistoryResponse = {
  status: 'ok',
  months: 6,
  monthsWithData: 3,
  averageSpent: 320,
  minSpent: 280,
  maxSpent: 360,
  points: [
    { year: 2026, month: 10, label: 'Oct', allocatedAmount: 350, spentAmount: 280, isCurrent: false },
    { year: 2026, month: 11, label: 'Nov', allocatedAmount: 350, spentAmount: 360, isCurrent: false },
    { year: 2026, month: 12, label: 'Déc', allocatedAmount: 350, spentAmount: 320, isCurrent: true }
  ]
};

describe('EnvelopeTrendCard (Étape 175)', () => {
  it('ne s’affiche pas lorsqu’il y a moins de 2 mois de données', () => {
    const { container } = render(
      <EnvelopeTrendCard
        history={{ ...sampleHistory, monthsWithData: 1, points: [sampleHistory.points[2]] }}
        months={6}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('affiche la moyenne mensuelle, la sparkline et permet de sélectionner un mois', () => {
    render(<EnvelopeTrendCard history={sampleHistory} months={6} accentColor="#7C3AED" />);

    expect(screen.getByTestId('envelope-trend-card')).toBeInTheDocument();
    expect(screen.getByText(/Tendance \(6 mois\)/i)).toBeInTheDocument();
    expect(screen.getByTestId('envelope-trend-selected')).toHaveTextContent('Déc 2026 (en cours)');

    fireEvent.click(screen.getByRole('button', { name: 'Oct' }));
    expect(screen.getByTestId('envelope-trend-selected')).toHaveTextContent('Oct 2026');
  });

  it('déclenche onChangeMonths lors du passage de 6M à 12M', () => {
    const onChangeMonths = vi.fn();
    render(
      <EnvelopeTrendCard
        history={sampleHistory}
        months={6}
        onChangeMonths={onChangeMonths}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: '12M' }));
    expect(onChangeMonths).toHaveBeenCalledWith(12);
  });
});

```

---

## `frontend/src/__tests__/envelopeUsage.test.ts`

```ts
import { beforeEach, describe, expect, it } from 'vitest';
import type { EnvelopeItem } from '../types/budget.types';
import {
  ENVELOPE_USAGE_STORAGE_KEY,
  recordEnvelopeUsage,
  sortEnvelopesByUsage
} from '../utils/envelopeUsage';

function makeEnvelope(id: string, name: string, budgetId = 'budget-1'): EnvelopeItem {
  return {
    id,
    budgetId,
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name,
    icon: '🛒',
    color: '#7C3AED',
    allocatedAmount: 200,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    date: '2026-04-01',
    order: 0
  };
}

describe('envelopeUsage — Tri des chips par fréquence d’usage', () => {
  beforeEach(() => {
    window.localStorage.removeItem(ENVELOPE_USAGE_STORAGE_KEY);
  });

  it('préserve l’ordre initial lorsqu’aucun usage n’est enregistré', () => {
    const envelopes = [
      makeEnvelope('e1', 'Courses'),
      makeEnvelope('e2', 'Sorties'),
      makeEnvelope('e3', 'Transport'),
      makeEnvelope('e4', 'Santé'),
      makeEnvelope('e5', 'Loisirs')
    ];

    expect(sortEnvelopesByUsage(envelopes).map((e) => e.id)).toEqual([
      'e1',
      'e2',
      'e3',
      'e4',
      'e5'
    ]);
  });

  it('remonte les 4 enveloppes les plus utilisées en tête (avec départage par récence) et conserve l’ordre du reste', () => {
    const envelopes = [
      makeEnvelope('e1', 'Courses'),
      makeEnvelope('e2', 'Sorties'),
      makeEnvelope('e3', 'Transport'),
      makeEnvelope('e4', 'Santé'),
      makeEnvelope('e5', 'Loisirs'),
      makeEnvelope('e6', 'Restaurants')
    ];

    recordEnvelopeUsage(envelopes[5], 1000); // Restaurants: 1
    recordEnvelopeUsage(envelopes[5], 2000); // Restaurants: 2
    recordEnvelopeUsage(envelopes[5], 3000); // Restaurants: 3
    recordEnvelopeUsage(envelopes[2], 1500); // Transport: 1
    recordEnvelopeUsage(envelopes[2], 2500); // Transport: 2
    recordEnvelopeUsage(envelopes[4], 4000); // Loisirs: 1 (plus récent que Santé)
    recordEnvelopeUsage(envelopes[3], 1200); // Santé: 1
    recordEnvelopeUsage(envelopes[1], 1100); // Sorties: 1 (5e utilisée -> reste après le top 4)

    expect(sortEnvelopesByUsage(envelopes).map((e) => e.name)).toEqual([
      'Restaurants',
      'Transport',
      'Loisirs',
      'Santé',
      'Courses',
      'Sorties'
    ]);
  });

  it('isole les statistiques par budgetId et persiste d’un mois à l’autre via le nom', () => {
    recordEnvelopeUsage(makeEnvelope('old-id', 'Restaurants', 'budget-A'), 1000);
    recordEnvelopeUsage(makeEnvelope('other-id', 'Sorties', 'budget-B'), 2000);

    const nextMonthBudgetA = [
      makeEnvelope('new-1', 'Courses', 'budget-A'),
      makeEnvelope('new-2', 'Restaurants', 'budget-A')
    ];

    expect(sortEnvelopesByUsage(nextMonthBudgetA).map((e) => e.name)).toEqual([
      'Restaurants',
      'Courses'
    ]);
  });
});

```

---

## `frontend/src/__tests__/envelopes-transactions.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { CreationFormModal } from '../features/budget/CreationFormModal';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { EnvelopeDetailPage } from '../features/transactions/EnvelopeDetailPage';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import * as budgetService from '../services/budget.service';
import * as envelopeService from '../services/envelope.service';
import * as periodService from '../services/period.service';
import * as transactionService from '../services/transaction.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type {
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  TransactionItem
} from '../types/budget.types';
import { formatMonthLabel } from '../utils/format';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

vi.mock('../services/envelope.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/envelope.service')>();
  return {
    ...actual,
    createEnvelope: vi.fn(),
    updateEnvelope: vi.fn(),
    deleteEnvelope: vi.fn()
  };
});

vi.mock('../services/transaction.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/transaction.service')>();
  return {
    ...actual,
    listTransactions: vi.fn(),
    createTransaction: vi.fn(),
    updateTransaction: vi.fn(),
    deleteTransaction: vi.fn()
  };
});

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

const members: BudgetMember[] = [
  {
    userId: 'user-1',
    role: 'owner',
    color: '#7C3AED',
    declaredMonthlyIncome: 2500,
    joinedAt: '2026-11-01T00:00:00.000Z'
  },
  {
    userId: 'user-2',
    role: 'editor',
    color: '#EC4899',
    declaredMonthlyIncome: 2000,
    joinedAt: '2026-11-01T00:00:00.000Z'
  }
];

const coursesEnvelope: EnvelopeItem = {
  id: 'env-courses',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#16A34A',
  allocatedAmount: 400,
  spentOrPaidAmount: 120,
  date: '2026-11-01T12:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: 0
};

const sortiesOverspentEnvelope: EnvelopeItem = {
  id: 'env-sorties',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Sorties',
  icon: '🍽️',
  color: '#F472B6',
  allocatedAmount: 150,
  spentOrPaidAmount: 175,
  date: '2026-11-01T12:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: 1
};

const sampleTransactions: TransactionItem[] = [
  {
    id: 'tx-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    envelopeId: 'env-courses',
    authorId: 'user-1',
    paidByUserId: 'user-2',
    type: 'expense',
    amount: 120,
    label: 'Supermarché',
    date: '2026-11-08T12:00:00.000Z'
  }
];

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.clearAllMocks();
});

describe('Onglet Enveloppes — EnvelopesList & PastelEnvelopeCard', () => {
  it('affiche la jauge Reste dans les enveloppes et les tuiles pastel avec alerte de dépassement', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    const summary: BudgetPeriodSummary = {
      plannedIncome: 3000,
      plannedFixedCharges: 1000,
      plannedEnvelopes: 550,
      plannedSavings: 0,
      spentVariables: 295,
      remainingToAllocate: 1450,
      remainingToLive: 1705
    };

    render(
      <EnvelopesList
        items={[coursesEnvelope, sortiesOverspentEnvelope]}
        summary={summary}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={onSelect}
      />
    );

    expect(screen.getByText('Reste dans les enveloppes')).toBeInTheDocument();
    // 550 - 295 = 255,00 €
    expect(screen.getByRole('img', { name: /Reste dans les enveloppes/i })).toHaveAttribute(
      'aria-label',
      expect.stringContaining('255,00')
    );

    const coursesTile = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    expect(normalizeSpaces(coursesTile.textContent ?? '')).toContain('400,00 €');
    expect(normalizeSpaces(coursesTile.textContent ?? '')).toContain('280,00 €');

    const sortiesTile = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Sorties' });
    expect(sortiesTile).toHaveTextContent('Dépassée');
    expect(normalizeSpaces(sortiesTile.textContent ?? '')).toContain('-25,00 €');

    await user.click(coursesTile);
    expect(onSelect).toHaveBeenCalledWith(coursesEnvelope);
  });
});

describe('Saisie au pouce — AddExpenseSheet, NumericKeypad & EnvelopeDetailSheet', () => {
  it('calcule Restant dans l’enveloppe en direct et sélectionne Payé par en budget commun', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={coursesEnvelope}
        defaultDate="2026-11-12"
        members={members}
        currentUserId="user-1"
        isSharedBudget
        onSubmit={onSubmit}
      />
    );

    const liveBanner = screen.getByTestId('live-remaining-in-envelope');
    // 400 - 120 = 280,00 € restants initialement
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('280,00 €');

    const keypad = screen.getByRole('group', { name: 'Pavé numérique' });
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 3' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 0' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 0' }));

    // 280 - 300 = -20,00 € (dépassement)
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('-20,00 €');
    expect(liveBanner).toHaveTextContent(/dépassement/i);

    // Effacer 1 chiffre ('0') -> montant = 30 -> reste 250,00 €
    await user.click(within(keypad).getByRole('button', { name: 'Effacer un chiffre' }));
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('250,00 €');

    await user.type(screen.getByLabelText('Nom'), 'Primeur');
    await user.click(screen.getByRole('button', { name: 'Membre 2' }));
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(onSubmit).toHaveBeenCalledWith({
      envelopeId: 'env-courses',
      type: 'expense',
      amount: 30,
      label: 'Primeur',
      date: '2026-11-12T12:00:00.000Z',
      paidByUserId: 'user-2'
    });
  });

  it('inclut le rolloverAmount (positif et négatif) dans le calcul live d’AddExpenseSheet', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { rerender } = render(
      <AddExpenseSheet
        isOpen
        onClose={onClose}
        envelope={{ ...coursesEnvelope, rolloverAmount: 50 }}
        defaultDate="2026-11-12"
        onSubmit={vi.fn()}
      />
    );

    // 400 + 50 (rollover) - 120 (dépensé) = 330,00 €
    const liveBanner = screen.getByTestId('live-remaining-in-envelope');
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('330,00 €');

    await user.type(screen.getByLabelText('Montant en euros'), '30');
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('300,00 €');

    // Rollover négatif (-20 €) : 400 - 20 - 120 = 260,00 € ; -30 -> 230,00 €
    rerender(
      <AddExpenseSheet
        isOpen
        onClose={onClose}
        envelope={{ ...coursesEnvelope, rolloverAmount: -20 }}
        defaultDate="2026-11-12"
        onSubmit={vi.fn()}
      />
    );
    expect(normalizeSpaces(screen.getByTestId('live-remaining-in-envelope').textContent ?? '')).toContain(
      '230,00 €'
    );
  });

  it('permet de saisir un remboursement avec note, puis de modifier et effacer la note en édition', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    const { rerender } = render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={coursesEnvelope}
        defaultDate="2026-11-12"
        members={members}
        currentUserId="user-1"
        isSharedBudget
        onSubmit={onSubmit}
      />
    );

    await user.click(screen.getByRole('radio', { name: 'Remboursement' }));
    expect(screen.getByRole('dialog', { name: 'Ajouter un remboursement · Courses' })).toBeInTheDocument();
    expect(screen.getByText('Reçu par')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Montant en euros'), '35');
    // 280 + 35 = 315,00 €
    expect(normalizeSpaces(screen.getByTestId('live-remaining-in-envelope').textContent ?? '')).toContain(
      '315,00 €'
    );

    await user.type(screen.getByLabelText('Nom'), 'Avoir magasin');
    await user.click(screen.getByRole('button', { name: /options avancées/i }));
    await user.type(screen.getByLabelText('Note (optionnel)'), 'Ticket retour #12');
    expect(screen.getByText('17 / 300')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(onSubmit).toHaveBeenCalledWith({
      envelopeId: 'env-courses',
      type: 'income',
      amount: 35,
      label: 'Avoir magasin',
      date: '2026-11-12T12:00:00.000Z',
      paidByUserId: 'user-1',
      notes: 'Ticket retour #12'
    });

    const existingRefund: TransactionItem = {
      id: 'tx-refund-1',
      budgetId: 'budget-1',
      budgetPeriodId: 'period-1',
      envelopeId: 'env-courses',
      authorId: 'user-1',
      paidByUserId: 'user-2',
      type: 'income',
      amount: 35,
      label: 'Avoir magasin',
      date: '2026-11-12T12:00:00.000Z',
      notes: 'Ticket retour #12'
    };

    const onEditSubmit = vi.fn().mockResolvedValue(undefined);
    rerender(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={coursesEnvelope}
        initialTransaction={existingRefund}
        members={members}
        currentUserId="user-1"
        isSharedBudget
        onSubmit={onEditSubmit}
      />
    );

    expect(screen.getByRole('dialog', { name: 'Modifier le remboursement' })).toBeInTheDocument();
    const notesField = screen.getByLabelText('Note (optionnel)');
    expect(notesField).toHaveValue('Ticket retour #12');

    await user.clear(notesField);
    await user.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(onEditSubmit).toHaveBeenCalledWith({
      envelopeId: 'env-courses',
      type: 'income',
      amount: 35,
      label: 'Avoir magasin',
      date: '2026-11-12T12:00:00.000Z',
      paidByUserId: 'user-2',
      notes: ''
    });
  });

  it('affiche les remboursements (+ X € et badge) et les notes dans TransactionHistory en modes clair et sombre', () => {
    const mixedTransactions: TransactionItem[] = [
      ...sampleTransactions,
      {
        id: 'tx-refund',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        envelopeId: 'env-courses',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'income',
        amount: 25.5,
        label: 'Remboursement mutuelle',
        date: '2026-11-10T12:00:00.000Z',
        notes: 'Dossier optique'
      }
    ];

    const { rerender } = render(
      <TransactionHistory
        transactions={mixedTransactions}
        members={members}
        currentUserId="user-1"
        isSharedBudget
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    expect(screen.getByText('Remboursement')).toBeInTheDocument();
    expect(screen.getByText('Dossier optique')).toBeInTheDocument();
    const refundAmount = screen.getByText((_, node) =>
      normalizeSpaces(node?.textContent ?? '') === '+25,50 €'
    );
    expect(refundAmount.className).toContain('text-emerald-600');
    expect(refundAmount.className).toContain('dark:text-emerald-400');

    // Vérification en mode sombre
    document.documentElement.classList.add('dark');
    rerender(
      <TransactionHistory
        transactions={mixedTransactions}
        members={members}
        currentUserId="user-1"
        isSharedBudget
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );
    expect(screen.getByText('Remboursement')).toHaveClass('dark:text-emerald-300');
    expect(screen.getByText('Dossier optique')).toBeInTheDocument();
  });

  it('filtre aussi par note et calcule le sous-total net dans EnvelopeDetailPage', async () => {
    const user = userEvent.setup();
    const detailTxs: TransactionItem[] = [
      {
        id: 'tx-a',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        envelopeId: 'env-courses',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'expense',
        amount: 100,
        label: 'Pharmacie',
        date: '2026-11-08T12:00:00.000Z',
        notes: 'Ordonnance optique'
      },
      {
        id: 'tx-b',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        envelopeId: 'env-courses',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'income',
        amount: 40,
        label: 'Mutuelle',
        date: '2026-11-09T12:00:00.000Z',
        notes: 'Remboursement optique'
      },
      {
        id: 'tx-c',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        envelopeId: 'env-courses',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'expense',
        amount: 20,
        label: 'Boulangerie',
        date: '2026-11-10T12:00:00.000Z'
      }
    ];

    render(
      <EnvelopeDetailPage
        envelope={{ ...coursesEnvelope, spentOrPaidAmount: 80 }}
        allEnvelopes={[coursesEnvelope]}
        transactions={detailTxs}
        members={members}
        currentUserId="user-1"
        isSharedBudget={false}
        onBack={vi.fn()}
        onAddExpense={vi.fn()}
        onEditExpense={vi.fn()}
        onDeleteExpense={vi.fn()}
        onEditEnvelope={vi.fn()}
        onRebalanceEnvelope={vi.fn()}
        onDeleteEnvelope={vi.fn()}
      />
    );

    // Recherche par texte dans `notes` ("optique") -> Pharmacie (100 €) + Mutuelle (-40 €) = net 60,00 €
    const searchInput = screen.getByPlaceholderText('Rechercher une dépense…');
    await user.type(searchInput, 'optique');

    expect(screen.getByText('Pharmacie')).toBeInTheDocument();
    expect(screen.getByText('Mutuelle')).toBeInTheDocument();
    expect(screen.queryByText('Boulangerie')).not.toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) =>
          node?.tagName.toLowerCase() === 'span' &&
          normalizeSpaces(node.textContent ?? '') === '2 éléments · Total : 60,00 €'
      )
    ).toBeInTheDocument();
  });

  it('affiche la jauge verte en crédit net sur EnvelopeDetailPage lorsque les remboursements dépassent les dépenses', () => {
    render(
      <EnvelopeDetailPage
        envelope={{ ...coursesEnvelope, spentOrPaidAmount: -25 }}
        allEnvelopes={[coursesEnvelope]}
        transactions={[]}
        members={members}
        currentUserId="user-1"
        isSharedBudget={false}
        onBack={vi.fn()}
        onAddExpense={vi.fn()}
        onEditExpense={vi.fn()}
        onDeleteExpense={vi.fn()}
        onEditEnvelope={vi.fn()}
        onRebalanceEnvelope={vi.fn()}
        onDeleteEnvelope={vi.fn()}
      />
    );

    const gaugeValue = screen.getByText(
      (_, node) =>
        node?.tagName.toLowerCase() === 'span' &&
        normalizeSpaces(node.textContent ?? '') === '-25,00 €'
    );
    expect(gaugeValue.className).toContain('text-emerald-600');
  });

  it('masque Date et récurrence lors de la création d’une enveloppe variable dans CreationFormModal', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="variable_envelope"
        currentRemainingToAllocate={1500}
        onSubmit={onSubmit}
      />
    );

    expect(screen.queryByLabelText(/Ajouter chaque mois/i)).not.toBeInTheDocument();
    await user.type(screen.getByLabelText('Montant en euros'), '400');
    expect(
      normalizeSpaces(screen.getByTestId('live-remaining-to-allocate').textContent ?? '')
    ).toContain('1 100,00 €');

    await user.type(screen.getByLabelText('Nom'), 'Courses');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'variable_envelope',
        name: 'Courses',
        allocatedAmount: 400
      })
    );
  });
});

describe('Intégration App — Onglet Enveloppes & Saisie complète', () => {
  it('crée une enveloppe via FAB (+) puis saisit une dépense et met à jour le restant en temps réel', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Budget Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 2500,
          remainingToLive: 2500
        }
      },
      envelopes: []
    });

    vi.mocked(envelopeService.createEnvelope).mockResolvedValue({
      status: 'ok',
      envelope: {
        id: 'env-new-courses',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-active',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400,
        spentOrPaidAmount: 0,
        date: `${year}-${String(month).padStart(2, '0')}-01T12:00:00.000Z`,
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 400,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 2100,
          remainingToLive: 2500
        }
      }
    });

    vi.mocked(transactionService.listTransactions).mockResolvedValue({
      status: 'ok',
      transactions: []
    });

    vi.mocked(transactionService.createTransaction).mockResolvedValue({
      status: 'ok',
      transaction: {
        id: 'tx-new-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-active',
        envelopeId: 'env-new-courses',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'expense',
        amount: 42.8,
        label: 'Marché',
        date: `${year}-${String(month).padStart(2, '0')}-05T12:00:00.000Z`
      },
      envelope: {
        id: 'env-new-courses',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-active',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400,
        spentOrPaidAmount: 42.8,
        date: `${year}-${String(month).padStart(2, '0')}-01T12:00:00.000Z`,
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 400,
          plannedSavings: 0,
          spentVariables: 42.8,
          remainingToAllocate: 2100,
          remainingToLive: 2457.2
        }
      }
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'alex@eparnio.fr',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Enveloppes' }));
    expect(
      await screen.findByText('Aucune enveloppe budgétaire sur cette période.')
    ).toBeInTheDocument();

    // Créer l'enveloppe Courses via FAB (+)
    await user.click(screen.getByRole('button', { name: 'Ajouter une enveloppe' }));
    await user.type(await screen.findByLabelText('Montant en euros'), '400');
    await user.type(screen.getByLabelText('Nom'), 'Courses');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    // Taper sur la tuile pastel Courses -> ouvrir EnvelopeDetailSheet
    const coursesTile = await screen.findByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    await user.click(coursesTile);

    // Ouvrir les réglages ⚙️ et vérifier les options
    await user.click(await screen.findByRole('button', { name: 'Réglages de l’enveloppe' }));
    expect(await screen.findByRole('button', { name: 'Modifier l’enveloppe' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Supprimer l’enveloppe' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fermer le tiroir' }));

    // Retour sur EnvelopeDetailPage -> ouvrir Ajouter une dépense via FAB (+)
    await user.click(await screen.findByRole('button', { name: 'Ajouter une dépense dans Courses' }));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(
      await screen.findByRole('dialog', { name: 'Ajouter une dépense · Courses' })
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Montant en euros'), '42,80');
    await user.type(screen.getByLabelText('Nom'), 'Marché');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(await screen.findByText('Marché')).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) => normalizeSpaces(node?.textContent ?? '') === '357,20 €'
      )
    ).toBeInTheDocument();

    // Revenir à la page des enveloppes avec < et vérifier la jauge globale (400 - 42,80 = 357,20 €)
    await user.click(screen.getByRole('button', { name: 'Retour aux enveloppes' }));
    expect(screen.getByRole('img', { name: /Reste dans les enveloppes/i })).toHaveAttribute(
      'aria-label',
      expect.stringContaining('357,20')
    );
  });

  it('utilise totalAvailable (alloué + report) comme max de la jauge et affiche le badge de report uniquement si > 0', () => {
    const summaryWithRollover: BudgetPeriodSummary = {
      plannedIncome: 2500,
      plannedFixedCharges: 1000,
      plannedEnvelopes: 400,
      plannedSavings: 200,
      spentVariables: 100,
      remainingToAllocate: 900,
      remainingToLive: 1200
    };

    const envelopeWithRollover: EnvelopeItem = {
      ...coursesEnvelope,
      allocatedAmount: 400,
      rolloverAmount: 100,
      spentOrPaidAmount: 100
    };

    const { rerender } = render(
      <EnvelopesList
        items={[envelopeWithRollover]}
        summary={summaryWithRollover}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // Badge de report affiché (+ 100,00 € reportés)
    const badge = screen.getByTestId('envelopes-rollover-badge');
    expect(normalizeSpaces(badge.textContent ?? '')).toContain('+ 100,00 € reportés');

    // Jauge : value = 400 (500 - 100), max = 500 -> ratio = 0.8 (pas 1.0 comme avec max=400)
    const svg = screen.getByRole('img', { name: /Reste dans les enveloppes/i });
    const progressCircle = svg.querySelectorAll('circle')[1];
    const circumference = Number(progressCircle.getAttribute('stroke-dasharray'));
    const dashOffset = Number(progressCircle.getAttribute('stroke-dashoffset'));
    expect(dashOffset).toBeCloseTo(circumference * (1 - 400 / 500), 2);

    // Sans report : le badge n'est pas rendu
    rerender(
      <EnvelopesList
        items={[{ ...coursesEnvelope, rolloverAmount: 0 }]}
        summary={summaryWithRollover}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );
    expect(screen.queryByTestId('envelopes-rollover-badge')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/envelopesViewMode.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ENVELOPES_VIEW_MODE_STORAGE_KEY,
  EnvelopesList
} from '../features/budget/EnvelopesList';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

const SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 3000,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 900,
  spentVariables: 470,
  plannedSavings: 500,
  remainingToAllocate: 600,
  remainingToLive: 1030
};

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 500,
    spentOrPaidAmount: 200,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#EC4899',
    allocatedAmount: 200,
    spentOrPaidAmount: 220,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 1
  },
  {
    id: 'env-3',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Loisirs',
    icon: '🎉',
    color: '#F59E0B',
    allocatedAmount: 200,
    spentOrPaidAmount: 50,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 2
  }
];

const FOUR_ENVELOPES: EnvelopeItem[] = [
  ...ENVELOPES,
  {
    id: 'env-4',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Santé',
    icon: '🩺',
    color: '#10B981',
    allocatedAmount: 100,
    spentOrPaidAmount: 10,
    isRecurring: true,
    isPaid: false,
    date: '2026-12-01',
    order: 3
  }
];

describe('Étapes 111 & 126 — EnvelopesList : Grille | Liste compacte & Tri à la demande', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('bascule entre Grille et Liste compacte et persiste le choix en localStorage', () => {
    const onCoverOverspend = vi.fn();
    render(
      <EnvelopesList
        items={ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onCoverOverspend={onCoverOverspend}
      />
    );

    const gridBtn = screen.getByRole('button', { name: /Vue grille/i });
    const listBtn = screen.getByRole('button', { name: /Vue liste compacte/i });
    expect(gridBtn).toHaveAttribute('aria-pressed', 'true');
    expect(listBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(listBtn);
    expect(listBtn).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(ENVELOPES_VIEW_MODE_STORAGE_KEY)).toBe('list');

    // En mode liste compacte, les pourcentages et le bouton Couvrir sont visibles
    expect(screen.getByText('40 %')).toBeInTheDocument();
    expect(screen.getByText('110 %')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Couvrir/i }));
    expect(onCoverOverspend).toHaveBeenCalledWith(ENVELOPES[1]);
  });

  it('masque le tri avec moins de 4 enveloppes et masque Grille/Liste avec 1 seule enveloppe', () => {
    const { rerender } = render(
      <EnvelopesList
        items={ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // 3 enveloppes : pas de bouton Trier ni de chips de tri
    expect(screen.queryByRole('button', { name: /Trier les enveloppes/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Restant$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vue grille/i })).toBeInTheDocument();

    // 1 seule enveloppe : pas de switch Grille/Liste non plus
    rerender(
      <EnvelopesList
        items={[ENVELOPES[0]]}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );
    expect(screen.queryByRole('button', { name: /Vue grille/i })).not.toBeInTheDocument();
  });

  it('affiche le bouton Trier dès 4 enveloppes, déplie les options au clic et trie correctement', () => {
    render(
      <EnvelopesList
        items={FOUR_ENVELOPES}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    // Par défaut : le bouton Trier est présent mais les chips sont repliés
    const sortToggleBtn = screen.getByRole('button', { name: /Trier les enveloppes/i });
    expect(sortToggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(sortToggleBtn).toHaveTextContent('Trier');
    expect(screen.queryByRole('button', { name: /^Restant$/i })).not.toBeInTheDocument();

    // Bascule en mode liste pour vérifier l'ordre des noms rendus
    fireEvent.click(screen.getByRole('button', { name: /Vue liste compacte/i }));

    // Dépliage du tri
    fireEvent.click(sortToggleBtn);
    expect(sortToggleBtn).toHaveAttribute('aria-expanded', 'true');

    // Tri par Restant croissant : Sorties (-20), Santé (90), Loisirs (150), Courses (300)
    fireEvent.click(screen.getByRole('button', { name: /^Restant$/i }));
    expect(sortToggleBtn).toHaveTextContent('Restant');
    const headingsAfterRemaining = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterRemaining).toEqual(['Sorties', 'Santé', 'Loisirs', 'Courses']);

    // Tri par % utilisé décroissant : Sorties (110%), Courses (40%), Loisirs (25%), Santé (10%)
    fireEvent.click(screen.getByRole('button', { name: /% utilisé/i }));
    expect(sortToggleBtn).toHaveTextContent('% utilisé');
    const headingsAfterPercent = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterPercent).toEqual(['Sorties', 'Courses', 'Loisirs', 'Santé']);

    // Tri par Budget décroissant : Courses (500) en tête
    fireEvent.click(screen.getByRole('button', { name: /^Budget$/i }));
    expect(sortToggleBtn).toHaveTextContent('Budget');
    const headingsAfterBudget = screen
      .getAllByText(/Courses|Sorties|Loisirs|Santé/)
      .map((el) => el.textContent);
    expect(headingsAfterBudget[0]).toBe('Courses');
  });
});

```

---

## `frontend/src/__tests__/expenseSheetsUx.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#22C55E',
    allocatedAmount: 400,
    spentOrPaidAmount: 100,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#F59E0B',
    allocatedAmount: 150,
    spentOrPaidAmount: 50,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 1
  }
];

describe('Étape 108 — Refonte UI/UX AddExpenseSheet', () => {
  it('AddExpenseSheet : replie le pavé au focus du libellé, gère Aujourd’hui/Hier et affiche le montant sur le bouton sticky', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={sampleEnvelopes[0]}
        envelopes={sampleEnvelopes}
        onSubmit={onSubmit}
      />
    );

    // Pastille dynamique visible
    expect(screen.getByTestId('live-remaining-in-envelope')).toBeInTheDocument();

    // Saisie d'un montant via le pavé numérique (42)
    await user.click(screen.getByRole('button', { name: 'Chiffre 4' }));
    await user.click(screen.getByRole('button', { name: 'Chiffre 2' }));

    // Bouton sticky affiche le montant
    expect(screen.getByRole('button', { name: /Ajouter · 42,00\s*€/i })).toBeInTheDocument();

    // Focus sur le libellé replie automatiquement le pavé
    const labelInput = screen.getByLabelText(/Nom/i);
    await user.click(labelInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    // Déplier Options avancées pour accéder à la sélection 1-tap Hier
    await user.click(screen.getByRole('button', { name: /Options avancées/i }));
    const hierBtn = screen.getByRole('button', { name: 'Hier' });
    await user.click(hierBtn);
    expect(hierBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('AddExpenseSheet (vue multi-enveloppes) : déplie la dictée au tap, replie le pavé au focus du libellé et affiche le montant sur le bouton sticky', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelopes={sampleEnvelopes}
        onSubmit={onSubmit}
      />
    );

    // Options avancées repliées par défaut, dépliables au tap
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisie d'un montant via le pavé (25) — rouvre le pavé si replié par Options avancées
    const keypadToggle = screen.getByRole('button', { name: /Clavier/i });
    if (keypadToggle.getAttribute('aria-expanded') === 'false') {
      await user.click(keypadToggle);
    }
    await user.click(screen.getByRole('button', { name: 'Chiffre 2' }));
    await user.click(screen.getByRole('button', { name: 'Chiffre 5' }));

    // Bouton sticky affiche le montant
    expect(screen.getByRole('button', { name: /25,00\s*€/i })).toBeInTheDocument();

    // Focus sur le libellé replie le pavé
    const labelInput = screen.getByLabelText(/Nom/i);
    await user.click(labelInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });
});

```

---

## `frontend/src/__tests__/exportReport.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { BudgetSettingsSheet } from '../features/budget/BudgetSettingsSheet';
import { apiClient } from '../services/api';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../types/budget.types';
import {
  downloadAnnualPdfReport,
  downloadBudgetCsv,
  downloadBudgetJsonBackup,
  downloadPeriodPdfReport,
  generateAnnualPdfBytes,
  generatePeriodPdfBytes,
  sanitizeFilenamePart
} from '../utils/exportReport';

const sampleAnalytics: PeriodAnalytics = {
  periodId: 'period-2026-11',
  budgetId: 'budget-1',
  budgetType: 'shared',
  cashFlow: {
    plannedIncome: 3500,
    plannedFixedCharges: 1100,
    plannedEnvelopes: 800,
    spentVariables: 420,
    plannedSavings: 400,
    remainingToLive: 1580
  },
  dailyBudget: {
    startDate: '2026-11-01T00:00:00.000Z',
    endDate: '2026-11-30T23:59:59.999Z',
    referenceDate: '2026-11-19T12:00:00.000Z',
    totalDays: 30,
    daysRemaining: 12,
    remainingToLive: 1580,
    dailyAmount: 131.67
  },
  allocation: {
    totalOutflows: 1920,
    plannedIncome: 3500,
    items: [
      { key: 'fixed', label: 'Fixe', color: '#8B5CF6', amount: 1100, percentage: 57.3, incomeSharePercentage: 31.4 },
      { key: 'variable', label: 'Variable', color: '#3B82F6', amount: 420, percentage: 21.9, incomeSharePercentage: 12 },
      { key: 'savings', label: 'Épargne', color: '#22C55E', amount: 400, percentage: 20.8, incomeSharePercentage: 11.4 }
    ]
  },
  zeroBased: {
    plannedIncome: 3500,
    totalAllocated: 2300,
    remainingToAllocate: 1200,
    isBalanced: false
  },
  memberBreakdown: [
    {
      userId: 'u-1',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      color: '#7C3AED',
      role: 'owner',
      incomeContributed: 2000,
      fixedChargesPaid: 600,
      variableExpensesPaid: 250,
      savingsContributed: 200,
      expensesPaid: 850,
      netBalance: 1150,
      incomeSharePercentage: 57.1,
      expensesSharePercentage: 55.9
    }
  ]
};

const samplePeriod: BudgetPeriod = {
  id: 'period-2026-11',
  budgetId: 'budget-1',
  year: 2026,
  month: 11,
  label: 'Novembre 2026',
  startDate: '2026-11-01T00:00:00.000Z',
  endDate: '2026-11-30T23:59:59.999Z',
  summary: {
    plannedIncome: 3500,
    plannedFixedCharges: 1100,
    plannedEnvelopes: 800,
    plannedSavings: 400,
    spentVariables: 420,
    remainingToAllocate: 1200,
    remainingToLive: 1580
  }
};

const sampleEnvelopes: EnvelopeItem[] = Array.from({ length: 45 }, (_, index) => ({
  id: `env-${index}`,
  budgetId: 'budget-1',
  budgetPeriodId: 'period-2026-11',
  pillar: 'variable_envelope',
  name: `Enveloppe #${index + 1}`,
  icon: '🛒',
  color: '#16A34A',
  allocatedAmount: 200,
  spentOrPaidAmount: 50,
  date: '2026-11-01T12:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: index
}));

const sampleGoals: SavingsGoalItem[] = [
  {
    id: 'goal-1',
    budgetId: 'budget-1',
    name: 'Matelas sécurité',
    icon: '🛡️',
    color: '#22C55E',
    targetAmount: 5000,
    initialAmount: 1000,
    currentAmount: 2500,
    order: 0
  }
];

const sampleBudget: BudgetSpace = {
  id: 'budget-1',
  name: 'Budget Foyer',
  type: 'shared',
  ownerId: 'u-1',
  contributionMode: 'equal_50_50',
  members: [
    {
      userId: 'u-1',
      role: 'owner',
      color: '#7C3AED',
      declaredMonthlyIncome: 2000,
      joinedAt: '2026-01-01T00:00:00.000Z',
      displayName: 'Johann'
    }
  ],
  budgetStartDay: 1
};

let originalCreateObjectURL: typeof URL.createObjectURL | undefined;
let originalRevokeObjectURL: typeof URL.revokeObjectURL | undefined;
let clickSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  originalCreateObjectURL = URL.createObjectURL;
  originalRevokeObjectURL = URL.revokeObjectURL;
  URL.createObjectURL = vi.fn(() => 'blob:eparnio-test');
  URL.revokeObjectURL = vi.fn();
  clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
});

afterEach(() => {
  if (originalCreateObjectURL) {
    URL.createObjectURL = originalCreateObjectURL;
  }
  if (originalRevokeObjectURL) {
    URL.revokeObjectURL = originalRevokeObjectURL;
  }
  clickSpy.mockRestore();
  sessionStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.restoreAllMocks();
});

describe('Étape 29 — Exports CSV / Bilan PDF & Sauvegarde JSON', () => {
  it('génère un PDF 1.4 multi-pages valide et déclenche les téléchargements CSV / PDF / JSON', async () => {
    expect(sanitizeFilenamePart('Budget Foyer / 2026!')).toBe('budget-foyer-2026');

    const pdfBytes = generatePeriodPdfBytes({
      budgetName: 'Budget Foyer',
      periodLabel: 'Novembre 2026',
      analytics: sampleAnalytics,
      envelopes: sampleEnvelopes,
      goals: sampleGoals,
      generatedAt: new Date('2026-11-19T11:00:00.000Z')
    });

    const pdfText = new TextDecoder('latin1').decode(pdfBytes);
    expect(pdfText.startsWith('%PDF-1.4\n')).toBe(true);
    expect(pdfText).toContain('/Type /Pages');
    expect(pdfText).toContain('/Count 2'); // Pagination multi-pages (18 enveloppes + objectifs + membres)
    expect(pdfText).toContain('Bilan budgétaire');
    expect(pdfText).toContain('Bilan par membre');
    expect(pdfText).toContain('xref\n');
    expect(pdfText.trim().endsWith('%%EOF')).toBe(true);

    const pdfFilename = downloadPeriodPdfReport({
      budgetName: 'Budget Foyer',
      periodLabel: 'Novembre 2026',
      analytics: sampleAnalytics,
      envelopes: sampleEnvelopes,
      goals: sampleGoals
    });
    expect(pdfFilename).toBe('eparnio-bilan-budget-foyer-novembre-2026.pdf');
    expect(clickSpy).toHaveBeenCalledTimes(1);

    const apiSpy = vi
      .spyOn(apiClient, 'get')
      .mockResolvedValueOnce({ data: 'Date;Libelle\r\n2026-11-01;Salaire' })
      .mockResolvedValueOnce({ data: { status: 'ok', schemaVersion: 1, periods: [] } });

    const csvFilename = await downloadBudgetCsv('budget-1', {
      budgetName: 'Budget Foyer',
      periodId: 'period-2026-11',
      periodLabel: 'Novembre 2026'
    });
    expect(csvFilename).toBe('eparnio-budget-foyer-novembre-2026.csv');
    expect(apiSpy).toHaveBeenCalledWith(
      '/budgets/budget-1/export/csv',
      expect.objectContaining({ params: { periodId: 'period-2026-11' }, responseType: 'text' })
    );

    const jsonFilename = await downloadBudgetJsonBackup('budget-1', 'Budget Foyer');
    expect(jsonFilename).toBe('eparnio-backup-budget-foyer.json');
    expect(apiSpy).toHaveBeenCalledWith('/budgets/budget-1/export/json');
    expect(clickSpy).toHaveBeenCalledTimes(3);
  });

  it('affiche les actions d’export dans MonthlyInsights et BudgetSettingsSheet (modes clair & sombre)', async () => {
    const user = userEvent.setup();
    const onExportCsv = vi.fn().mockResolvedValue('eparnio-novembre-2026.csv');
    const onExportPdf = vi.fn().mockResolvedValue('eparnio-bilan.pdf');
    const onExportJson = vi.fn().mockRejectedValue(new Error('Réseau indisponible'));

    document.documentElement.classList.add('dark');

    render(
      <MonthlyInsights
        analytics={sampleAnalytics}
        envelopes={sampleEnvelopes}
        onExportCsv={onExportCsv}
        onExportPdf={onExportPdf}
        onExportJson={onExportJson}
        budgetViewMode="advanced"
      />
    );

    expect(screen.queryByRole('button', { name: /Ajouter/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Outils/i }));

    const csvBtn = screen.getByRole('button', { name: 'Exporter en CSV (Excel)' });
    const pdfBtn = screen.getByRole('button', { name: 'Télécharger le bilan PDF' });
    const jsonBtn = screen.getByRole('button', { name: 'Sauvegarde complète (.json)' });

    expect(csvBtn).toHaveClass('dark:bg-slate-800/80');

    await user.click(csvBtn);
    expect(onExportCsv).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByText('Fichier téléchargé : eparnio-novembre-2026.csv')
    ).toBeInTheDocument();

    await user.click(pdfBtn);
    expect(onExportPdf).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByText('Fichier téléchargé : eparnio-bilan.pdf')
    ).toBeInTheDocument();

    await user.click(jsonBtn);
    expect(await screen.findByRole('alert')).toHaveTextContent('Réseau indisponible');

    // Vérification dans BudgetSettingsSheet
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    vi.spyOn(apiClient, 'get').mockResolvedValue({ data: { status: 'ok', schemaVersion: 1 } });

    render(
      <QueryClientProvider client={queryClient}>
        <BudgetSettingsSheet
          isOpen
          onClose={vi.fn()}
          budget={sampleBudget}
          initialMode="edit"
          canDelete={false}
          currentUserId="u-1"
          activePeriod={samplePeriod}
          activeAnalytics={sampleAnalytics}
          activeEnvelopes={sampleEnvelopes}
          activeGoals={sampleGoals}
          onBudgetCreated={vi.fn()}
          onBudgetDeleted={vi.fn()}
        />
      </QueryClientProvider>
    );

    expect(screen.getAllByRole('button', { name: 'Exporter en CSV (Excel)' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'Télécharger le bilan PDF' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'Sauvegarde complète (.json)' }).length).toBeGreaterThanOrEqual(1);
  });

  it('génère le PDF mensuel en anglais avec Indice de Sérénité et pagination, ainsi que le Bilan Annuel PDF', () => {
    const enBytes = generatePeriodPdfBytes({
      budgetName: 'Household Budget',
      periodLabel: 'November 2026',
      analytics: sampleAnalytics,
      envelopes: sampleEnvelopes.slice(0, 3),
      goals: sampleGoals,
      language: 'en',
      serenity: { score: 84, status: 'Serene' }
    });
    const enText = new TextDecoder('latin1').decode(enBytes);
    expect(enText).toContain('Monthly Budget Report');
    expect(enText).toContain('Budget Serenity Index');
    expect(enText).toContain('84 / 100');
    expect(enText).toContain('Page 1 /');

    const annualBytes = generateAnnualPdfBytes({
      budgetName: 'Budget Perso',
      year: 2026,
      language: 'fr',
      months: [
        { label: 'Janvier', plannedIncome: 3000, plannedFixedCharges: 1100, spentVariables: 900, plannedSavings: 500 },
        { label: 'Février', plannedIncome: 3000, plannedFixedCharges: 1100, spentVariables: 850, plannedSavings: 550 }
      ],
      goals: sampleGoals
    });
    const annualText = new TextDecoder('latin1').decode(annualBytes);
    expect(annualText.startsWith('%PDF-1.4')).toBe(true);
    expect(annualText).toContain('Bilan annuel 2026');
    expect(annualText).toContain('Total annuel');
    expect(annualText).toContain('Page 1 /');

    const filename = downloadAnnualPdfReport({
      budgetName: 'Budget Perso',
      year: 2026,
      months: [{ label: 'Janvier', plannedIncome: 3000, plannedFixedCharges: 1100, spentVariables: 900, plannedSavings: 500 }]
    });
    expect(filename).toBe('eparnio-bilan-annuel-budget-perso-2026.pdf');
  });

  it('inclut revenus, épargne du mois, solde pointé, remboursements/tags/payeur dans le PDF mensuel et les sections enrichies dans le PDF annuel', () => {
    const richEnvelopes: EnvelopeItem[] = [
      {
        id: 'inc-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-2026-11',
        pillar: 'income',
        name: 'Salaire principal',
        icon: '💶',
        color: '#22C55E',
        allocatedAmount: 3500,
        spentOrPaidAmount: 0,
        date: '2026-11-01T12:00:00.000Z',
        isRecurring: true,
        isPaid: true,
        order: 0
      },
      {
        id: 'sav-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-2026-11',
        pillar: 'savings',
        name: 'Virement Livret A',
        icon: '🏦',
        color: '#22C55E',
        allocatedAmount: 400,
        spentOrPaidAmount: 0,
        date: '2026-11-05T12:00:00.000Z',
        isRecurring: true,
        isPaid: true,
        order: 0
      },
      {
        id: 'var-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-2026-11',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#16A34A',
        allocatedAmount: 400,
        rolloverAmount: 50,
        spentOrPaidAmount: 120,
        date: '2026-11-01T12:00:00.000Z',
        isRecurring: true,
        isPaid: false,
        order: 0
      }
    ];

    const monthlyBytes = generatePeriodPdfBytes({
      budgetName: 'Budget Foyer',
      periodLabel: 'Novembre 2026',
      analytics: sampleAnalytics,
      envelopes: richEnvelopes,
      goals: sampleGoals,
      language: 'fr',
      transactions: [
        {
          id: 'tx-1',
          budgetId: 'budget-1',
          budgetPeriodId: 'period-2026-11',
          envelopeId: 'var-1',
          authorId: 'u-1',
          paidByUserId: 'u-1',
          type: 'expense',
          amount: 120,
          label: 'Pharmacie',
          date: '2026-11-10T12:00:00.000Z',
          tags: ['sante'],
          reimbursementStatus: 'partial',
          reimbursementExpectedAmount: 100,
          reimbursedAmount: 60
        }
      ]
    });

    const monthlyText = new TextDecoder('latin1').decode(monthlyBytes);
    expect(monthlyText).toContain('Revenus du mois');
    expect(monthlyText).toContain('Salaire principal');
    expect(monthlyText).toContain('Solde estim');
    expect(monthlyText).toContain('Virement Livret A');
    expect(monthlyText).toContain('report');
    expect(monthlyText).toContain('Remb. partiel');
    expect(monthlyText).toContain('#sante');
    expect(monthlyText).toContain('Sous-total');

    const annualBytes = generateAnnualPdfBytes({
      budgetName: 'Budget Foyer',
      year: 2026,
      language: 'fr',
      months: [
        { label: 'Janvier', plannedIncome: 3000, plannedFixedCharges: 1100, spentVariables: 900, plannedSavings: 500 },
        { label: 'Février', plannedIncome: 3200, plannedFixedCharges: 1100, spentVariables: 850, plannedSavings: 550 }
      ],
      topEnvelopes: [{ name: 'Courses', icon: '🛒', color: '#16A34A', totalSpent: 4800 }],
      topTags: [{ tag: 'vacances', totalSpent: 1200, count: 6 }],
      memberBreakdown: [
        { userId: 'u-1', displayName: 'Johann', avatarEmoji: '🧑', incomeContributed: 24000, expensesPaid: 12000 }
      ],
      subscriptions: [{ name: 'Netflix', annualCost: 161.88 }],
      goals: sampleGoals
    });
    const annualText = new TextDecoder('latin1').decode(annualBytes);
    expect(annualText).toContain('Moyenne mensuelle');
    expect(annualText).toContain('Top enveloppes');
    expect(annualText).toContain('Top tags');
    expect(annualText).toContain('#vacances');
    expect(annualText).toContain('Netflix');
    expect(annualText).toContain('Johann');
  });
});

```

---

## `frontend/src/__tests__/fixedChargeFormUx.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('Étape 106 — Refonte UI/UX de l’ajout d’une dépense fixe', () => {
  it('active Récurrent par défaut avec switch pilule Mensuelle/Ponctuelle et bouton sticky avec montant', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="fixed_charge"
        currentRemainingToAllocate={850}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Mensuelle active par défaut
    const mensuelleBtn = screen.getByRole('button', { name: 'Mensuelle' });
    const ponctuelleBtn = screen.getByRole('button', { name: 'Ponctuelle' });
    expect(mensuelleBtn).toHaveAttribute('aria-pressed', 'true');
    expect(ponctuelleBtn).toHaveAttribute('aria-pressed', 'false');

    // Bouton Solder remplit exactement 850 € et affiche 0 € équilibré ✓
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    expect(screen.getByTestId('live-remaining-to-allocate')).toHaveTextContent('0 € équilibré ✓');

    // Bouton sticky affiche le montant
    const submitBtn = screen.getByRole('button', { name: /Ajouter · 850,00\s*€/i });
    expect(submitBtn).toBeInTheDocument();

    // Focus sur le champ Nom replie automatiquement le pavé numérique
    const nameInput = screen.getByLabelText(/Nom/i);
    await user.click(nameInput);
    expect(screen.getByRole('button', { name: /Clavier ▾/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    await user.type(nameInput, 'Loyer');
    await user.click(submitBtn);

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 850,
        isRecurring: true
      })
    );
  });

  it('permet de déplier l’apparence [🏠], basculer en Ponctuelle et voir le badge ≈ X €/an sur Abonnement', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        pillar="fixed_charge"
        currentRemainingToAllocate={500}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Pastille icône/couleur déplie le sélecteur d'emoji + couleurs
    const iconBtn = screen.getByRole('button', { name: "Modifier l'icône et la couleur" });
    expect(iconBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(iconBtn);
    expect(iconBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisie d'un montant via Solder puis détection auto d'abonnement Netflix
    await user.click(screen.getByRole('button', { name: 'Solder' }));
    await user.type(screen.getByLabelText(/Nom/i), 'Netflix');

    // Le bloc Plus d'options s'ouvre et affiche le badge ≈ €/an
    const annualBadge = await screen.findByTestId('subscription-annual-badge');
    expect(annualBadge).toHaveTextContent(/\/an/);

    // Bascule vers Ponctuelle
    await user.click(screen.getByRole('button', { name: 'Ponctuelle' }));
    expect(screen.getByRole('button', { name: 'Ponctuelle' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});

```

---

## `frontend/src/__tests__/gestureHints.test.tsx`

```tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { TopHeader } from '../components/layout/TopHeader';
import { markGestureHintSeen, useGestureHint, type GestureHintKey } from '../hooks/useGestureHint';

function Probe({
  hintKey = 'swipe_transaction_left',
  enabled = true
}: {
  hintKey?: GestureHintKey;
  enabled?: boolean;
}) {
  const peeking = useGestureHint(hintKey, enabled);
  return <div data-testid="peek-state">{peeking ? 'peeking' : 'idle'}</div>;
}

describe('Découvrabilité des gestes avancés (useGestureHint & TopHeader ⌘K)', () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('déclenche le peek une seule fois puis persiste dans localStorage', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Probe />);

    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('peeking');
    expect(window.localStorage.getItem('eparnio_gesture_hint_swipe_transaction_left')).toBe('1');

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');

    unmount();

    // 2e montage : ne doit plus se redéclencher
    render(<Probe />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');
  });

  it('ne déclenche pas le peek si déjà marqué vu', () => {
    vi.useFakeTimers();
    markGestureHintSeen('swipe_transaction_left');
    render(<Probe />);
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('idle');
  });

  it("n'affiche pas le badge clavier ⌘K à côté de l'icône de recherche dans TopHeader", () => {
    render(<TopHeader firstName="Camille" onSearchClick={() => {}} />);
    expect(screen.queryByText('⌘K')).not.toBeInTheDocument();
  });

  it('déclenche le peek drag_reorder_handle une seule fois puis persiste dans localStorage', () => {
    vi.useFakeTimers();
    render(<Probe hintKey="drag_reorder_handle" />);

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByTestId('peek-state')).toHaveTextContent('peeking');
    expect(window.localStorage.getItem('eparnio_gesture_hint_drag_reorder_handle')).toBe('1');
  });
});

describe('BottomNav — retour en haut de page sur tap de l’onglet actif', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('remonte en douceur en haut de page quand la page est scrollée', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    Object.defineProperty(window, 'scrollY', { value: 240, configurable: true });
    const onChange = vi.fn();

    render(<BottomNav activeTab="enveloppes" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Enveloppes/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('ne fait rien si la page est déjà en haut', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    const onChange = vi.fn();

    render(<BottomNav activeTab="enveloppes" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Enveloppes/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(scrollToSpy).not.toHaveBeenCalled();
  });
});

```

---

## `frontend/src/__tests__/global-search.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import * as searchService from '../services/search.service';

describe('GlobalSearchModal', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('affiche les résultats groupés par mois et déclenche onSelectResult au clic', async () => {
    const searchSpy = vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      totalCount: 1,
      items: [
        {
          id: 'tx-1',
          kind: 'transaction',
          title: 'Achat Casque Audio',
          notes: 'Garantie 2 ans',
          amount: 129.9,
          date: '2026-07-14T12:00:00.000Z',
          periodId: 'p-1',
          month: 7,
          year: 2026,
          envelopeId: 'env-1',
          envelopeName: 'Loisirs',
          envelopeIcon: '🎧',
          envelopeColor: '#8B5CF6'
        }
      ]
    });

    const onSelectResult = vi.fn();
    const onClose = vi.fn();

    render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        onClose={onClose}
        onSelectResult={onSelectResult}
      />
    );

    const input = screen.getByLabelText('Rechercher un libellé, une note ou un montant');
    fireEvent.change(input, { target: { value: 'Garantie' } });

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledWith('budget-1', {
        q: 'Garantie',
        type: 'all',
        limit: 50
      });
    });

    expect(await screen.findByText('Juillet 2026')).toBeInTheDocument();
    expect(screen.getByText('Achat Casque Audio')).toBeInTheDocument();
    expect(screen.getByText('Garantie')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Achat Casque Audio'));
    expect(onSelectResult).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Étape 112 — applique un raccourci 1-tap (> 50 €), retire la pilule, filtre par membre et trie par montant', async () => {
    const searchSpy = vi.spyOn(searchService, 'searchBudgetItems').mockResolvedValue({
      totalCount: 2,
      items: [
        {
          id: 'tx-1',
          kind: 'transaction',
          title: 'Courses Bio',
          amount: 65,
          date: '2026-12-03T12:00:00.000Z',
          periodId: 'p-1',
          month: 12,
          year: 2026,
          envelopeId: 'env-1',
          envelopeName: 'Courses',
          envelopeIcon: '🛒',
          envelopeColor: '#3B82F6',
          memberId: 'u-1'
        },
        {
          id: 'tx-2',
          kind: 'transaction',
          title: 'Restaurant',
          amount: 120,
          date: '2026-12-01T12:00:00.000Z',
          periodId: 'p-1',
          month: 12,
          year: 2026,
          envelopeId: 'env-2',
          envelopeName: 'Sorties',
          envelopeIcon: '🍽️',
          envelopeColor: '#EC4899',
          memberId: 'u-2'
        }
      ],
      summary: {
        count: 2,
        totalAmount: 185,
        expensesTotal: 185,
        incomesTotal: 0
      }
    });

    render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        isSharedBudget
        members={[
          { userId: 'u-1', firstName: 'Johann', color: '#7C3AED' },
          { userId: 'u-2', firstName: 'Camille', color: '#EC4899' }
        ]}
        onClose={vi.fn()}
        onSelectResult={vi.fn()}
      />
    );

    // Raccourci 1-tap > 50 €
    fireEvent.click(screen.getByRole('button', { name: /> 50 €/i }));

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledWith(
        'budget-1',
        expect.objectContaining({ minAmount: 50 })
      );
    });

    expect(await screen.findByText('Courses Bio')).toBeInTheDocument();
    expect(screen.getByText('Restaurant')).toBeInTheDocument();

    // Tri par Montant ↓ : Restaurant (120 €) avant Courses Bio (65 €)
    fireEvent.click(screen.getByRole('button', { name: 'Montant ↓' }));
    const orderedTitles = screen
      .getAllByText(/Courses Bio|Restaurant/)
      .map((el) => el.textContent);
    expect(orderedTitles).toEqual(['Restaurant', 'Courses Bio']);

    // Filtre par membre (Johann) : seul Courses Bio reste affiché
    fireEvent.click(screen.getByRole('button', { name: 'Johann' }));
    expect(screen.getByText('Courses Bio')).toBeInTheDocument();
    expect(screen.queryByText('Restaurant')).not.toBeInTheDocument();

    // Retirer la pilule ≥ 50 € via le bouton ×
    fireEvent.click(screen.getByRole('button', { name: /Retirer le montant minimum/i }));
    expect(screen.queryByText('≥ 50 €')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/goalForecast.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GoalForecastSheet } from '../features/savings/GoalForecastSheet';
import { computeGoalForecast } from '../utils/goalForecast';

describe('Étape 89 — computeGoalForecast & GoalForecastSheet', () => {
  it('calcule la date estimée d’atteinte et le gain de mois en simulation', () => {
    const ref = new Date('2026-11-15T12:00:00Z');
    const base = computeGoalForecast({
      targetAmount: 2000,
      currentAmount: 500,
      monthlySaved: 150,
      referenceDate: ref
    });

    expect(base.status).toBe('projected');
    expect(base.monthsRemaining).toBe(10);
    expect(base.estimatedDateLabel).toBe('sept. 2027');

    const sim = computeGoalForecast({
      targetAmount: 2000,
      currentAmount: 500,
      monthlySaved: 150,
      simulatedMonthlyAmount: 250,
      referenceDate: ref
    });

    expect(sim.monthsRemaining).toBe(6);
    expect(sim.monthsSavedVsBase).toBe(4);
    expect(sim.estimatedDateLabel).toBe('mai 2027');
  });

  it('gère les cas limites (objectif atteint et rythme nul)', () => {
    const reached = computeGoalForecast({
      targetAmount: 1000,
      currentAmount: 1000,
      monthlySaved: 100
    });
    expect(reached.status).toBe('reached');

    const noPace = computeGoalForecast({
      targetAmount: 1000,
      currentAmount: 200,
      monthlySaved: 0
    });
    expect(noPace.status).toBe('no_pace');
    expect(noPace.estimatedDateLabel).toBeNull();
  });

  it('permet de simuler un versement mensuel dans GoalForecastSheet', () => {
    const onApply = vi.fn();
    const onClose = vi.fn();

    render(
      <GoalForecastSheet
        isOpen
        onClose={onClose}
        monthlySaved={100}
        onApplyContribution={onApply}
        goal={{
          id: 'g1',
          budgetId: 'b1',
          name: 'Voyage Bali',
          icon: '✈️',
          color: '#3B82F6',
          targetAmount: 2000,
          initialAmount: 0,
          currentAmount: 500,
          order: 0
        }}
      />
    );

    expect(screen.getByText(/Simuler · Voyage Bali/)).toBeInTheDocument();
    const plusBtn = screen.getByRole('button', {
      name: /Augmenter le versement simulé de 10 €/i
    });
    fireEvent.click(plusBtn);

    expect(screen.getByText(/\+10 €/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Faire un versement maintenant/i }));
    expect(onClose).toHaveBeenCalled();
    expect(onApply).toHaveBeenCalled();
  });
});

```

---

## `frontend/src/__tests__/guidedRitualStories.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { StoryDeck } from '../components/ui/StoryDeck';
import { WeeklyDigestSheet } from '../features/analytics/WeeklyDigestSheet';
import { MonthClosingWizard } from '../features/budget/MonthClosingWizard';
import type { WeeklyDigestResult } from '../services/weeklyHabit.service';
import type { BudgetPeriod, EnvelopeItem, SavingsGoalItem } from '../types/budget.types';

const sampleDigest: WeeklyDigestResult = {
  periodId: 'p-1',
  periodLabel: 'Novembre 2025',
  monthProgressPercent: 60,
  daysRemaining: 12,
  remainingToLive: 480,
  dailyAllowance: 40,
  rhythmStatus: 'serene',
  positiveNote: 'Beau rythme cette semaine !',
  upcomingFixedTotal: 19.99,
  upcomingFixedCharges: [
    {
      id: 'fc-1',
      periodId: 'p-1',
      name: 'Internet Fibre',
      icon: '🌐',
      color: '#3B82F6',
      amount: 19.99,
      dueDate: '2025-11-20T00:00:00.000Z'
    }
  ],
  envelopesToWatch: [
    {
      id: 'env-1',
      name: 'Courses',
      icon: '🛒',
      color: '#22C55E',
      allocatedAmount: 400,
      spentAmount: 320,
      remainingAmount: 80,
      consumedPercent: 80
    }
  ]
};

const samplePeriod: BudgetPeriod = {
  id: 'p-nov',
  budgetId: 'b-1',
  year: 2025,
  month: 11,
  label: 'Novembre 2025',
  startDate: '2025-11-01T00:00:00.000Z',
  endDate: '2025-11-30T23:59:59.999Z',
  summary: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 1000,
    plannedSavings: 800,
    spentVariables: 850,
    remainingToAllocate: 0,
    remainingToLive: 150
  }
};

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-nov',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#22C55E',
    allocatedAmount: 500,
    spentOrPaidAmount: 350,
    isRecurring: true,
    isPaid: false,
    date: '2025-11-01T00:00:00.000Z',
    order: 0
  }
];

const sampleGoals: SavingsGoalItem[] = [
  {
    id: 'goal-1',
    budgetId: 'b-1',
    name: 'Vacances',
    icon: '✈️',
    color: '#3B82F6',
    targetAmount: 2000,
    initialAmount: 0,
    currentAmount: 500,
    order: 0
  }
];

describe('Étape 107 — Rituels guidés en format Stories', () => {
  it('navigue dans StoryDeck au clic et au clavier (ArrowRight / ArrowLeft)', async () => {
    const user = userEvent.setup();
    const onChangeIndex = vi.fn();

    render(
      <StoryDeck
        slides={[
          { id: 's1', tone: 'emerald', title: 'Slide 1', content: <p>Contenu 1</p> },
          { id: 's2', tone: 'sky', title: 'Slide 2', content: <p>Contenu 2</p> }
        ]}
        activeIndex={0}
        onChangeIndex={onChangeIndex}
      />
    );

    expect(screen.getByText('Slide 1')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(onChangeIndex).toHaveBeenCalledWith(1);

    fireEvent.keyDown(screen.getByTestId('story-deck'), { key: 'ArrowRight' });
    expect(onChangeIndex).toHaveBeenCalledTimes(2);
  });

  it('parcourt les 3 stories de WeeklyDigestSheet et permet le pointage 1 tap', async () => {
    const user = userEvent.setup();
    const onMarkPaid = vi.fn();
    const onClose = vi.fn();

    render(
      <WeeklyDigestSheet
        isOpen
        onClose={onClose}
        digest={sampleDigest}
        onMarkFixedChargePaid={onMarkPaid}
      />
    );

    // Slide 1/3 : Cap de la semaine
    expect(screen.getByTestId('story-slide-weekly-cap')).toBeInTheDocument();
    expect(screen.getByText('Beau rythme cette semaine !')).toBeInTheDocument();

    // Slide 2/3 : Charges 7 jours + pointage ✓
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-weekly-fixed')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Pointer Internet Fibre/i }));
    expect(onMarkPaid).toHaveBeenCalledWith('p-1', 'fc-1');

    // Slide 3/3 : Enveloppes + bouton final
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-weekly-envelopes')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /bonne semaine/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('parcourt les 4 stories de MonthClosingWizard et confirme la clôture ou bascule en mode détaillé', async () => {
    const user = userEvent.setup();
    const onConfirmClose = vi.fn().mockResolvedValue(undefined);

    render(
      <MonthClosingWizard
        isOpen
        onClose={vi.fn()}
        period={samplePeriod}
        envelopes={sampleEnvelopes}
        goals={sampleGoals}
        onConfirmClose={onConfirmClose}
      />
    );

    // Slide 1/4 : Ce qui a bien marché
    expect(screen.getByTestId('story-slide-closing-wins')).toBeInTheDocument();

    // Slide 2/4 : Enveloppe à ajuster
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-closing-adjust')).toBeInTheDocument();

    // Slide 3/4 : Décision sur le surplus
    await user.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByTestId('story-slide-closing-surplus')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Remettre les enveloppes à zéro/i }));

    // Slide 4/4 : Confirmation
    await user.click(screen.getByRole('button', { name: 'Suivant' }));
    expect(screen.getByTestId('story-slide-closing-confirm')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Clôturer et démarrer/i }));
    expect(onConfirmClose).toHaveBeenCalledTimes(1);

    // Bascule vers mode détaillé
    await user.click(screen.getByRole('button', { name: /Passer en mode détaillé/i }));
    expect(screen.getByRole('button', { name: /Revenir aux Stories guidées/i })).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/haptics.test.ts`

```ts
import { afterEach, describe, expect, it, vi } from 'vitest';
import { triggerHaptic } from '../utils/haptics';

describe('triggerHaptic', () => {
  const originalVibrate = navigator.vibrate;

  afterEach(() => {
    Object.defineProperty(navigator, 'vibrate', {
      configurable: true,
      value: originalVibrate,
    });
  });

  it('déclenche navigator.vibrate avec les bons motifs', () => {
    const vibrateMock = vi.fn();
    Object.defineProperty(navigator, 'vibrate', {
      configurable: true,
      value: vibrateMock,
    });

    triggerHaptic('light');
    expect(vibrateMock).toHaveBeenCalledWith(10);

    triggerHaptic('medium');
    expect(vibrateMock).toHaveBeenCalledWith(20);

    triggerHaptic('success');
    expect(vibrateMock).toHaveBeenCalledWith([12, 30, 12]);
  });

  it('ne lève pas d’erreur si navigator.vibrate est absent', () => {
    Object.defineProperty(navigator, 'vibrate', {
      configurable: true,
      value: undefined,
    });

    expect(() => triggerHaptic('light')).not.toThrow();
  });
});

```

---

## `frontend/src/__tests__/hapticsButtons.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';

const triggerHapticMock = vi.fn();

vi.mock('../utils/haptics', () => ({
  triggerHaptic: (...args: unknown[]) => triggerHapticMock(...args)
}));

describe('Retour haptique généralisé sur les boutons (Étape 123)', () => {
  beforeEach(() => {
    triggerHapticMock.mockClear();
  });

  it('déclenche le bon niveau haptique sur Button selon la variante et respecte haptic={false} / disabled', () => {
    render(
      <div>
        <Button variant="primary">Enregistrer</Button>
        <Button variant="secondary">Annuler</Button>
        <Button variant="danger">Supprimer</Button>
        <Button variant="primary" haptic={false}>
          Silencieux
        </Button>
        <Button variant="primary" disabled>
          Désactivé
        </Button>
      </div>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('medium');

    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');

    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('warning');

    triggerHapticMock.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Silencieux' }));
    fireEvent.click(screen.getByRole('button', { name: 'Désactivé' }));
    expect(triggerHapticMock).not.toHaveBeenCalled();
  });

  it('déclenche un retour haptique sur le FAB QuickAddButton et ses actions', () => {
    const onAction = vi.fn();
    render(
      <QuickAddButton
        onClick={vi.fn()}
        ariaLabel="Ajouter"
        menuActions={[{ label: 'Nouvelle dépense', primary: true, onClick: onAction }]}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');

    fireEvent.click(screen.getByRole('menuitem', { name: /Nouvelle dépense/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('medium');
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('déclenche un retour haptique léger sur la fermeture de BottomSheet et les flèches de PeriodSelector', () => {
    const onClose = vi.fn();
    const onPrev = vi.fn();
    const onNext = vi.fn();

    render(
      <>
        <BottomSheet isOpen onClose={onClose} title="Test">
          <p>Contenu</p>
        </BottomSheet>
        <PeriodSelector label="Décembre 2026" onPrevious={onPrev} onNext={onNext} />
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Fermer le tiroir' }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /mois précédent/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onPrev).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /mois suivant/i }));
    expect(triggerHapticMock).toHaveBeenLastCalledWith('light');
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/headerAndBannerSimplification.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { useAuthStore } from '../store/useAuthStore';
import type { UserProfile } from '../types/budget.types';

const mockUser: UserProfile = {
  id: 'u1',
  email: 'alex@eparnio.fr',
  displayName: 'Alex',
  avatarEmoji: '🧑',
  hasCompletedOnboarding: true,
  preferences: {
    budgetStartDay: 1,
    currency: 'EUR',
    theme: 'light',
    budgetViewMode: 'essential'
  }
};

describe('Étape 127 — Allègement de TopHeader & Mode discret dans ProfileSheet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ token: 'tok', user: mockUser });
  });

  it('masque le bouton Mode discret dans TopHeader quand inactif et l’affiche en 1 tap quand actif', () => {
    const onTogglePrivacyMode = vi.fn();
    const { rerender } = render(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        isPrivacyMode={false}
        onTogglePrivacyMode={onTogglePrivacyMode}
        onSearchClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    // Inactif : bouton Mode discret masqué du header
    expect(screen.queryByRole('button', { name: /Masquer les montants|Afficher les montants/i })).not.toBeInTheDocument();

    // Actif : badge/bouton violet affiché pour désactiver en 1 tap
    rerender(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        isPrivacyMode={true}
        onTogglePrivacyMode={onTogglePrivacyMode}
        onSearchClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    const disableBtn = screen.getByRole('button', { name: /Afficher les montants/i });
    expect(disableBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(disableBtn);
    expect(onTogglePrivacyMode).toHaveBeenCalledTimes(1);
  });

  it('affiche le switch Mode discret dans ProfileSheet et déclenche onTogglePrivacyMode', () => {
    const onTogglePrivacyMode = vi.fn();
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={client}>
        <ProfileSheet
          isOpen
          onClose={vi.fn()}
          isPrivacyMode={false}
          onTogglePrivacyMode={onTogglePrivacyMode}
        />
      </QueryClientProvider>
    );

    const privacySwitch = screen.getByRole('switch', { name: /Mode discret/i });
    expect(privacySwitch).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(privacySwitch);
    expect(onTogglePrivacyMode).toHaveBeenCalledTimes(1);
  });

  it('affiche un bouton dédié avec icône distincte (Layers) pour changer d’espace budget — Étape 129', () => {
    const onProfileClick = vi.fn();
    const onBudgetSwitcherClick = vi.fn();

    render(
      <TopHeader
        firstName="Alex"
        activeBudgetName="Budget Perso"
        onProfileClick={onProfileClick}
        onBudgetSwitcherClick={onBudgetSwitcherClick}
      />
    );

    const profileBtn = screen.getByRole('button', { name: /Alex/i });
    const switcherBtn = screen.getByRole('button', { name: /Changer d'espace budget/i });

    expect(switcherBtn.querySelector('svg.lucide-layers')).toBeInTheDocument();

    fireEvent.click(profileBtn);
    expect(onProfileClick).toHaveBeenCalledTimes(1);

    fireEvent.click(switcherBtn);
    expect(onBudgetSwitcherClick).toHaveBeenCalledTimes(1);
  });

  it('ouvre le sélecteur rapide de mois/année au clic sur la période — Étape 130', () => {
    const onSelectPeriod = vi.fn();

    render(
      <PeriodSelector
        label="Mars 2025"
        selectedYear={2025}
        selectedMonth={3}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
        onSelectPeriod={onSelectPeriod}
      />
    );

    const periodBtn = screen.getByRole('button', { name: /Choisir une période/i });
    fireEvent.click(periodBtn);

    expect(screen.getByText('Choisir une période')).toBeInTheDocument();
    expect(screen.getByText('2025')).toBeInTheDocument();

    // Changer d'année puis choisir Octobre
    fireEvent.click(screen.getByRole('button', { name: 'Année suivante' }));
    expect(screen.getByText('2026')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Oct.' }));
    expect(onSelectPeriod).toHaveBeenCalledWith(2026, 10);
  });
});

```

---

## `frontend/src/__tests__/i18n.test.tsx`

```tsx
import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import {
  changeLanguage,
  getIntlLocale,
  isLanguageLoaded,
  loadLanguageResources,
  resources,
  translate
} from '../i18n';
import { formatMonthLabel } from '../utils/format';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe('Étape 92 & 99.4 — Internationalisation (i18n FR/EN & Lazy-Loading EN)', () => {
  afterEach(() => {
    changeLanguage('fr');
  });

  it('charge le dictionnaire FR par défaut et charge EN à la demande', async () => {
    expect(isLanguageLoaded('fr')).toBe(true);
    await loadLanguageResources('en');
    expect(isLanguageLoaded('en')).toBe(true);
  });

  it('garantit une parité stricte de toutes les clés entre FR et EN', async () => {
    await loadLanguageResources('en');
    const frKeys = collectKeys(resources.fr);
    const enKeys = collectKeys(resources.en);
    expect(enKeys).toEqual(frKeys);
    expect(frKeys.length).toBeGreaterThan(1000);
  });

  it('interpole les variables et adapte le formatage des dates selon la langue active', async () => {
    await loadLanguageResources('en');
    expect(translate('common.greeting', { name: 'Alex' }, 'fr')).toBe('Bonjour Alex');
    expect(translate('common.greeting', { name: 'Alex' }, 'en')).toBe('Hello Alex');

    changeLanguage('fr');
    expect(getIntlLocale()).toBe('fr-FR');
    expect(formatMonthLabel(new Date('2025-12-15T12:00:00.000Z'))).toBe('Décembre 2025');

    changeLanguage('en');
    expect(getIntlLocale()).toBe('en-US');
    expect(formatMonthLabel(new Date('2025-12-15T12:00:00.000Z'))).toBe('December 2025');
  });

  it('met à jour dynamiquement les libellés de BottomNav au changement de langue', async () => {
    render(<BottomNav activeTab="budget" onChange={vi.fn()} />);

    expect(screen.getByText('Revenus')).toBeInTheDocument();
    expect(screen.getByText('Enveloppes')).toBeInTheDocument();

    act(() => {
      changeLanguage('en');
    });

    await waitFor(() => {
      expect(screen.getByText('Income')).toBeInTheDocument();
      expect(screen.getByText('Envelopes')).toBeInTheDocument();
    });
    expect(document.documentElement.lang).toBe('en');
  });
});

```

---

## `frontend/src/__tests__/income-fixed.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import {
  CREATION_COLOR_SWATCHES,
  CreationFormModal
} from '../features/budget/CreationFormModal';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { IncomeList } from '../features/budget/IncomeList';
import * as budgetService from '../services/budget.service';
import * as envelopeService from '../services/envelope.service';
import * as periodService from '../services/period.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';
import { formatMonthLabel } from '../utils/format';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

vi.mock('../services/envelope.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/envelope.service')>();
  return {
    ...actual,
    createEnvelope: vi.fn(),
    updateEnvelope: vi.fn(),
    reorderEnvelopes: vi.fn(),
    deleteEnvelope: vi.fn()
  };
});

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

const sampleSummary: BudgetPeriodSummary = {
  plannedIncome: 3500,
  plannedFixedCharges: 1069.99,
  plannedEnvelopes: 190,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 2240.01,
  remainingToLive: 2430.01
};

const sampleIncomes: EnvelopeItem[] = [
  {
    id: 'inc-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'income',
    name: 'Salaire Monsieur',
    icon: '💵',
    color: '#16A34A',
    allocatedAmount: 2000,
    spentOrPaidAmount: 0,
    date: '2026-11-05T12:00:00.000Z',
    isRecurring: true,
    isPaid: true,
    order: 0
  },
  {
    id: 'inc-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'income',
    name: 'Salaire Madame',
    icon: '💰',
    color: '#38BDF8',
    allocatedAmount: 1500,
    spentOrPaidAmount: 0,
    date: '2026-11-10T12:00:00.000Z',
    isRecurring: false,
    isPaid: false,
    order: 1
  }
];

const sampleFixedCharges: EnvelopeItem[] = [
  {
    id: 'fix-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'fixed_charge',
    name: 'Loyer',
    icon: '🏠',
    color: '#4F46E5',
    allocatedAmount: 1000,
    spentOrPaidAmount: 0,
    date: '2026-11-02T12:00:00.000Z',
    isRecurring: true,
    isPaid: true,
    order: 0
  },
  {
    id: 'fix-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'fixed_charge',
    name: 'Streaming',
    icon: '🍿',
    color: '#F87171',
    allocatedAmount: 69.99,
    spentOrPaidAmount: 0,
    date: '2026-11-14T12:00:00.000Z',
    isRecurring: true,
    isPaid: false,
    order: 1
  }
];

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.clearAllMocks();
});

describe('Onglet Revenus — IncomeList et mode gestion ⚙️', () => {
  it('affiche le DonutSummaryCard, bascule € | %, pointe ✓ et réordonne en mode ⚙️', async () => {
    const user = userEvent.setup();
    const onTogglePaid = vi.fn();
    const onReorder = vi.fn();
    const onDeleteIncome = vi.fn();
    const onEditIncome = vi.fn();

    render(
      <IncomeList
        items={sampleIncomes}
        summary={sampleSummary}
        onAddIncome={vi.fn()}
        onEditIncome={onEditIncome}
        onTogglePaid={onTogglePaid}
        onReorder={onReorder}
        onDeleteIncome={onDeleteIncome}
      />
    );

    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '3 500,00 €')
    ).toBeInTheDocument();
    expect(screen.getAllByText('Salaire Monsieur').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByLabelText('Élément récurrent')).toBeInTheDocument();

    // Bascule € -> %
    await user.click(screen.getByRole('button', { name: '%' }));
    expect(screen.getByText('57.1 %')).toBeInTheDocument();
    expect(screen.getByText('42.9 %')).toBeInTheDocument();

    // Pointage ✓ en 1 tap
    await user.click(screen.getByRole('button', { name: 'Marquer Salaire Madame comme perçu' }));
    expect(onTogglePaid).toHaveBeenCalledWith(sampleIncomes[1]);

    // Mode gestion rapide ⚙️ -> déplacer et supprimer
    await user.click(
      screen.getByRole('button', { name: 'Gérer l’ordre et supprimer des revenus' })
    );
    await user.click(screen.getByRole('button', { name: 'Monter Salaire Madame' }));
    expect(onReorder).toHaveBeenCalledWith(['inc-2', 'inc-1']);

    await user.click(screen.getByRole('button', { name: 'Supprimer Salaire Monsieur' }));
    expect(onDeleteIncome).toHaveBeenCalledWith(sampleIncomes[0]);
  });
});

describe('Onglet Dépenses fixes — FixedChargesList', () => {
  it('affiche la jauge Reste à dépenser, le détail Tout voir ▶ et pointe ✓ une charge', async () => {
    const user = userEvent.setup();
    const onTogglePaid = vi.fn();

    render(
      <FixedChargesList
        items={sampleFixedCharges}
        summary={sampleSummary}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={onTogglePaid}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    expect(screen.getByText('Reste à dépenser')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Reste à dépenser/i })).toHaveAttribute(
      'aria-label',
      expect.stringContaining('2')
    );

    // Ouvrir le détail "Tout voir ▶" et filtrer "À venir"
    await user.click(screen.getByRole('button', { name: /Tout voir/i }));
    expect(screen.getByText('Déjà payées')).toBeInTheDocument();
    expect(screen.getByText('Restant à payer')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'À venir' }));
    expect(screen.queryByRole('button', { name: 'Modifier Loyer' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Modifier Streaming' })).toBeInTheDocument();

    // Pointer Streaming comme payé
    await user.click(screen.getByRole('button', { name: 'Marquer Streaming comme payé' }));
    expect(onTogglePaid).toHaveBeenCalledWith(sampleFixedCharges[1]);
  });

  it('affiche les badges de récurrence et bascule sur la vue Échéancier chronologique (modes clair & sombre)', async () => {
    const user = userEvent.setup();
    const onTogglePaid = vi.fn();

    const scheduledCharges: EnvelopeItem[] = [
      {
        ...sampleFixedCharges[0],
        id: 'fix-paid',
        name: 'Loyer',
        allocatedAmount: 1000,
        date: '2026-11-02T12:00:00.000Z',
        isPaid: true,
        isRecurring: true,
        recurrenceFrequency: 'monthly'
      },
      {
        ...sampleFixedCharges[1],
        id: 'fix-q',
        name: 'Eau trimestrielle',
        allocatedAmount: 120,
        date: '2026-11-25T12:00:00.000Z',
        isPaid: false,
        isRecurring: true,
        recurrenceFrequency: 'quarterly'
      },
      {
        id: 'fix-3x',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        pillar: 'fixed_charge',
        name: 'Électroménager 3x',
        icon: '💳',
        color: '#8B5CF6',
        allocatedAmount: 150,
        spentOrPaidAmount: 0,
        date: '2026-11-12T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'monthly',
        recurrenceRemainingCount: 3,
        isPaid: false,
        order: 2
      },
      {
        id: 'fix-end',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        pillar: 'fixed_charge',
        name: 'Salle de sport',
        icon: '🏋️',
        color: '#14B8A6',
        allocatedAmount: 40,
        spentOrPaidAmount: 0,
        date: '2026-11-12T12:00:00.000Z',
        isRecurring: true,
        recurrenceFrequency: 'monthly',
        recurrenceEndDate: '2027-06-15T23:59:59.999Z',
        isPaid: false,
        order: 3
      }
    ];

    document.documentElement.classList.add('dark');

    const { rerender } = render(
      <FixedChargesList
        items={scheduledCharges}
        summary={sampleSummary}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={onTogglePaid}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    // Badges discrets en vue Liste
    expect(screen.getByText('Trimestriel')).toBeInTheDocument();
    expect(screen.getByText('3 mensualités restantes')).toBeInTheDocument();
    expect(screen.getByText(/Jusqu’au 15 juin/i)).toBeInTheDocument();

    const modeGroup = screen.getByRole('group', { name: 'Mode d’affichage des dépenses fixes' });
    expect(modeGroup).toHaveClass('dark:bg-slate-800/90');

    // Basculer sur Échéancier
    await user.click(screen.getByRole('button', { name: 'Échéancier' }));

    // Loyer payé exclu par défaut ; 12 nov (150+40=190€) avant 25 nov (120€), total 310 €
    expect(screen.queryByRole('button', { name: 'Modifier Loyer' })).not.toBeInTheDocument();
    expect(screen.getByText('Prélèvements à venir (3)')).toBeInTheDocument();
    const headings = screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent);
    expect(headings).toEqual(['12 novembre 2026', '25 novembre 2026']);
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '190,00 €')
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '310,00 €')
    ).toBeInTheDocument();

    // Pointer directement depuis l'échéancier
    await user.click(screen.getByRole('button', { name: 'Marquer Électroménager 3x comme payé' }));
    expect(onTogglePaid).toHaveBeenCalledWith(scheduledCharges[2]);

    // Inclure payées
    await user.click(screen.getByRole('button', { name: /Inclure payées \(1\)/i }));
    expect(screen.getByRole('button', { name: 'Modifier Loyer' })).toBeInTheDocument();

    // Cas où toutes les charges sont déjà payées
    rerender(
      <FixedChargesList
        items={[scheduledCharges[0]]}
        summary={sampleSummary}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={onTogglePaid}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );
    await user.click(screen.getByRole('button', { name: /Inclure payées/i }));
    expect(screen.getByText('Aucun prélèvement à venir sur ce cycle.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Afficher les charges déjà payées \(1\)/i }));
    expect(screen.getByRole('button', { name: 'Modifier Loyer' })).toBeInTheDocument();
  });
});

describe('CreationFormModal — Saisie Finzee, Base Zéro en direct & 11 couleurs', () => {
  it('calcule Restant à répartir en direct au pavé numérique, permet la récurrence gratuite et soumet le formulaire', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <CreationFormModal
        isOpen
        onClose={onClose}
        pillar="fixed_charge"
        currentRemainingToAllocate={2000}
        defaultDate="2026-11-10"
        onSubmit={onSubmit}
      />
    );

    expect(CREATION_COLOR_SWATCHES).toHaveLength(24);
    const liveBanner = screen.getByTestId('live-remaining-to-allocate');
    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('2 000,00 €');

    // Saisie de 250,50 au pavé numérique tactile
    const keypad = screen.getByRole('group', { name: 'Pavé numérique' });
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 2' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 5' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 0' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre ,' }));
    await user.click(within(keypad).getByRole('button', { name: 'Chiffre 5' }));

    expect(normalizeSpaces(liveBanner.textContent ?? '')).toContain('1 749,50 €');

    await user.type(screen.getByLabelText('Nom'), 'Assurance habitation');
    await user.click(screen.getByLabelText(/Ajouter chaque mois/i));
    await user.click(screen.getByRole('button', { name: 'Cliquez pour ajouter un emoji' }));
    await user.click(screen.getByRole('button', { name: 'Choisir l’emoji 🛡️' }));
    await user.click(screen.getByRole('button', { name: 'Choisir la couleur #FB923C' }));

    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'fixed_charge',
        name: 'Assurance habitation',
        allocatedAmount: 250.5,
        isRecurring: true,
        icon: '🛡️',
        color: '#FB923C',
        date: '2026-11-10T12:00:00.000Z'
      })
    );
  });

  it('permet de modifier puis confirmer la suppression en mode édition', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn().mockResolvedValue(undefined);

    render(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="income"
        currentRemainingToAllocate={500}
        initialItem={sampleIncomes[0]}
        onSubmit={vi.fn()}
        onDelete={onDelete}
      />
    );

    // En édition de +2000 €, la contribution initiale est soustraite du recalcul en direct -> reste 500 €
    expect(
      normalizeSpaces(screen.getByTestId('live-remaining-to-allocate').textContent ?? '')
    ).toContain('500,00 €');

    await user.click(screen.getByRole('button', { name: 'Supprimer' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer la suppression' }));

    expect(onDelete).toHaveBeenCalledWith('inc-1');
  });

  it('configure une récurrence avancée (Trimestriel + Mensualités, Annuel + Date de fin, édition & mode sombre)', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    document.documentElement.classList.add('dark');

    const { rerender } = render(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="fixed_charge"
        currentRemainingToAllocate={1000}
        defaultDate="2026-11-10"
        onSubmit={onSubmit}
      />
    );

    await user.type(screen.getByLabelText('Montant en euros'), '120');
    await user.type(screen.getByLabelText('Nom'), 'Assurance 3x');
    await user.click(screen.getByLabelText(/Ajouter chaque mois/i));

    const quarterlyRadio = screen.getByRole('radio', { name: 'Trimestriel' });
    expect(quarterlyRadio.closest('label')).toHaveClass('dark:bg-slate-800');
    await user.click(quarterlyRadio);

    await user.click(screen.getByRole('radio', { name: 'Mensualités' }));
    const countInput = screen.getByLabelText('Nombre de mensualités restantes');
    await user.clear(countInput);
    await user.type(countInput, '3');

    await user.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Assurance 3x',
        isRecurring: true,
        recurrenceFrequency: 'quarterly',
        recurrenceRemainingCount: 3,
        recurrenceEndDate: null
      })
    );

    // Date de fin invalide (< date début) puis valide
    await user.click(screen.getByRole('radio', { name: 'Annuel' }));
    await user.click(screen.getByRole('radio', { name: 'Date de fin' }));
    const endDateInput = screen.getByLabelText('Date de fin de récurrence');
    await user.type(endDateInput, '2026-10-01');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('La date de fin doit être renseignée et postérieure ou égale à la date de début.');

    await user.clear(endDateInput);
    await user.type(endDateInput, '2027-06-15');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(onSubmit).toHaveBeenLastCalledWith(
      expect.objectContaining({
        recurrenceFrequency: 'yearly',
        recurrenceRemainingCount: null,
        recurrenceEndDate: '2027-06-15T23:59:59.999Z'
      })
    );

    // Hydratation en mode édition
    rerender(
      <CreationFormModal
        isOpen
        onClose={vi.fn()}
        pillar="fixed_charge"
        currentRemainingToAllocate={1000}
        initialItem={{
          ...sampleFixedCharges[1],
          recurrenceFrequency: 'semiannual',
          recurrenceRemainingCount: 4
        }}
        onSubmit={onSubmit}
      />
    );
    expect(screen.getByRole('radio', { name: 'Semestriel' })).toBeChecked();
    expect(screen.getByLabelText('Nombre de mensualités restantes')).toHaveValue('4');
  });
});

describe('Intégration App — Nouveau compte à 0,00 € et ajout réel Base Zéro', () => {
  it('démarre sans données factices à 0,00 € et met à jour Revenus puis Dépenses fixes', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Budget Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 0,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 0,
          remainingToLive: 0
        }
      },
      envelopes: []
    });

    vi.mocked(envelopeService.createEnvelope).mockResolvedValue({
      status: 'ok',
      envelope: {
        id: 'env-new-income',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-active',
        pillar: 'income',
        name: 'Salaire test',
        icon: '💵',
        color: '#16A34A',
        allocatedAmount: 3000,
        spentOrPaidAmount: 0,
        date: `${year}-${String(month).padStart(2, '0')}-01T12:00:00.000Z`,
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 3000,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 3000,
          remainingToLive: 3000
        }
      }
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'nouveau@eparnio.fr',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    // Vérifier qu'aucun montant factice (2 240,01 € / 1 069,99 €) n'est affiché
    expect(await screen.findByText('Aucune dépense fixe enregistrée sur cette période.')).toBeInTheDocument();
    expect(screen.queryByText(/2 240,01/)).not.toBeInTheDocument();

    // Aller sur Revenus et créer un revenu de 3 000 €
    await user.click(screen.getByRole('button', { name: 'Revenus' }));
    expect(await screen.findByText('Aucun revenu enregistré sur cette période.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ajouter un revenu' }));
    await user.type(await screen.findByLabelText('Montant en euros'), '3000');
    await user.type(screen.getByLabelText('Nom'), 'Salaire test');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(await screen.findByRole('button', { name: 'Modifier Salaire test' })).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/incomeFormMinimal.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CreationFormModal } from '../features/budget/CreationFormModal';

describe('CreationFormModal — Popin Revenu minimaliste (Étape 121)', () => {
  it('affiche les suggestions 1-tap, pré-remplit Salaire (mensuel), masque les options avancées par défaut et soumet', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <CreationFormModal
        isOpen
        onClose={onClose}
        pillar="income"
        currentRemainingToAllocate={0}
        onSubmit={onSubmit}
      />
    );

    // Suggestions 1-tap présentes
    const salaireChip = screen.getByRole('button', { name: /Salaire/i });
    expect(salaireChip).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Prime/i })).toBeInTheDocument();

    // Options avancées repliées par défaut
    const moreBtn = screen.getByRole('button', { name: /Plus d’options/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');

    // Clic sur le chip Salaire -> remplit le nom et active Mensuel
    fireEvent.click(salaireChip);
    expect(screen.getByRole('button', { name: 'Mensuel' })).toHaveAttribute('aria-pressed', 'true');

    // Déplier Plus d'options
    fireEvent.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');

    // Saisir un montant et soumettre
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('0'));
    fireEvent.click(screen.getByText('0'));

    fireEvent.click(screen.getByRole('button', { name: /ajouter/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          pillar: 'income',
          name: 'Salaire',
          allocatedAmount: 2500,
          isRecurring: true
        })
      );
    });
  });
});

```

---

## `frontend/src/__tests__/jsonImport.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { JsonImportSheet } from '../features/budget/export/JsonImportSheet';
import { apiClient } from '../services/api';
import type { BudgetSpace } from '../types/budget.types';

const mockActiveBudget: BudgetSpace = {
  id: 'budget-existing-1',
  name: 'Budget Perso',
  type: 'personal',
  ownerId: 'user-1',
  contributionMode: 'equal_50_50',
  members: [],
  budgetStartDay: 1,
  quickTemplates: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z'
};

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return {
    queryClient,
    ...render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
  };
}

describe('JsonImportSheet (Étape 51)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('rejette un fichier JSON corrompu ou sans schemaVersion avant tout appel API', async () => {
    const postSpy = vi.spyOn(apiClient, 'post');

    renderWithQueryClient(
      <JsonImportSheet isOpen={true} onClose={vi.fn()} activeBudget={mockActiveBudget} />
    );

    const input = document.getElementById('eparnio-json-backup-input') as HTMLInputElement;
    expect(input).toBeTruthy();

    const invalidFile = new File(['{not valid json'], 'broken.json', {
      type: 'application/json'
    });
    Object.defineProperty(invalidFile, 'text', {
      value: async () => '{not valid json'
    });

    fireEvent.change(input, { target: { files: [invalidFile] } });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/invalide ou corrompu/i);
    });
    expect(postSpy).not.toHaveBeenCalled();
  });

  it('affiche l’aperçu, bascule create_new vs replace_existing (confirmation obligatoire) et restaure', async () => {
    const onBudgetRestored = vi.fn();
    const validBackup = {
      schemaVersion: 2,
      exportedAt: '2026-03-01T10:00:00.000Z',
      budget: { name: 'Mon Backup', budgetStartDay: 1 },
      periods: [],
      envelopes: [],
      transactions: [],
      goals: [],
      assets: []
    };

    const postSpy = vi
      .spyOn(apiClient, 'post')
      .mockResolvedValueOnce({
        data: {
          status: 'ok',
          preview: {
            budgetName: 'Mon Backup',
            schemaVersion: 2,
            exportedAt: '2026-03-01T10:00:00.000Z',
            periodsCount: 3,
            envelopesCount: 12,
            transactionsCount: 45,
            goalsCount: 2,
            assetsCount: 1,
            dateRange: { from: '2026-01-01', to: '2026-03-31' },
            warnings: []
          }
        }
      })
      .mockResolvedValueOnce({
        data: {
          status: 'ok',
          budget: { ...mockActiveBudget, id: 'budget-restored-2', name: 'Mon Backup (Restauré)' },
          summary: {
            periodsCount: 3,
            envelopesCount: 12,
            transactionsCount: 45,
            goalsCount: 2,
            assetsCount: 1
          }
        }
      });

    renderWithQueryClient(
      <JsonImportSheet
        isOpen={true}
        onClose={vi.fn()}
        activeBudget={mockActiveBudget}
        canReplaceActiveBudget={true}
        onBudgetRestored={onBudgetRestored}
      />
    );

    const input = document.getElementById('eparnio-json-backup-input') as HTMLInputElement;
    const validFile = new File([JSON.stringify(validBackup)], 'eparnio-backup.json', {
      type: 'application/json'
    });
    Object.defineProperty(validFile, 'text', {
      value: async () => JSON.stringify(validBackup)
    });

    fireEvent.change(input, { target: { files: [validFile] } });

    await waitFor(() => {
      expect(screen.getByText('Mon Backup')).toBeInTheDocument();
    });
    expect(screen.getByText('v2')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();

    // Bascule sur replace_existing -> bouton bloqué tant que la case n'est pas cochée
    fireEvent.click(screen.getByRole('radio', { name: /Remplacer l’espace actuel/i }));
    const restoreButton = screen.getByRole('button', { name: /Restaurer maintenant/i });
    expect(restoreButton).toBeDisabled();

    // Retour sur create_new -> bouton actif
    fireEvent.click(screen.getByRole('radio', { name: /Créer un nouvel espace/i }));
    expect(restoreButton).not.toBeDisabled();

    fireEvent.click(restoreButton);

    await waitFor(() => {
      expect(screen.getByText(/Sauvegarde restaurée !/i)).toBeInTheDocument();
    });
    expect(onBudgetRestored).toHaveBeenCalledTimes(1);
    expect(postSpy).toHaveBeenCalledTimes(2);
  });
});

```

---

## `frontend/src/__tests__/microCoach.test.tsx`

```tsx
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MicroCoachTip } from '../components/ui/MicroCoachTip';
import { EnvelopesTab } from '../features/tabs/EnvelopesTab';
import {
  clearActiveMicroCoachCandidates,
  hasSeenMicroCoach,
  resetAllMicroCoaches,
  useMicroCoach
} from '../hooks/useMicroCoach';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';

function DualCoachHarness({ userId = 'user-1' }: { userId?: string }) {
  const highPriority = useMicroCoach('first_overspend', true, userId);
  const lowerPriority = useMicroCoach('detailed_mode_hint', true, userId);

  return (
    <div>
      {highPriority.isVisible ? (
        <MicroCoachTip
          testId="coach-high"
          message="Astuce prioritaire"
          actionLabel="Combler"
          onAction={() => undefined}
          onDismiss={highPriority.dismiss}
        />
      ) : null}
      {lowerPriority.isVisible ? (
        <MicroCoachTip
          testId="coach-low"
          message="Astuce secondaire"
          onDismiss={lowerPriority.dismiss}
        />
      ) : null}
    </div>
  );
}

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 500,
  spentVariables: 620,
  plannedSavings: 400,
  remainingToAllocate: 0,
  remainingToLive: 480
};

const overspentEnvelope: EnvelopeItem = {
  id: 'env-courses',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  name: 'Courses',
  pillar: 'variable_envelope',
  icon: '🛒',
  color: '#1D7DFA',
  allocatedAmount: 400,
  spentOrPaidAmount: 450,
  date: '2026-12-01',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('Micro-coachs contextuels Just-in-Time', () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearActiveMicroCoachCandidates();
  });

  it('affiche un seul micro-coach à la fois (par priorité) puis le suivant après fermeture', () => {
    render(<DualCoachHarness userId="user-1" />);

    expect(screen.getByTestId('coach-high')).toBeInTheDocument();
    expect(screen.queryByTestId('coach-low')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /fermer cette astuce/i }));

    expect(hasSeenMicroCoach('first_overspend', 'user-1')).toBe(true);
    expect(screen.queryByTestId('coach-high')).not.toBeInTheDocument();
    expect(screen.getByTestId('coach-low')).toBeInTheDocument();
  });

  it('isole la persistance par userId et permet de réinitialiser toutes les astuces', () => {
    const { rerender } = render(<DualCoachHarness userId="user-a" />);

    fireEvent.click(screen.getByRole('button', { name: /fermer cette astuce/i }));
    expect(hasSeenMicroCoach('first_overspend', 'user-a')).toBe(true);
    expect(hasSeenMicroCoach('first_overspend', 'user-b')).toBe(false);

    rerender(<DualCoachHarness userId="user-b" />);
    expect(screen.getByTestId('coach-high')).toBeInTheDocument();

    act(() => {
      resetAllMicroCoaches('user-a');
    });
    expect(hasSeenMicroCoach('first_overspend', 'user-a')).toBe(false);
  });

  it('affiche le micro-coach de dépassement dans EnvelopesTab et déclenche Combler', () => {
    const onCoverOverspend = vi.fn();

    render(
      <EnvelopesTab
        items={[overspentEnvelope]}
        summary={mockSummary}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onCoverOverspend={onCoverOverspend}
      />
    );

    const coach = screen.getByTestId('micro-coach-overspend');
    expect(coach).toBeInTheDocument();

    fireEvent.click(within(coach).getByRole('button', { name: 'Combler' }));

    expect(onCoverOverspend).toHaveBeenCalledWith(overspentEnvelope);
    expect(screen.queryByTestId('micro-coach-overspend')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/microInteractions.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedAmount } from '../components/ui/AnimatedAmount';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import { SavingsGoalCard } from '../features/savings/SavingsGoalsList';
import type { SavingsGoalItem } from '../types/budget.types';

describe('Étape 133 — Micro-interactions & Célébrations Base Zéro', () => {
  it('affiche le montant formaté avec tabular-nums et respecte prefers-reduced-motion', () => {
    const matchMediaMock = vi.fn().mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    });
    vi.stubGlobal('matchMedia', matchMediaMock);

    const { rerender, container } = render(<AnimatedAmount value={1200} />);
    const span = container.querySelector('span');
    expect(span).toHaveAttribute('data-sensitive-amount', 'true');
    expect(span?.className).toContain('tabular-nums');
    expect(span?.textContent).toMatch(/1\s?200,00\s?€/);

    rerender(<AnimatedAmount value={950} />);
    expect(span?.textContent).toMatch(/950,00\s?€/);

    vi.unstubAllGlobals();
  });

  it('déclenche la célébration Base Zéro uniquement sur transition vers 0 € (pas au montage initial)', () => {
    const { rerender } = render(
      <ZeroBasedBanner remainingToAllocate={0} plannedIncome={2500} />
    );
    const initialBanner = screen.getByRole('status');
    expect(initialBanner).not.toHaveAttribute('data-celebrating', 'true');

    rerender(<ZeroBasedBanner remainingToAllocate={150} plannedIncome={2500} />);
    expect(screen.getByRole('status')).not.toHaveAttribute('data-celebrating', 'true');

    rerender(<ZeroBasedBanner remainingToAllocate={0} plannedIncome={2500} />);
    const balancedBanner = screen.getByRole('status');
    expect(balancedBanner).toHaveAttribute('data-celebrating', 'true');
    expect(balancedBanner.className).toContain('animate-eparnio-celebrate');
  });

  it('déclenche la célébration sur SavingsGoalCard lorsqu’un objectif atteint 100 %', () => {
    const baseGoal: SavingsGoalItem = {
      id: 'goal-1',
      budgetId: 'budget-1',
      name: 'Voyage Japon',
      targetAmount: 1000,
      initialAmount: 0,
      currentAmount: 800,
      icon: '✈️',
      color: '#10B981',
      order: 0,
      withdrawals: []
    };

    const { rerender, container } = render(
      <SavingsGoalCard
        goal={baseGoal}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(container.querySelector('.animate-eparnio-celebrate')).toBeNull();

    rerender(
      <SavingsGoalCard
        goal={{ ...baseGoal, currentAmount: 1000 }}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(container.querySelector('.animate-eparnio-celebrate')).not.toBeNull();
  });
});

```

---

## `frontend/src/__tests__/mobileMicroInteractions.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { MobileShell } from '../components/layout/MobileShell';
import type { EnvelopeItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';
import { computeNavBadges } from '../utils/navBadges';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 200,
    spentOrPaidAmount: 0,
    date: '2026-12-01T00:00:00.000Z',
    isRecurring: false,
    isPaid: false,
    order: 0,
    ...overrides
  };
}

describe('Étape 159 — Micro-Interactions Mobile-First (Pull-to-Refresh & Badges BottomNav)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      configurable: true
    });
  });

  it('calcule correctement les badges BottomNav selon les dépassements et échéances ≤ 48h', () => {
    const now = new Date('2026-12-09T12:00:00.000Z');

    // Aucun dépassement ni échéance proche
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-1',
            pillar: 'fixed_charge',
            isPaid: false,
            date: '2026-12-15T00:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 100 })],
        now
      })
    ).toEqual({});

    // Enveloppe >= 85% (warning) + charge fixe payée (ignorée)
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-paid',
            pillar: 'fixed_charge',
            isPaid: true,
            date: '2026-12-10T00:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 175 })],
        now
      })
    ).toEqual({ enveloppes: 'warning' });

    // Enveloppe dépassée (danger) + charge fixe non payée à J+1 (warning)
    expect(
      computeNavBadges({
        fixedCharges: [
          makeEnvelope({
            id: 'fc-soon',
            pillar: 'fixed_charge',
            isPaid: false,
            date: '2026-12-10T18:00:00.000Z'
          })
        ],
        variableEnvelopes: [makeEnvelope({ allocatedAmount: 200, spentOrPaidAmount: 220 })],
        now
      })
    ).toEqual({ enveloppes: 'danger', depenses: 'warning' });
  });

  it('affiche les pastilles et labels accessibles dans BottomNav', () => {
    render(
      <BottomNav
        activeTab="budget"
        onChange={vi.fn()}
        badges={{ enveloppes: 'danger', depenses: 'warning' }}
      />
    );

    const envBadge = screen.getByTestId('nav-badge-enveloppes');
    expect(envBadge).toHaveAttribute('data-severity', 'danger');

    const depBadge = screen.getByTestId('nav-badge-depenses');
    expect(depBadge).toHaveAttribute('data-severity', 'warning');

    expect(screen.getByRole('button', { name: /Enveloppes — alerte dépassement/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Dépenses — attention requise/i })).toBeInTheDocument();
  });

  it('déclenche onRefresh et le retour haptique léger au Pull-to-Refresh au-dessus du seuil', async () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onRefresh = vi.fn().mockResolvedValue(undefined);

    const { container } = render(
      <MobileShell
        firstName="Johann"
        periodLabel="Décembre 2026"
        activeTab="enveloppes"
        sectionTitle="Dépenses variables"
        sectionDescription="Vos enveloppes"
        onTabChange={vi.fn()}
        onPreviousPeriod={vi.fn()}
        onNextPeriod={vi.fn()}
        onRefresh={onRefresh}
      >
        <div>Contenu</div>
      </MobileShell>
    );

    const shell = container.firstElementChild as HTMLElement;

    // Geste sous le seuil : ne déclenche pas onRefresh
    fireEvent.touchStart(shell, { touches: [{ clientY: 100 }] });
    fireEvent.touchMove(shell, { touches: [{ clientY: 150 }] });
    fireEvent.touchEnd(shell);
    expect(onRefresh).not.toHaveBeenCalled();

    // Geste au-dessus du seuil (delta = 160 * 0.45 = 72 >= 56)
    fireEvent.touchStart(shell, { touches: [{ clientY: 100 }] });
    fireEvent.touchMove(shell, { touches: [{ clientY: 260 }] });
    expect(hapticSpy).toHaveBeenCalledWith('light');
    expect(screen.getByText(/Relâcher pour actualiser/i)).toBeInTheDocument();

    fireEvent.touchEnd(shell);

    await waitFor(() => {
      expect(onRefresh).toHaveBeenCalledTimes(1);
    });
  });
});

```

---

## `frontend/src/__tests__/monthClosing.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { MonthClosingWizard } from '../features/budget/MonthClosingWizard';
import type {
  BudgetPeriod,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem
} from '../types/budget.types';

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

const samplePeriod: BudgetPeriod = {
  id: 'period-2026-11',
  budgetId: 'budget-1',
  year: 2026,
  month: 11,
  label: 'Novembre 2026',
  startDate: '2026-11-01T00:00:00.000Z',
  endDate: '2026-11-30T23:59:59.999Z',
  summary: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 500,
    plannedSavings: 300,
    spentVariables: 410,
    remainingToAllocate: 1000,
    remainingToLive: 1090
  }
};

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-income',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-2026-11',
    pillar: 'income',
    name: 'Salaire',
    icon: '💵',
    color: '#16A34A',
    allocatedAmount: 3000,
    spentOrPaidAmount: 0,
    date: '2026-11-01T12:00:00.000Z',
    isRecurring: true,
    recurrenceFrequency: 'monthly',
    isPaid: true,
    order: 0
  },
  {
    id: 'env-rent',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-2026-11',
    pillar: 'fixed_charge',
    name: 'Loyer',
    icon: '🏠',
    color: '#4F46E5',
    allocatedAmount: 1200,
    spentOrPaidAmount: 0,
    date: '2026-11-02T12:00:00.000Z',
    isRecurring: true,
    recurrenceFrequency: 'monthly',
    isPaid: true,
    order: 0
  },
  {
    id: 'env-courses',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-2026-11',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#16A34A',
    allocatedAmount: 300,
    spentOrPaidAmount: 210,
    rolloverEnabled: false,
    rolloverAmount: 0,
    date: '2026-11-03T12:00:00.000Z',
    isRecurring: true,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-sorties',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-2026-11',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#EC4899',
    allocatedAmount: 200,
    spentOrPaidAmount: 200,
    rolloverEnabled: false,
    rolloverAmount: 0,
    date: '2026-11-04T12:00:00.000Z',
    isRecurring: true,
    isPaid: false,
    order: 1
  }
];

const sampleGoals: SavingsGoalItem[] = [
  {
    id: 'goal-vac',
    budgetId: 'budget-1',
    name: 'Vacances',
    icon: '✈️',
    color: '#3B82F6',
    targetAmount: 2000,
    initialAmount: 200,
    currentAmount: 500,
    order: 0
  }
];

const sampleAnalytics: PeriodAnalytics = {
  periodId: 'period-2026-11',
  budgetId: 'budget-1',
  budgetType: 'personal',
  cashFlow: {
    plannedIncome: 3000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 500,
    spentVariables: 410,
    plannedSavings: 300,
    remainingToLive: 1090
  },
  dailyBudget: {
    startDate: '2026-11-01T00:00:00.000Z',
    endDate: '2026-11-30T23:59:59.999Z',
    referenceDate: '2026-11-19T12:00:00.000Z',
    totalDays: 30,
    daysRemaining: 12,
    remainingToLive: 1090,
    dailyAmount: 90.83
  },
  allocation: {
    totalOutflows: 1910,
    plannedIncome: 3000,
    items: [
      { key: 'fixed', label: 'Fixe', color: '#8B5CF6', amount: 1200, percentage: 62.8, incomeSharePercentage: 40 },
      { key: 'variable', label: 'Variable', color: '#3B82F6', amount: 410, percentage: 21.5, incomeSharePercentage: 13.7 },
      { key: 'savings', label: 'Épargne', color: '#22C55E', amount: 300, percentage: 15.7, incomeSharePercentage: 10 }
    ]
  },
  zeroBased: {
    plannedIncome: 3000,
    totalAllocated: 2000,
    remainingToAllocate: 1000,
    isBalanced: false
  },
  memberBreakdown: []
};

afterEach(() => {
  sessionStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.clearAllMocks();
});

describe('Étape 28 — MonthClosingWizard & Clôture guidée (modes clair & sombre)', () => {
  it('parcourt les 3 étapes (Bilan, Surplus, Aperçu M+1), ajuste le mois suivant et soumet la clôture', async () => {
    const user = userEvent.setup();
    const onConfirmClose = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    document.documentElement.classList.add('dark');

    render(
      <MonthClosingWizard
        isOpen
        onClose={onClose}
        period={samplePeriod}
        envelopes={sampleEnvelopes}
        goals={sampleGoals}
        onConfirmClose={onConfirmClose}
      />
    );

    // Passer en mode détaillé (Étape 107 ouvre en mode Stories par défaut)
    const detailedBtn = screen.queryByRole('button', { name: /Mode détaillé/i });
    if (detailedBtn) {
      await user.click(detailedBtn);
    }

    // Étape 1 — Bilan du cycle
    const stepsNav = screen.getByRole('navigation', { name: 'Étapes de clôture du mois' });
    expect(stepsNav.querySelector('ol')).toHaveClass('dark:bg-slate-800/90');
    expect(screen.getByText('Enveloppes tenues')).toBeInTheDocument();
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => node?.tagName === 'P' && normalizeSpaces(node.textContent ?? '') === '90,00 €')
    ).toBeInTheDocument();
    expect(screen.getByText('10 %')).toBeInTheDocument();
    expect(screen.getAllByText('Tenue').length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: 'Suivant' }));

    // Étape 2 — Affectation des surplus (seule Courses a un surplus de +90 €)
    expect(screen.getByText(/Affecter le surplus de Courses/i)).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: 'Épargner' }));
    const goalSelect = screen.getByLabelText('Objectif cible pour Courses');
    expect(goalSelect).toHaveValue('goal-vac');

    // Retour arrière puis retour Étape 2 pour choisir Reporter
    await user.click(screen.getByRole('button', { name: 'Précédent' }));
    expect(screen.getByText('Enveloppes tenues')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Suivant' }));
    await user.click(screen.getByRole('radio', { name: 'Épargner' }));
    await user.click(screen.getByRole('button', { name: 'Suivant' }));

    // Étape 3 — Aperçu du mois suivant (Décembre 2026)
    expect(screen.getByText('Aperçu Décembre 2026')).toBeInTheDocument();

    // Ajuster le montant de Courses à 350 et exclure Loyer
    const coursesInput = screen.getByLabelText('Montant pour Courses');
    await user.clear(coursesInput);
    await user.type(coursesInput, '350');

    const rentCheckbox = screen.getByRole('checkbox', { name: /Loyer/i });
    await user.click(rentCheckbox);
    expect(rentCheckbox).not.toBeChecked();

    await user.click(screen.getByRole('button', { name: /Clôturer et ouvrir Décembre 2026/i }));

    expect(onConfirmClose).toHaveBeenCalledWith({
      envelopeDecisions: [
        {
          envelopeId: 'env-courses',
          action: 'transfer_to_goal',
          goalId: 'goal-vac'
        }
      ],
      nextMonthAdjustments: [
        { sourceEnvelopeId: 'env-income', allocatedAmount: 3000, include: true },
        { sourceEnvelopeId: 'env-rent', allocatedAmount: 1200, include: false },
        { sourceEnvelopeId: 'env-courses', allocatedAmount: 350, include: true },
        { sourceEnvelopeId: 'env-sorties', allocatedAmount: 200, include: true }
      ]
    });
  });

  it('gère les états sans surplus / sans objectif et affiche une erreur API en alerte', async () => {
    const failingClose = vi.fn().mockRejectedValue(new Error('Cette période budgétaire est déjà clôturée'));

    render(
      <MonthClosingWizard
        isOpen
        onClose={vi.fn()}
        period={samplePeriod}
        envelopes={[sampleEnvelopes[3]!]}
        goals={[]}
        onConfirmClose={failingClose}
      />
    );

    const detailedBtn = screen.queryByRole('button', { name: /Mode détaillé/i });
    if (detailedBtn) {
      fireEvent.click(detailedBtn);
    }

    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    expect(
      screen.getByText('Aucun surplus positif à répartir sur ce cycle.')
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    fireEvent.click(screen.getByRole('button', { name: /Clôturer et ouvrir Décembre 2026/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Cette période budgétaire est déjà clôturée'
    );
  });

  it('affiche l’entrée « Clôturer le mois », l’état clôturé et le badge PeriodSelector en modes clair et sombre', async () => {
    const user = userEvent.setup();
    const onOpenMonthClosing = vi.fn();

    document.documentElement.classList.add('dark');

    const { rerender } = render(
      <div>
        <PeriodSelector
          label="Novembre 2026"
          isClosed={false}
          onPrevious={vi.fn()}
          onNext={vi.fn()}
        />
        <MonthlyInsights
          analytics={sampleAnalytics}
          envelopes={sampleEnvelopes}
          onOpenMonthClosing={onOpenMonthClosing}
          budgetViewMode="advanced"
        />
      </div>
    );

    expect(screen.queryByText('Clôturé')).not.toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Outils/i }));
    const closeBtn = screen.getByRole('button', { name: 'Clôturer le mois' });
    await user.click(closeBtn);
    expect(onOpenMonthClosing).toHaveBeenCalledTimes(1);

    rerender(
      <div>
        <PeriodSelector
          label="Novembre 2026"
          isClosed
          onPrevious={vi.fn()}
          onNext={vi.fn()}
        />
        <MonthlyInsights
          analytics={sampleAnalytics}
          envelopes={sampleEnvelopes}
          isPeriodClosed
          periodClosedAt="2026-11-30T20:00:00.000Z"
          onOpenMonthClosing={onOpenMonthClosing}
          budgetViewMode="advanced"
        />
      </div>
    );

    expect(screen.getByText('Clôturé')).toHaveClass('dark:bg-emerald-950/60');
    expect(screen.getByText('Mois clôturé')).toBeInTheDocument();
    expect(screen.getByText(/Clôture enregistrée le 30 novembre 2026/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/monthComparator.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MonthComparatorSheet } from '../features/analytics/MonthComparatorSheet';
import * as periodService from '../services/period.service';
import type { PeriodWithEnvelopesResponse } from '../types/api.types';

function makePeriodResponse(
  year: number,
  month: number,
  income: number,
  fixed: number,
  coursesSpent: number,
  sortiesSpent: number
): PeriodWithEnvelopesResponse {
  const spentVariables = coursesSpent + sortiesSpent;
  return {
    status: 'ok',
    period: {
      id: `p-${year}-${month}`,
      budgetId: 'b1',
      year,
      month,
      label: `${month}/${year}`,
      startDate: `${year}-${String(month).padStart(2, '0')}-01`,
      endDate: `${year}-${String(month).padStart(2, '0')}-28`,
      summary: {
        plannedIncome: income,
        plannedFixedCharges: fixed,
        plannedEnvelopes: 600,
        plannedSavings: 400,
        spentVariables,
        remainingToAllocate: 0,
        remainingToLive: income - fixed - spentVariables - 400
      }
    },
    envelopes: [
      {
        id: `env-c-${year}-${month}`,
        budgetId: 'b1',
        budgetPeriodId: `p-${year}-${month}`,
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#3B82F6',
        allocatedAmount: 400,
        spentOrPaidAmount: coursesSpent,
        date: `${year}-${String(month).padStart(2, '0')}-01`,
        isRecurring: true,
        isPaid: false,
        order: 0
      },
      {
        id: `env-s-${year}-${month}`,
        budgetId: 'b1',
        budgetPeriodId: `p-${year}-${month}`,
        pillar: 'variable_envelope',
        name: 'Sorties',
        icon: '🍽️',
        color: '#EC4899',
        allocatedAmount: 200,
        spentOrPaidAmount: sortiesSpent,
        date: `${year}-${String(month).padStart(2, '0')}-01`,
        isRecurring: true,
        isPaid: false,
        order: 1
      }
    ]
  };
}

function renderWithQueryClient(ui: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Étape 113 — MonthComparatorSheet (Comparateur libre de 2 mois)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('charge Mois A et Mois B, calcule les écarts, filtre Hausses/Baisses et permet d’inverser ou changer de mois', async () => {
    const spy = vi
      .spyOn(periodService, 'getPeriodByMonth')
      .mockImplementation(async (_budgetId, year, month) => {
        if (year === 2026 && month === 12) {
          return makePeriodResponse(2026, 12, 3500, 1100, 310, 190);
        }
        if (year === 2026 && month === 11) {
          return makePeriodResponse(2026, 11, 3200, 1050, 420, 120);
        }
        return makePeriodResponse(year, month, 3000, 1000, 350, 100);
      });

    renderWithQueryClient(
      <MonthComparatorSheet
        isOpen
        onClose={vi.fn()}
        budgetId="b1"
        initialYear={2026}
        initialMonth={12}
      />
    );

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2026, 12);
      expect(spy).toHaveBeenCalledWith('b1', 2026, 11);
    });

    // Synthèse et enveloppes visibles
    expect(await screen.findByText('Courses')).toBeInTheDocument();
    expect(screen.getByText('Sorties')).toBeInTheDocument();

    // Filtre Hausses : Sorties (+70 €) reste, Courses (-110 €) est masquée
    fireEvent.click(screen.getByRole('button', { name: 'Hausses' }));
    expect(screen.getByText('Sorties')).toBeInTheDocument();
    expect(screen.queryByText('Courses')).not.toBeInTheDocument();

    // Filtre Baisses : Courses (-110 €) reste, Sorties est masquée
    fireEvent.click(screen.getByRole('button', { name: 'Baisses' }));
    expect(screen.getByText('Courses')).toBeInTheDocument();
    expect(screen.queryByText('Sorties')).not.toBeInTheDocument();

    // Raccourci An dernier -> charge décembre 2025
    fireEvent.click(screen.getByRole('button', { name: 'An dernier' }));
    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2025, 12);
    });

    // Inversion des 2 mois
    fireEvent.click(screen.getByRole('button', { name: /Inverser les deux mois/i }));
    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith('b1', 2025, 12);
    });
  });
});

```

---

## `frontend/src/__tests__/nativeFeelUx.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { BottomSheet } from '../components/ui/BottomSheet';
import { DonutSummaryCard } from '../components/ui/DonutChart';
import { RingGauge } from '../components/ui/RingGauge';

describe('Finitions UX « App Native » — Étape 86', () => {
  it('marque les montants de RingGauge et DonutSummaryCard avec data-sensitive-amount="true"', () => {
    const { container } = render(
      <div>
        <RingGauge value={420} max={500} label="Reste" />
        <DonutSummaryCard
          title="Revenus"
          total={2500}
          items={[{ id: '1', label: 'Salaire', amount: 2500, color: '#3B82F6' }]}
        />
      </div>
    );

    const sensitiveNodes = container.querySelectorAll('[data-sensitive-amount="true"]');
    expect(sensitiveNodes.length).toBeGreaterThanOrEqual(2);
  });

  it('affiche l’indicateur de chargement et aria-busy sur PeriodSelector quand isLoading=true', () => {
    const { container } = render(
      <PeriodSelector
        label="Novembre 2026"
        isLoading
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />
    );

    expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
    expect(screen.getByLabelText('Chargement de la période')).toBeInTheDocument();
  });

  it('rend le footer collant et la variante size="full" sur BottomSheet (Étape 137)', () => {
    const { container } = render(
      <BottomSheet
        isOpen
        onClose={vi.fn()}
        title="Comparer 2 mois"
        size="full"
        footer={<button type="button">Enregistrer</button>}
      >
        <p>Contenu analytique</p>
      </BottomSheet>
    );

    const dialog = container.querySelector('dialog');
    expect(dialog).toHaveAttribute('data-sheet-size', 'full');
    expect(dialog).toHaveClass('eparnio-sheet-full');
    expect(screen.getByTestId('bottom-sheet-footer')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/offlineSync.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OfflineBanner } from '../components/pwa/OfflineBanner';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import {
  clearOfflineQueue,
  enqueueOfflineAction,
  getOfflineQueue
} from '../utils/offlineQueue';

describe('Étape 15 & 157 — Mode Hors-Ligne, File résiliente & Conflits (PWA)', () => {
  beforeEach(() => {
    clearOfflineQueue();
    useAuthStore.setState({
      token: null,
      user: null,
      isAuthenticated: false,
      lastRecoveryKey: null
    });
    vi.restoreAllMocks();
    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true
    });
  });

  it('ne rend rien quand on est en ligne et sans action en attente', () => {
    const queryClient = new QueryClient();
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('affiche le bandeau hors-ligne et synchronise la file avec X-Idempotency-Key au retour du réseau', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    const action = enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      payload: { label: 'Pain', amount: 2.5 },
      label: 'Dépense Pain — 2,50 €'
    });

    Object.defineProperty(window.navigator, 'onLine', {
      value: false,
      configurable: true
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    act(() => {
      window.dispatchEvent(new Event('offline'));
    });

    expect(screen.getByText(/Mode hors-ligne — 1 action\(s\) en attente/i)).toBeInTheDocument();

    Object.defineProperty(window.navigator, 'onLine', {
      value: true,
      configurable: true
    });

    act(() => {
      window.dispatchEvent(new Event('online'));
    });

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledWith({
        method: 'POST',
        url: '/periods/p-1/transactions',
        data: { label: 'Pain', amount: 2.5 },
        headers: { 'X-Idempotency-Key': action.id }
      });
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('permet de déclencher la synchronisation manuellement via le bouton Synchroniser', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    enqueueOfflineAction({
      method: 'PATCH',
      url: '/periods/p-1/envelopes/e-1',
      payload: { isPaid: true }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /synchroniser/i }));

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(1);
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('isole la file par userId et la purge lors de clearSession', () => {
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      userId: 'user-a',
      label: 'Action A'
    });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-2/transactions',
      userId: 'user-b',
      label: 'Action B'
    });

    expect(getOfflineQueue('user-a')).toHaveLength(1);
    expect(getOfflineQueue('user-a')[0].label).toBe('Action A');
    expect(getOfflineQueue('user-b')).toHaveLength(1);

    useAuthStore.getState().clearSession();
    expect(getOfflineQueue()).toHaveLength(0);
  });

  it('ne bloque pas la file sur un conflit 423/409 (pas de head-of-line blocking) et permet de gérer le conflit dans le tiroir', async () => {
    const requestSpy = vi
      .spyOn(apiClient, 'request')
      .mockRejectedValueOnce({
        response: { status: 423, data: { message: 'Période clôturée' } }
      })
      .mockResolvedValueOnce({ data: {} });

    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-closed/transactions',
      payload: { label: 'Dépense bloquée', amount: 15 },
      label: 'Dépense bloquée — 15,00 €'
    });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-open/transactions',
      payload: { label: 'Dépense valide', amount: 8 },
      label: 'Dépense valide — 8,00 €'
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /synchroniser/i }));

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(2);
      const remaining = getOfflineQueue();
      expect(remaining).toHaveLength(1);
      expect(remaining[0].status).toBe('conflict');
      expect(remaining[0].httpStatus).toBe(423);
      expect(remaining[0].lastError).toBe('Période clôturée');
    });

    expect(screen.getByText(/1 conflit\(s\) de synchronisation/i)).toBeInTheDocument();

    // Ouvrir le tiroir OfflineQueueSheet et supprimer le conflit
    fireEvent.click(screen.getByRole('button', { name: /voir le détail de la file/i }));
    expect(screen.getByText('Dépense bloquée — 15,00 €')).toBeInTheDocument();
    expect(screen.getByText('Période clôturée')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /supprimer/i }));
    await waitFor(() => {
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });

  it('déclenche automatiquement la synchronisation lorsque le token JWT est restauré après un démarrage à froid', async () => {
    const requestSpy = vi.spyOn(apiClient, 'request').mockResolvedValue({ data: {} });
    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      userId: 'u-1',
      payload: { label: 'Café', amount: 3 }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    expect(requestSpy).not.toHaveBeenCalled();

    act(() => {
      useAuthStore.setState({
        token: 'restored-jwt-token',
        isAuthenticated: true,
        user: {
          id: 'u-1',
          email: 'test@eparnio.fr',
          displayName: 'Test',
          avatarEmoji: '🧑',
          hasCompletedOnboarding: true,
          preferences: {
            currency: 'EUR',
            budgetStartDay: 1,
            theme: 'light'
          }
        }
      });
    });

    await waitFor(() => {
      expect(requestSpy).toHaveBeenCalledTimes(1);
      expect(getOfflineQueue('u-1')).toHaveLength(0);
    });
  });

  it('empêche les exécutions concurrentes via le verrou anti-doublon', async () => {
    let resolveFirst!: (value: unknown) => void;
    const pendingPromise = new Promise((resolve) => {
      resolveFirst = resolve;
    });
    const requestSpy = vi.spyOn(apiClient, 'request').mockReturnValue(pendingPromise as never);

    enqueueOfflineAction({
      method: 'POST',
      url: '/periods/p-1/transactions',
      payload: { label: 'Unique', amount: 12 }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <OfflineBanner />
      </QueryClientProvider>
    );

    act(() => {
      window.dispatchEvent(new Event('online'));
      window.dispatchEvent(new Event('online'));
    });

    expect(requestSpy).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveFirst({ data: {} });
      await pendingPromise;
    });

    await waitFor(() => {
      expect(getOfflineQueue()).toHaveLength(0);
    });
  });
});

```

---

## `frontend/src/__tests__/onboardingActionable.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ActivationChecklistCard } from '../features/analytics/ActivationChecklistCard';
import { OnboardingWizard } from '../features/auth/OnboardingWizard';
import { useAuthStore } from '../store/useAuthStore';
import { GettingStartedMiniBar } from '../features/analytics/GettingStartedMiniBar';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import type { BudgetPeriodSummary } from '../types/budget.types';
import type { GettingStartedChecklistResult } from '../utils/progressiveDisclosure';

const EMPTY_SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 0,
  plannedFixedCharges: 0,
  plannedEnvelopes: 0,
  plannedSavings: 0,
  spentVariables: 0,
  remainingToAllocate: 0,
  remainingToLive: 0
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('Étape 100 — Premier Lancement & Onboarding Actionnable', () => {
  it('affiche GettingStartedMiniBar et navigue vers la prochaine étape non complétée', () => {
    const onNavigate = vi.fn();
    const onDismiss = vi.fn();
    const checklist: GettingStartedChecklistResult = {
      completedCount: 1,
      totalCount: 4,
      isComplete: false,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: false, targetTab: 'depenses' },
        { id: 'envelopes', done: false, targetTab: 'enveloppes' },
        { id: 'zero_based', done: false, targetTab: 'budget' }
      ]
    };

    render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={onNavigate}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText(/Premiers pas 1\/4/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Ajouter une charge fixe/i));
    expect(onNavigate).toHaveBeenCalledWith('depenses');

    fireEvent.click(screen.getByRole('button', { name: /Masquer les premiers pas/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('ne rend rien dans GettingStartedMiniBar lorsque la checklist est complète', () => {
    const checklist: GettingStartedChecklistResult = {
      completedCount: 4,
      totalCount: 4,
      isComplete: true,
      steps: [
        { id: 'income', done: true, targetTab: 'revenus' },
        { id: 'fixed_charge', done: true, targetTab: 'depenses' },
        { id: 'envelopes', done: true, targetTab: 'enveloppes' },
        { id: 'zero_based', done: true, targetTab: 'budget' }
      ]
    };

    const { container } = render(
      <GettingStartedMiniBar
        checklist={checklist}
        onNavigateToTab={vi.fn()}
        onDismiss={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('propose des chips 1-tap dans l’état vide de EnvelopesList', () => {
    const onAddEnvelope = vi.fn();
    const onAddEnvelopePreset = vi.fn();

    renderWithQuery(
      <EnvelopesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddEnvelope={onAddEnvelope}
        onAddEnvelopePreset={onAddEnvelopePreset}
        onSelectEnvelope={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Courses/i }));
    expect(onAddEnvelopePreset).toHaveBeenCalledWith({
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6'
    });
  });

  it('propose des chips 1-tap dans l’état vide de FixedChargesList', () => {
    const onAddFixedCharge = vi.fn();
    const onAddFixedChargePreset = vi.fn();

    renderWithQuery(
      <FixedChargesList
        items={[]}
        summary={EMPTY_SUMMARY}
        onAddFixedCharge={onAddFixedCharge}
        onAddFixedChargePreset={onAddFixedChargePreset}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Loyer/i }));
    expect(onAddFixedChargePreset).toHaveBeenCalledWith({
      name: 'Loyer',
      icon: '🏠',
      color: '#8B5CF6',
      isRecurring: true
    });
  });

  it('affiche une alerte rouge en cas de dépassement dans le simulateur étape 4 et permet un ajustement automatique', () => {
    renderWithQuery(<OnboardingWizard />);

    // Étape 1 -> 2 -> 3 -> 4
    fireEvent.click(screen.getByRole('button', { name: /découvrir les 4 piliers/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Suivant$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simuler mon 1er mois/i }));

    // Par défaut : 2000 revenus, 800 + 400 + 300 + 500 = 2000 (équilibré à 0 €)
    const groceriesInput = screen.getByLabelText(/Courses \(€\)/i);
    fireEvent.change(groceriesInput, { target: { value: '600' } });

    // Dépassement de 200 €
    expect(screen.getByRole('alert')).toHaveTextContent(/200,00 €/i);
    const validateBtn = screen.getByRole('button', { name: /Valider mon 0 €/i });
    expect(validateBtn).toBeDisabled();

    // Ajustement automatique en 1 clic
    fireEvent.click(screen.getByRole('button', { name: /Ajuster automatiquement/i }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(validateBtn).toBeEnabled();

    // Ajout d'une enveloppe personnalisée et sélection d'un objectif d'épargne
    fireEvent.click(screen.getByRole('button', { name: /Ajouter une enveloppe/i }));
    expect(screen.getByPlaceholderText(/Ex\. Transport/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vacances/i })).toBeInTheDocument();
  });

  it('adapte les montants et enveloppes selon le profil de démarrage choisi (Couple / Étudiant)', () => {
    renderWithQuery(<OnboardingWizard />);

    fireEvent.click(screen.getByRole('button', { name: /découvrir les 4 piliers/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Suivant$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simuler mon 1er mois/i }));

    // Profil Étudiant : pré-remplit 900 € de revenus + enveloppe Transports
    fireEvent.click(screen.getByRole('button', { name: /Étudiant/i }));
    expect(screen.getByDisplayValue('900')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Transports')).toBeInTheDocument();

    // Profil Couple : propose la création d'un budget commun lors de la célébration
    fireEvent.click(screen.getByRole('button', { name: /Couple/i }));
    expect(screen.getByDisplayValue('3200')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Valider mon 0 €/i }));
    expect(screen.getByText(/Créer un budget commun/i)).toBeInTheDocument();
  });

  it('affiche ActivationChecklistCard, coche automatiquement les étapes réalisées et peut être fermée', () => {
    window.localStorage.clear();
    const onNavigate = vi.fn();
    const onOpenQuickAdd = vi.fn();

    render(
      <ActivationChecklistCard
        envelopes={[
          {
            id: 'env-1',
            budgetId: 'b-1',
            budgetPeriodId: 'p-1',
            pillar: 'income',
            name: 'Salaire',
            icon: '💵',
            color: '#22C55E',
            allocatedAmount: 2000,
            spentOrPaidAmount: 2000,
            date: '2026-12-01',
            isRecurring: true,
            recurrenceFrequency: 'monthly',
            isPaid: true,
            rolloverAmount: 0,
            order: 0
          }
        ]}
        summary={{ plannedIncome: 2000, spentVariables: 0 }}
        onNavigateToTab={onNavigate}
        onOpenQuickAdd={onOpenQuickAdd}
      />
    );

    expect(screen.getByText(/Premiers pas · 1\/3/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Saisir ta 1re dépense/i }));
    expect(onOpenQuickAdd).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Fermer la checklist Premiers pas/i }));
    expect(screen.queryByText(/Premiers pas · 1\/3/i)).not.toBeInTheDocument();
  });

  it('affiche 4 étapes dans la barre de progression et sécurise la clé de récupération à l’étape 1', () => {
    useAuthStore.getState().setLastRecoveryKey('EPAR-1234-5678-ABCD');
    try {
      renderWithQuery(<OnboardingWizard />);

      // 4 étapes dans la barre de progression
      expect(screen.getByText(/4\. 1er mois/i)).toBeInTheDocument();

      // Bouton Suivant bloqué tant que la clé n'est pas confirmée
      const nextBtn = screen.getByRole('button', { name: /découvrir les 4 piliers/i });
      expect(nextBtn).toBeDisabled();

      // Cocher la case débloque le bouton Suivant
      fireEvent.click(screen.getByRole('checkbox', { name: /J’ai bien sauvegardé ma clé/i }));
      expect(nextBtn).toBeEnabled();
    } finally {
      useAuthStore.getState().setLastRecoveryKey(null);
    }
  });
});

```

---

## `frontend/src/__tests__/paceProjection.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  computePaceProjection,
  PaceProjectionCard
} from '../features/analytics/PaceProjectionCard';

describe('Étape 21 — Projection de Fin de Mois & Rythme de Dépense (Burn Rate)', () => {
  it('calcule correctement les 4 états de projection (healthy, warning, already_negative, no_data)', () => {
    const startDate = '2026-11-01T00:00:00.000Z';
    const today = new Date('2026-11-11T00:00:00.000Z'); // 11 jours écoulés

    // 1. no_data (0 € dépensé)
    expect(
      computePaceProjection({
        remainingToLive: 1000,
        spentVariables: 0,
        remainingDays: 19,
        startDate,
        today
      }).status
    ).toBe('no_data');

    // 2. already_negative
    expect(
      computePaceProjection({
        remainingToLive: -50,
        spentVariables: 400,
        remainingDays: 19,
        startDate,
        today
      }).status
    ).toBe('already_negative');

    // 3. warning : 550 € dépensés en 11 jours => 50 €/jour, reste 200 € => 4 jours (15 nov.)
    const warning = computePaceProjection({
      remainingToLive: 200,
      spentVariables: 550,
      remainingDays: 19,
      startDate,
      today
    });
    expect(warning.status).toBe('warning');
    expect(warning.burnRate).toBe(50);
    expect(warning.daysUntilNegative).toBe(4);

    // 4. healthy : 110 € dépensés en 11 jours => 10 €/jour, reste 500 € sur 19 jours => +310 €
    const healthy = computePaceProjection({
      remainingToLive: 500,
      spentVariables: 110,
      remainingDays: 19,
      startDate,
      today
    });
    expect(healthy.status).toBe('healthy');
    expect(healthy.burnRate).toBe(10);
    expect(healthy.projectedEndBalance).toBe(310);
  });

  it('affiche le message d’alerte avec la date de passage en négatif', () => {
    render(
      <PaceProjectionCard
        remainingToLive={200}
        spentVariables={550}
        remainingDays={19}
        startDate="2026-11-01T00:00:00.000Z"
        today={new Date('2026-11-11T00:00:00.000Z')}
      />
    );

    expect(screen.getByText('Projection de fin de mois')).toBeInTheDocument();
    expect(screen.getByText(/tu passeras en négatif à partir du/i)).toBeInTheDocument();
    expect(screen.getByText(/dans/i)).toBeInTheDocument();
    expect(screen.getByText(/4 jours/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/parseNaturalExpense.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { parseNaturalExpense } from '../utils/parseNaturalExpense';

const ENVELOPES = [
  { id: 'env-courses', name: 'Courses', icon: '🛒' },
  { id: 'env-resto', name: 'Restaurants', icon: '🍽️' },
  { id: 'env-transport', name: 'Transports', icon: '🚗' },
  { id: 'env-sante', name: 'Santé', icon: '💊' }
];

const SUGGESTIONS = [
  { label: 'Carrefour', envelopeName: 'Courses' },
  { label: 'TotalEnergies', envelopeName: 'Transports' }
];

const MEMBERS = [
  { userId: 'u1', displayName: 'Johann' },
  { userId: 'u2', displayName: 'Julie Martin' }
];

// Mercredi 25 novembre 2026
const REF_DATE = new Date(2026, 10, 25);

describe('Étape 50 — parseNaturalExpense (parsing 100 % local)', () => {
  it('extrait le montant parlé « 42 euros 50 », le libellé, l’enveloppe directe et la date « hier »', () => {
    const res = parseNaturalExpense('42 euros 50 chez Carrefour courses hier', {
      envelopes: ENVELOPES,
      referenceDate: REF_DATE
    });

    expect(res.amount).toBe(42.5);
    expect(res.label).toBe('Carrefour');
    expect(res.envelopeId).toBe('env-courses');
    expect(res.envelopeMatchedBy).toBe('direct');
    expect(res.date).toBe('2026-11-24');
    expect(res.dateLabel).toBe('Hier');
  });

  it('supporte les formats variés : virgule, point, 42€50, balles', () => {
    expect(
      parseNaturalExpense('12,90 € boulangerie', { envelopes: ENVELOPES }).amount
    ).toBe(12.9);
    expect(
      parseNaturalExpense('9.50 café', { envelopes: ENVELOPES }).amount
    ).toBe(9.5);
    expect(
      parseNaturalExpense('42€50 pharmacie santé', { envelopes: ENVELOPES })
    ).toMatchObject({
      amount: 42.5,
      label: 'Pharmacie',
      envelopeId: 'env-sante'
    });
    expect(
      parseNaturalExpense('15 balles resto', { envelopes: ENVELOPES })
    ).toMatchObject({
      amount: 15,
      envelopeId: 'env-resto'
    });
  });

  it('détecte l’enveloppe via le fallback sur l’historique suggestions quand elle n’est pas nommée', () => {
    const res = parseNaturalExpense('58,40 € Carrefour', {
      envelopes: ENVELOPES,
      suggestions: SUGGESTIONS
    });

    expect(res.amount).toBe(58.4);
    expect(res.label).toBe('Carrefour');
    expect(res.envelopeId).toBe('env-courses');
    expect(res.envelopeMatchedBy).toBe('suggestion');
  });

  it('extrait les #tags, avant-hier et le payeur en budget commun', () => {
    const res = parseNaturalExpense(
      '35 euros Pizzeria restaurants avant-hier payé par Julie #vacances #soiree',
      {
        envelopes: ENVELOPES,
        members: MEMBERS,
        isSharedBudget: true,
        referenceDate: REF_DATE
      }
    );

    expect(res.amount).toBe(35);
    expect(res.label).toBe('Pizzeria');
    expect(res.envelopeId).toBe('env-resto');
    expect(res.date).toBe('2026-11-23');
    expect(res.dateLabel).toBe('Avant-hier');
    expect(res.paidByUserId).toBe('u2');
    expect(res.paidByName).toBe('Julie Martin');
    expect(res.tags).toEqual(['vacances', 'soiree']);
  });

  it('gère proprement les entrées vides ou sans montant', () => {
    const empty = parseNaturalExpense('   ', { envelopes: ENVELOPES });
    expect(empty.amount).toBeUndefined();
    expect(empty.label).toBeUndefined();
    expect(empty.tags).toEqual([]);

    const noAmount = parseNaturalExpense('Boulangerie courses', { envelopes: ENVELOPES });
    expect(noAmount.amount).toBeUndefined();
    expect(noAmount.label).toBe('Boulangerie');
    expect(noAmount.envelopeId).toBe('env-courses');
  });
});

```

---

## `frontend/src/__tests__/parseReceiptText.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { parseReceiptText } from '../utils/parseReceiptText';

const REF_DATE = new Date('2026-11-26T12:00:00.000Z');

describe('parseReceiptText — Parseur de tickets de caisse français (Étape 61)', () => {
  it('extrait le montant TOTAL TTC, le marchand et la date sur un ticket de supermarché classique', () => {
    const raw = `
      CARREFOUR MARKET SAS
      12 RUE DE LA PAIX
      75002 PARIS
      SIRET 12345678900012
      24/11/2026 18:42
      PAIN COMPLET        2,10
      LAIT DEMI ECREME    1,45
      SOUS-TOTAL         38,50
      TVA 5.5%            2,01
      TOTAL TTC          42,80 EUR
      ESPECES            50,00
      RENDU               7,20
    `;

    const parsed = parseReceiptText(raw, REF_DATE);
    expect(parsed.amount).toBe(42.8);
    expect(parsed.merchant).toBe('Carrefour Market');
    expect(parsed.date).toBe('2026-11-24');
    expect(parsed.confidence).toBe('high');
  });

  it('gère les erreurs OCR classiques (O -> 0, espace avant centimes) et NET A PAYER', () => {
    const raw = `
      BISTROT DU COIN
      NET A PAYER : 28, 5O €
      15 nov. 2026
    `;

    const parsed = parseReceiptText(raw, REF_DATE);
    expect(parsed.amount).toBe(28.5);
    expect(parsed.merchant).toBe('Bistrot Du Coin');
    expect(parsed.date).toBe('2026-11-15');
    expect(parsed.confidence).toBe('high');
  });

  it('retombe sur le montant le plus élevé sans mot-clé TOTAL et expose les montants candidats', () => {
    const raw = `
      BOULANGERIE PAUL
      12/11/26
      BAGUETTE       1,30
      CROISSANT      1,50
      FORMULE MIDI   9,90
    `;

    const parsed = parseReceiptText(raw, REF_DATE);
    expect(parsed.amount).toBe(9.9);
    expect(parsed.candidateAmounts).toContain(9.9);
    expect(parsed.candidateAmounts.length).toBeGreaterThanOrEqual(2);
    expect(parsed.date).toBe('2026-11-12');
    expect(parsed.confidence).toBe('medium');
  });

  it('retourne confidence low et valeurs nulles sur un texte vide ou illisible', () => {
    const parsed = parseReceiptText('   \n  ', REF_DATE);
    expect(parsed.amount).toBeNull();
    expect(parsed.candidateAmounts).toEqual([]);
    expect(parsed.merchant).toBeNull();
    expect(parsed.date).toBeNull();
    expect(parsed.confidence).toBe('low');
  });
});

```

---

## `frontend/src/__tests__/payeeRules.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PayeeRulesSheet } from '../features/budget/rules/PayeeRulesSheet';
import { apiClient } from '../services/api';
import {
  applyPayeeRules,
  extractSuggestedPattern,
  type PayeeRule
} from '../utils/applyPayeeRules';

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('Payee Rules — Moteur pur & UI (Étape 54)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('évalue les règles par ordre de priorité, gère accents NFD, autoExcludeFromImport et extractSuggestedPattern', () => {
    expect(extractSuggestedPattern('CB MONOPRIX 14/11 75011')).toBe('MONOPRIX');
    expect(extractSuggestedPattern('PRLV SEPA NETFLIX')).toBe('NETFLIX');

    const rules: PayeeRule[] = [
      {
        id: 'r1',
        budgetId: 'b1',
        pattern: 'virement interne',
        matchType: 'contains',
        transactionType: 'all',
        addTags: [],
        autoExcludeFromImport: true,
        isActive: true,
        order: 0
      },
      {
        id: 'r2',
        budgetId: 'b1',
        pattern: 'carrefour',
        matchType: 'contains',
        transactionType: 'expense',
        targetEnvelopeName: 'Courses',
        renameLabel: 'Carrefour',
        addTags: ['alimentation'],
        autoExcludeFromImport: false,
        isActive: true,
        order: 1
      }
    ];

    const envelopes = [{ id: 'env-1', name: 'Coursés' }];

    const matchCarrefour = applyPayeeRules('CB CARREFOUR MARKET 12/05', 'expense', rules, envelopes);
    expect(matchCarrefour?.resolvedEnvelopeId).toBe('env-1');
    expect(matchCarrefour?.renameLabel).toBe('Carrefour');
    expect(matchCarrefour?.addTags).toEqual(['alimentation']);
    expect(matchCarrefour?.autoExcludeFromImport).toBe(false);

    const matchExclude = applyPayeeRules('VIREMENT INTERNE LIVRET A', 'expense', rules, envelopes);
    expect(matchExclude?.autoExcludeFromImport).toBe(true);
  });

  it('évalue les critères de montant seuls ou combinés au libellé (exact, min, between)', () => {
    const rules: PayeeRule[] = [
      {
        id: 'r-netflix',
        budgetId: 'b1',
        pattern: '',
        matchType: 'contains',
        transactionType: 'expense',
        amountCondition: 'exact',
        amountMin: 15.99,
        targetEnvelopeName: 'Abonnements',
        addTags: [],
        autoExcludeFromImport: false,
        isActive: true,
        order: 0
      },
      {
        id: 'r-big-groceries',
        budgetId: 'b1',
        pattern: 'CARREFOUR',
        matchType: 'contains',
        transactionType: 'expense',
        amountCondition: 'min',
        amountMin: 50,
        targetEnvelopeName: 'Grosses courses',
        addTags: [],
        autoExcludeFromImport: false,
        isActive: true,
        order: 1
      }
    ];

    const envelopes = [
      { id: 'env-sub', name: 'Abonnements' },
      { id: 'env-big', name: 'Grosses courses' }
    ];

    // Montant exact seul (sans libellé requis)
    const matchExact = applyPayeeRules('PRLV INCONNU', 'expense', rules, envelopes, 15.99);
    expect(matchExact?.resolvedEnvelopeId).toBe('env-sub');

    // Libellé + montant >= 50 €
    expect(applyPayeeRules('CB CARREFOUR', 'expense', rules, envelopes, 20)).toBeNull();
    const matchCombined = applyPayeeRules('CB CARREFOUR', 'expense', rules, envelopes, 75.5);
    expect(matchCombined?.resolvedEnvelopeId).toBe('env-big');
  });

  it('affiche les règles, permet de tester un libellé en direct et de créer une nouvelle règle', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: {
        status: 'ok',
        rules: [
          {
            id: 'r1',
            budgetId: 'b1',
            pattern: 'CARREFOUR',
            matchType: 'contains',
            transactionType: 'all',
            targetEnvelopeName: 'Courses',
            renameLabel: 'Carrefour',
            addTags: ['alimentation'],
            autoExcludeFromImport: false,
            isActive: true,
            order: 0
          }
        ]
      }
    });

    const postSpy = vi.spyOn(apiClient, 'post').mockResolvedValueOnce({
      data: {
        status: 'ok',
        rule: {
          id: 'r2',
          budgetId: 'b1',
          pattern: 'NETFLIX',
          matchType: 'contains',
          transactionType: 'all',
          targetEnvelopeName: 'Loisirs',
          addTags: [],
          autoExcludeFromImport: false,
          isActive: true,
          order: 1
        }
      }
    });

    renderWithQueryClient(<PayeeRulesSheet isOpen={true} onClose={vi.fn()} budgetId="b1" />);

    await waitFor(() => {
      expect(screen.getByText(/« CARREFOUR »/)).toBeInTheDocument();
    });

    // Testeur en direct (libellé + montant)
    fireEvent.change(screen.getByPlaceholderText(/CB MONOPRIX|Ex\./i), {
      target: { value: 'CB CARREFOUR MARKET' }
    });
    expect(screen.getByText(/✓.*Courses/i)).toBeInTheDocument();

    // Création d'une règle
    fireEvent.click(screen.getByRole('button', { name: /Nouvelle règle/i }));
    fireEvent.change(screen.getByPlaceholderText(/Libellé \(ex\. Carrefour/i), {
      target: { value: 'NETFLIX' }
    });
    fireEvent.change(screen.getByPlaceholderText(/Courses|Enveloppe|budgetToolsDomain/i), {
      target: { value: 'Courses' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith(
        '/budgets/b1/payee-rules',
        expect.objectContaining({ pattern: 'NETFLIX', targetEnvelopeName: 'Courses' })
      );
    });
  });
});

```

---

## `frontend/src/__tests__/privacyMode.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { usePrivacyMode } from '../hooks/usePrivacyMode';

function PrivacyHarness() {
  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();
  return (
    <TopHeader
      firstName="Alex"
      isPrivacyMode={isPrivacyMode}
      onTogglePrivacyMode={togglePrivacyMode}
    />
  );
}

describe('Mode Discret / Confidentialité — Étape 81', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('privacy-mode');
  });

  it('bascule la classe privacy-mode, aria-pressed et persiste dans localStorage', () => {
    render(<PrivacyHarness />);

    const btn = screen.getByRole('button', { name: 'Masquer les montants' });
    expect(btn).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(false);

    fireEvent.click(btn);

    const activeBtn = screen.getByRole('button', { name: 'Afficher les montants' });
    expect(activeBtn).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(true);
    expect(localStorage.getItem('eparnio_privacy_mode')).toBe('true');
  });

  it('supporte le raccourci clavier Alt + H hors champ de saisie', () => {
    render(<PrivacyHarness />);

    fireEvent.keyDown(window, { key: 'h', altKey: true });
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(true);

    fireEvent.keyDown(window, { key: 'h', altKey: true });
    expect(document.documentElement.classList.contains('privacy-mode')).toBe(false);
  });
});

```

---

## `frontend/src/__tests__/progressiveDisclosure.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContextualNudgeBanner } from '../features/analytics/ContextualNudgeBanner';
import { resolveDashboardLayout } from '../features/analytics/dashboardWidgets';
import { GettingStartedCard } from '../features/analytics/GettingStartedCard';
import { CreationFormModal } from '../features/budget/CreationFormModal';
import type { EnvelopeItem } from '../types/budget.types';
import {
  computeGettingStartedChecklist,
  dismissChecklist,
  dismissNudge,
  loadProgressiveDisclosureState,
  PROGRESSIVE_DISCLOSURE_STORAGE_KEY,
  selectContextualNudge,
  selectTopBudgetBanner
} from '../utils/progressiveDisclosure';

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 300,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    date: '2026-12-01',
    order: 0,
    ...overrides
  };
}

describe('Étape 98 — Dévoilement progressif (Progressive Disclosure)', () => {
  beforeEach(() => {
    window.localStorage.removeItem(PROGRESSIVE_DISCLOSURE_STORAGE_KEY);
  });

  it('calcule correctement la checklist Premiers pas (0/4 → 4/4)', () => {
    const empty = computeGettingStartedChecklist({
      envelopes: [],
      variableEnvelopes: [],
      summary: { plannedIncome: 0, remainingToAllocate: 0 }
    });
    expect(empty.completedCount).toBe(0);
    expect(empty.isComplete).toBe(false);

    const partial = computeGettingStartedChecklist({
      envelopes: [
        makeEnvelope({ id: 'inc-1', pillar: 'income', allocatedAmount: 2500 }),
        makeEnvelope({ id: 'fix-1', pillar: 'fixed_charge', allocatedAmount: 900 })
      ],
      variableEnvelopes: [makeEnvelope({ id: 'var-1' })],
      summary: { plannedIncome: 2500, remainingToAllocate: 1300 }
    });
    expect(partial.completedCount).toBe(2);
    expect(partial.isComplete).toBe(false);

    const full = computeGettingStartedChecklist({
      envelopes: [
        makeEnvelope({ id: 'inc-1', pillar: 'income', allocatedAmount: 2500 }),
        makeEnvelope({ id: 'fix-1', pillar: 'fixed_charge', allocatedAmount: 900 })
      ],
      variableEnvelopes: [
        makeEnvelope({ id: 'var-1', allocatedAmount: 800 }),
        makeEnvelope({ id: 'var-2', allocatedAmount: 800 })
      ],
      summary: { plannedIncome: 2500, remainingToAllocate: 0 }
    });
    expect(full.completedCount).toBe(4);
    expect(full.isComplete).toBe(true);
  });

  it('sélectionne au maximum 1 nudge par priorité et respecte les nudges ignorés', () => {
    expect(
      selectContextualNudge({
        trendsCount: 4,
        remainingDays: 1,
        isPeriodClosed: false,
        totalVariableSpent: 200,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBe('month_closing');

    expect(
      selectContextualNudge({
        trendsCount: 4,
        remainingDays: 1,
        isPeriodClosed: false,
        totalVariableSpent: 200,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: ['month_closing']
      })
    ).toBe('pilotage_preset');

    expect(
      selectContextualNudge({
        trendsCount: 1,
        remainingDays: 15,
        isPeriodClosed: false,
        totalVariableSpent: 50,
        hasQuickTemplates: false,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBe('quick_templates');

    expect(
      selectContextualNudge({
        trendsCount: 1,
        remainingDays: 15,
        isPeriodClosed: false,
        totalVariableSpent: 50,
        hasQuickTemplates: true,
        budgetViewMode: 'essential',
        dismissedIds: []
      })
    ).toBeNull();
  });

  it('persiste les dismissals dans localStorage', () => {
    dismissChecklist();
    dismissNudge('pilotage_preset');
    const state = loadProgressiveDisclosureState();
    expect(state.checklistDismissed).toBe(true);
    expect(state.dismissedNudges).toContain('pilotage_preset');
  });

  it('masque Calendrier et Patrimoine par défaut en mode Essentiel sans disposition personnalisée', () => {
    const essential = resolveDashboardLayout(undefined, 'essential');
    expect(essential.hiddenSubViews).toEqual(['calendrier', 'patrimoine']);

    const advanced = resolveDashboardLayout(undefined, 'advanced');
    expect(advanced.hiddenSubViews).toEqual([]);
  });

  it('affiche GettingStartedCard, redirige au clic et se masque sur X', () => {
    const onNavigate = vi.fn();
    const onDismiss = vi.fn();
    const checklist = computeGettingStartedChecklist({
      envelopes: [],
      variableEnvelopes: [],
      summary: { plannedIncome: 0, remainingToAllocate: 0 }
    });

    render(
      <GettingStartedCard
        checklist={checklist}
        onNavigateToTab={onNavigate}
        onDismiss={onDismiss}
      />
    );

    expect(screen.getByText('Premiers pas')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Ajouter ton premier revenu'));
    expect(onNavigate).toHaveBeenCalledWith('revenus');

    fireEvent.click(screen.getByRole('button', { name: /Masquer les premiers pas/i }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('affiche ContextualNudgeBanner et déclenche CTA ou fermeture', () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();

    render(
      <ContextualNudgeBanner
        nudgeId="pilotage_preset"
        onAction={onAction}
        onDismiss={onDismiss}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Activer Pilotage/i }));
    expect(onAction).toHaveBeenCalledWith('pilotage_preset');

    fireEvent.click(screen.getByRole('button', { name: /Ignorer cette astuce/i }));
    expect(onDismiss).toHaveBeenCalledWith('pilotage_preset');
  });

  it('replie les Options avancées (rollover) par défaut en création dans CreationFormModal et les ouvre en édition si actives', () => {
    const { rerender } = render(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        onClose={vi.fn()}
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />
    );

    const toggleBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    rerender(
      <CreationFormModal
        isOpen
        pillar="variable_envelope"
        currentRemainingToAllocate={500}
        initialItem={makeEnvelope({ rolloverEnabled: true, rolloverMode: 'both' })}
        onClose={vi.fn()}
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />
    );

    expect(screen.getByRole('button', { name: /Options avancées/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('arbitre un seul bandeau prioritaire (slot unique) dans selectTopBudgetBanner', () => {
    expect(
      selectTopBudgetBanner({
        isPeriodClosed: true,
        showGettingStarted: true,
        hasAnomalies: true,
        activeNudge: 'month_closing'
      })
    ).toBe('period_closed');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: true,
        hasAnomalies: true,
        activeNudge: 'pilotage_preset'
      })
    ).toBe('getting_started');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: true,
        activeNudge: 'pilotage_preset'
      })
    ).toBe('anomalies');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: false,
        activeNudge: 'quick_templates'
      })
    ).toBe('contextual_nudge');

    expect(
      selectTopBudgetBanner({
        isPeriodClosed: false,
        showGettingStarted: false,
        hasAnomalies: false,
        activeNudge: null
      })
    ).toBeNull();
  });
});

```

---

## `frontend/src/__tests__/pwaDiagnostics.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PwaDiagnosticsSheet } from '../components/pwa/PwaDiagnosticsSheet';
import {
  buildAnonymizedDiagnosticReport,
  collectPwaDiagnostics,
  formatBytes,
  LAST_SYNC_STORAGE_KEY,
  recordLastSyncTimestamp,
  refreshAppCacheSafely
} from '../utils/pwaDiagnostics';

describe('Diagnostics & Stockage PWA (pwaDiagnostics)', () => {
  afterEach(() => {
    window.localStorage.removeItem(LAST_SYNC_STORAGE_KEY);
    vi.restoreAllMocks();
  });

  it('formate correctement les tailles en octets, Ko, Mo et Go', () => {
    expect(formatBytes(null)).toBe('—');
    expect(formatBytes(512)).toBe('512 o');
    expect(formatBytes(2048)).toBe('2,0 Ko');
    expect(formatBytes(4.5 * 1024 * 1024)).toBe('4,5 Mo');
    expect(formatBytes(2.25 * 1024 * 1024 * 1024)).toBe('2,25 Go');
  });

  it('collecte les diagnostics de stockage, SW et dernière synchro et génère un rapport anonymisé', async () => {
    recordLastSyncTimestamp('2026-12-10T12:30:00.000Z');
    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: {
        estimate: vi.fn().mockResolvedValue({
          usage: 5 * 1024 * 1024,
          quota: 100 * 1024 * 1024,
          usageDetails: { indexedDB: 3 * 1024 * 1024, caches: 2 * 1024 * 1024 }
        }),
        persisted: vi.fn().mockResolvedValue(true)
      }
    });

    const snapshot = await collectPwaDiagnostics({
      isOnline: true,
      pendingCount: 2,
      conflictCount: 0
    });

    expect(snapshot.storage.supported).toBe(true);
    expect(snapshot.storage.percentUsed).toBe(5);
    expect(snapshot.storage.indexedDbBytes).toBe(3 * 1024 * 1024);
    expect(snapshot.storage.persisted).toBe(true);
    expect(snapshot.lastSyncedAt).toBe('2026-12-10T12:30:00.000Z');
    expect(snapshot.pendingCount).toBe(2);

    const report = JSON.parse(buildAnonymizedDiagnosticReport(snapshot));
    expect(report.app).toBe('Eparnio');
    expect(report.offlineQueue.pendingCount).toBe(2);
  });

  it('vide uniquement Cache Storage et le cache mémoire sans toucher à localStorage', async () => {
    window.localStorage.setItem('eparnio_keep_me', 'ok');
    const deleteSpy = vi.fn().mockResolvedValue(true);
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: {
        keys: vi.fn().mockResolvedValue(['workbox-precache-v2', 'runtime-cache']),
        delete: deleteSpy
      }
    });
    const clearQueryCache = vi.fn();

    const deleted = await refreshAppCacheSafely(clearQueryCache);

    expect(deleted).toBe(2);
    expect(deleteSpy).toHaveBeenCalledTimes(2);
    expect(clearQueryCache).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem('eparnio_keep_me')).toBe('ok');
    window.localStorage.removeItem('eparnio_keep_me');
  });

  it('affiche PwaDiagnosticsSheet et permet de rafraîchir le cache applicatif', async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: {
        keys: vi.fn().mockResolvedValue(['assets-v1']),
        delete: vi.fn().mockResolvedValue(true)
      }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <PwaDiagnosticsSheet isOpen onClose={() => {}} />
      </QueryClientProvider>
    );

    expect(screen.getByText('Diagnostics & Stockage')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/Service Worker & PWA/i)).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole('button', { name: /Rafraîchir le cache applicatif/i })
    );

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Vos données sont intactes/i);
    });
  });
});

```

---

## `frontend/src/__tests__/pwaInstall.test.tsx`

```tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PwaInstallBanner } from '../components/pwa/PwaInstallBanner';

describe('Étape 11 — Installation PWA sur Mobile (PwaInstallBanner & usePwaInstall)', () => {
  const originalUserAgent = navigator.userAgent;

  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value: originalUserAgent,
      configurable: true
    });
  });

  it('ne rend rien par défaut sur desktop sans événement beforeinstallprompt', () => {
    const { container } = render(<PwaInstallBanner />);
    expect(container).toBeEmptyDOMElement();
  });

  it('affiche le bouton Installer sur Android/Chrome quand beforeinstallprompt est déclenché', async () => {
    render(<PwaInstallBanner />);

    const promptMock = vi.fn().mockResolvedValue(undefined);
    const installEvent = new Event('beforeinstallprompt') as Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
    };
    installEvent.prompt = promptMock;
    installEvent.userChoice = Promise.resolve({ outcome: 'accepted', platform: 'web' });

    act(() => {
      window.dispatchEvent(installEvent);
    });

    expect(screen.getByText('Installer Eparnio')).toBeInTheDocument();
    const installButton = screen.getByRole('button', { name: /installer/i });
    await act(async () => {
      fireEvent.click(installButton);
    });

    expect(promptMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Installer Eparnio')).not.toBeInTheDocument();
  });

  it('affiche le guide iOS Safari quand le navigateur est Safari sur iPhone', () => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      configurable: true
    });

    render(<PwaInstallBanner />);
    expect(screen.getByText('Installer Eparnio')).toBeInTheDocument();
    expect(screen.getByText(/Sur l’écran d’accueil/i)).toBeInTheDocument();
  });

  it('masque le bandeau et mémorise la fermeture dans localStorage', () => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      configurable: true
    });

    render(<PwaInstallBanner />);
    fireEvent.click(screen.getByRole('button', { name: /fermer la suggestion/i }));

    expect(screen.queryByText('Installer Eparnio')).not.toBeInTheDocument();
    expect(window.localStorage.getItem('eparnio-pwa-install-dismissed')).toBe('true');
  });
});

```

---

## `frontend/src/__tests__/quickAddAndCalculator.test.tsx`

```tsx
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import {
  evaluateArithmeticExpression,
  NumericKeypad
} from '../components/ui/NumericKeypad';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPES = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    allocatedAmount: 300,
    rolloverAmount: 50,
    spentOrPaidAmount: 100,
    icon: '🛒',
    color: '#22C55E',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Sorties',
    allocatedAmount: 120,
    rolloverAmount: 0,
    spentOrPaidAmount: 20,
    icon: '🍕',
    color: '#F59E0B',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  }
] as unknown as EnvelopeItem[];

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.classList.remove('dark');
});

describe('Étape 31 — Calculatrice intégrée, FAB 2 actions & QuickAddExpenseSheet', () => {
  it('évalue les expressions arithmétiques de façon sécurisée (+, −, ×, ÷, arrondis, div/0)', () => {
    expect(evaluateArithmeticExpression('12 + 8')).toBe(20);
    expect(evaluateArithmeticExpression('10 + 2 × 5')).toBe(20);
    expect(evaluateArithmeticExpression('50 − 12,5')).toBe(37.5);
    expect(evaluateArithmeticExpression('10 ÷ 3')).toBe(3.33);
    expect(evaluateArithmeticExpression('10 ÷ 0')).toBeNull();
    expect(evaluateArithmeticExpression('5 − 20')).toBe(0);
  });

  it('calcule une expression dans NumericKeypad en mode sombre', () => {
    document.documentElement.classList.add('dark');

    function Wrapper() {
      const [val, setVal] = useState('');
      return (
        <div>
          <span data-testid="amount-display">{val || '0'}</span>
          <NumericKeypad value={val} onChange={setVal} />
        </div>
      );
    }

    render(<Wrapper />);

    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Opérateur +' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 8' }));
    fireEvent.click(screen.getByRole('button', { name: 'Opérateur =' }));

    expect(screen.getByTestId('amount-display')).toHaveTextContent('20');
  });

  it('déploie le mini-menu à 2 actions sur QuickAddButton', () => {
    const onExpense = vi.fn();
    const onEnvelope = vi.fn();

    render(
      <QuickAddButton
        onClick={vi.fn()}
        ariaLabel="Actions Enveloppes"
        menuActions={[
          { label: 'Ajouter une dépense', primary: true, onClick: onExpense },
          { label: 'Nouvelle enveloppe', onClick: onEnvelope }
        ]}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Actions Enveloppes' }));
    expect(screen.getByRole('menuitem', { name: /Ajouter une dépense/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Nouvelle enveloppe/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: /Ajouter une dépense/i }));
    expect(onExpense).toHaveBeenCalledTimes(1);
  });

  it('déploie le menu radial à 3 raccourcis sur appui long du QuickAddButton', () => {
    vi.useFakeTimers();
    try {
      const onMain = vi.fn();
      const onVoice = vi.fn();
      const onScan = vi.fn();
      const onTransfer = vi.fn();

      render(
        <QuickAddButton
          onClick={onMain}
          ariaLabel="Ajouter une dépense"
          radialActions={[
            { id: 'voice', label: 'Dicter', icon: <span>M</span>, onClick: onVoice },
            { id: 'scan', label: 'Scanner', icon: <span>S</span>, onClick: onScan },
            { id: 'transfer', label: 'Transférer', icon: <span>T</span>, onClick: onTransfer }
          ]}
        />
      );

      const fab = screen.getByRole('button', { name: 'Ajouter une dépense' });

      // Appui long -> ouvre l'arc radial sans déclencher onMain
      fireEvent.pointerDown(fab, { pointerType: 'touch' });
      act(() => {
        vi.advanceTimersByTime(400);
      });
      fireEvent.pointerUp(fab);
      fireEvent.click(fab);

      expect(onMain).not.toHaveBeenCalled();
      expect(screen.getByRole('menuitem', { name: /Dicter/i })).toBeInTheDocument();
      expect(screen.getByRole('menuitem', { name: /Scanner/i })).toBeInTheDocument();
      expect(screen.getByRole('menuitem', { name: /Transférer/i })).toBeInTheDocument();

      fireEvent.click(screen.getByRole('menuitem', { name: /Dicter/i }));
      expect(onVoice).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('menuitem', { name: /Dicter/i })).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('affiche les chips pastel avec restant live (incluant rollover) et soumet dans QuickAddExpenseSheet', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={onClose}
        envelopes={ENVELOPES}
        onSubmit={onSubmit}
      />
    );

    // Courses : 300 + 50 (rollover) - 100 = 250 €
    expect(screen.getByTestId('live-remaining-in-envelope')).toHaveTextContent(/250,00\s*€/);

    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 5' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));
    expect(screen.getByTestId('live-remaining-in-envelope')).toHaveTextContent(/200,00\s*€/);

    fireEvent.change(screen.getByLabelText(/Nom/i), {
      target: { value: 'Super U' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Ajouter/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          envelopeId: 'env-1',
          amount: 50,
          label: 'Super U',
          type: 'expense'
        })
      );
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});

```

---

## `frontend/src/__tests__/quickAddCaptureMode.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  ExpenseLabelSection,
  type ExpenseLabelSectionProps
} from '../features/transactions/add-expense/ExpenseLabelSection';

function buildProps(overrides: Partial<ExpenseLabelSectionProps> = {}): ExpenseLabelSectionProps {
  return {
    isSheetOpen: true,
    initialCaptureMode: null,
    label: '',
    onChangeLabel: vi.fn(),
    onFocusLabel: vi.fn(),
    isEditing: false,
    isRefund: false,
    isSubmitting: false,
    receiptScanner: {
      isScanning: false,
      progress: 0,
      error: null,
      lastResult: null,
      cancelScan: vi.fn()
    },
    onReceiptFileChange: vi.fn(),
    onSelectCandidateAmount: vi.fn(),
    speech: {
      isSupported: true,
      isListening: false,
      error: null,
      startListening: vi.fn(),
      stopListening: vi.fn()
    },
    suggestions: [],
    onSelectSuggestion: vi.fn(),
    ...overrides
  };
}

describe('ExpenseLabelSection — initialCaptureMode (Étape 174)', () => {
  it('déclenche startListening une seule fois à l’ouverture en mode voice et réarme après fermeture', () => {
    const startListening = vi.fn();
    const baseProps = buildProps({
      initialCaptureMode: 'voice',
      speech: {
        isSupported: true,
        isListening: false,
        error: null,
        startListening,
        stopListening: vi.fn()
      }
    });

    const { rerender } = render(<ExpenseLabelSection {...baseProps} />);
    expect(startListening).toHaveBeenCalledTimes(1);

    // Un re-rendu tant que le tiroir reste ouvert ne relance pas la dictée
    rerender(<ExpenseLabelSection {...baseProps} label="Courses" />);
    expect(startListening).toHaveBeenCalledTimes(1);

    // Fermeture puis réouverture : le déclenchement est réarmé
    rerender(<ExpenseLabelSection {...baseProps} isSheetOpen={false} />);
    rerender(<ExpenseLabelSection {...baseProps} isSheetOpen={true} />);
    expect(startListening).toHaveBeenCalledTimes(2);
  });

  it('affiche un message discret si la dictée vocale n’est pas supportée en mode voice', () => {
    const props = buildProps({
      initialCaptureMode: 'voice',
      speech: {
        isSupported: false,
        isListening: false,
        error: null,
        startListening: vi.fn(),
        stopListening: vi.fn()
      }
    });

    render(<ExpenseLabelSection {...props} />);
    expect(screen.getByRole('status')).toHaveTextContent(
      'La dictée vocale n’est pas disponible sur ce navigateur.'
    );
  });

  it('déclenche le sélecteur de fichier OCR une seule fois à l’ouverture en mode scan', () => {
    const clickSpy = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {});
    const props = buildProps({ initialCaptureMode: 'scan' });

    const { rerender } = render(<ExpenseLabelSection {...props} />);
    expect(clickSpy).toHaveBeenCalledTimes(1);

    rerender(<ExpenseLabelSection {...props} label="Boulangerie" />);
    expect(clickSpy).toHaveBeenCalledTimes(1);

    clickSpy.mockRestore();
  });
});

```

---

## `frontend/src/__tests__/quickAddDeepLink.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApplePayShortcutGuideSheet } from '../features/budget/ApplePayShortcutGuideSheet';
import {
  consumePendingQuickAddPrefill,
  parseQuickAddUrlParams,
  savePendingQuickAddPrefill
} from '../utils/quickAddDeepLink';

describe('Deep-Link Quick-Add & Apple Pay Guide (Étape 55)', () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('parse le mode structuré Apple Pay / Raccourcis (amount virgule/point, label, envelope, tags)', () => {
    const res = parseQuickAddUrlParams(
      '/quick-add',
      '?amount=12,50€&label=Boulangerie&envelope=Courses&date=2026-11-26&tags=pain,matin'
    );
    expect(res).toEqual({
      source: 'deep_link',
      amount: 12.5,
      label: 'Boulangerie',
      envelopeName: 'Courses',
      date: '2026-11-26',
      tags: ['pain', 'matin']
    });
  });

  it('parse le mode texte libre Web Share Target via parseNaturalExpense', () => {
    const res = parseQuickAddUrlParams(
      '/quick-add',
      '?text=Paiement+18,40+euros+Carrefour+%23alimentation'
    );
    expect(res?.source).toBe('share_target');
    expect(res?.amount).toBe(18.4);
    expect(res?.tags).toContain('alimentation');
  });

  it('retourne null hors /quick-add et gère le raccourci vide + sessionStorage', () => {
    expect(parseQuickAddUrlParams('/other', '?amount=10')).toBeNull();

    const shortcut = parseQuickAddUrlParams('/quick-add', '');
    expect(shortcut).toEqual({ source: 'shortcut' });

    savePendingQuickAddPrefill({ source: 'deep_link', amount: 42, label: 'Test' });
    expect(consumePendingQuickAddPrefill()).toEqual({
      source: 'deep_link',
      amount: 42,
      label: 'Test'
    });
    // Consommé une seule fois
    expect(consumePendingQuickAddPrefill()).toBeNull();
  });

  it('affiche le guide Apple Pay, copie le lien Quick-Add et déclenche le bouton Tester', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onTest = vi.fn();

    render(
      <ApplePayShortcutGuideSheet isOpen={true} onClose={vi.fn()} onTestShortcut={onTest} />
    );

    expect(screen.getByText(/Automatiser avec Apple Pay/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Copier le lien/i }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('/quick-add?amount=&label='));

    fireEvent.click(screen.getByRole('button', { name: /Tester/i }));
    expect(onTest).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/quickAddMinimal.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    date: '2026-12-01',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#3B82F6',
    allocatedAmount: 400,
    spentOrPaidAmount: 120,
    isRecurring: false,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    date: '2026-12-01',
    pillar: 'variable_envelope',
    name: 'Sorties',
    icon: '🍽️',
    color: '#EC4899',
    allocatedAmount: 150,
    spentOrPaidAmount: 40,
    isRecurring: false,
    isPaid: false,
    order: 1
  }
];

describe('AddExpenseSheet unifié — Vue minimaliste & Options avancées (Étape 123)', () => {
  it('affiche uniquement Montant, chips enveloppes, Libellé, Valider et Options avancées repliées par défaut', () => {
    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        onSplitSubmit={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    // Enveloppes en chips horizontaux (role=radio)
    const coursesChip = screen.getByRole('radio', { name: /Courses/i });
    const sortiesChip = screen.getByRole('radio', { name: /Sorties/i });
    expect(coursesChip).toHaveAttribute('aria-checked', 'true');
    expect(sortiesChip).toHaveAttribute('aria-checked', 'false');

    // Accordéon Options avancées fermé par défaut
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');

    // Panneaux avancés masqués par défaut
    expect(screen.queryByText(/Aujourd’hui/i)).not.toBeInTheDocument();
  });

  it('déplie Options avancées à la demande et permet la soumission après sélection d’un chip', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <AddExpenseSheet
        isOpen
        onClose={onClose}
        envelopes={ENVELOPES}
        onSplitSubmit={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    // Déplier Options avancées (Date, Split, OCR, Voix, Notes & Tags)
    const moreBtn = screen.getByRole('button', { name: /Options avancées/i });
    fireEvent.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /Répartir sur plusieurs enveloppes/i })).toBeInTheDocument();

    // Sélectionner l'enveloppe Sorties via chip, saisir montant et libellé, puis soumettre
    fireEvent.click(screen.getByRole('radio', { name: /Sorties/i }));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('5'));
    fireEvent.change(screen.getByLabelText(/Nom/i), { target: { value: 'Bistro' } });

    fireEvent.click(screen.getByRole('button', { name: /Ajouter/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          envelopeId: 'env-2',
          amount: 25,
          label: 'Bistro'
        })
      );
    });
  });
});

```

---

## `frontend/src/__tests__/quickAddVoice.test.tsx`

```tsx
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem } from '../types/budget.types';

const ENVELOPES: EnvelopeItem[] = [
  {
    id: 'env-courses',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Courses',
    icon: '🛒',
    color: '#34D399',
    allocatedAmount: 400,
    spentOrPaidAmount: 100,
    date: '2026-11-01',
    isRecurring: true,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-resto',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'variable_envelope',
    name: 'Restaurants',
    icon: '🍽️',
    color: '#F472B6',
    allocatedAmount: 150,
    spentOrPaidAmount: 20,
    date: '2026-11-01',
    isRecurring: true,
    isPaid: false,
    order: 1
  }
];

interface MockRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: ((event: unknown) => void) | null;
  start: ReturnType<typeof vi.fn>;
  stop: ReturnType<typeof vi.fn>;
  abort: ReturnType<typeof vi.fn>;
}

describe('Étape 50 — QuickAddExpenseSheet (Saisie Vocale & Langage Naturel)', () => {
  afterEach(() => {
    delete (window as unknown as { SpeechRecognition?: unknown }).SpeechRecognition;
    delete (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    document.documentElement.classList.remove('dark');
  });

  it('masque le bouton micro lorsque SpeechRecognition n’est pas supporté', () => {
    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />
    );

    expect(screen.queryByRole('button', { name: /Dicter/i })).not.toBeInTheDocument();
  });

  it('gère la dictée vocale (écoute, transcription finale et erreur not-allowed) en mode sombre', async () => {
    document.documentElement.classList.add('dark');
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    let activeInstance: MockRecognitionInstance | null = null;

    class MockSpeechRecognition implements MockRecognitionInstance {
      lang = '';
      interimResults = false;
      continuous = false;
      maxAlternatives = 1;
      onstart: (() => void) | null = null;
      onend: (() => void) | null = null;
      onerror: ((event: { error: string }) => void) | null = null;
      onresult: ((event: unknown) => void) | null = null;
      start = vi.fn(() => {
        this.onstart?.();
      });
      stop = vi.fn(() => {
        this.onend?.();
      });
      abort = vi.fn();

      constructor() {
        activeInstance = this;
      }
    }

    (window as unknown as { SpeechRecognition: unknown }).SpeechRecognition = MockSpeechRecognition;

    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        onSubmit={onSubmit}
      />
    );

    const micBtn = screen.getByRole('button', { name: /Dicter/i });
    await user.click(micBtn);

    expect(activeInstance).not.toBeNull();
    expect(screen.getByText(/Écoute en cours/i)).toBeInTheDocument();

    act(() => {
      activeInstance?.onresult?.({
        resultIndex: 0,
        results: {
          length: 1,
          0: {
            isFinal: true,
            length: 1,
            0: { transcript: '24 euros 50 Bistrot restaurants' }
          }
        }
      });
      activeInstance?.onend?.();
    });

    expect(screen.getByDisplayValue('Bistrot')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Test erreur micro refusé
    await user.click(screen.getByRole('button', { name: /Dicter/i }));
    act(() => {
      activeInstance?.onerror?.({ error: 'not-allowed' });
    });
    expect(screen.getByText(/Accès au micro refusé/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/quickTemplatesAndSuggestions.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import type { EnvelopeItem, QuickTemplateItem } from '../types/budget.types';

const ENVELOPES = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    allocatedAmount: 300,
    spentOrPaidAmount: 50,
    icon: '🛒',
    color: '#22C55E',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Café & Sorties',
    allocatedAmount: 100,
    spentOrPaidAmount: 10,
    icon: '☕',
    color: '#F59E0B',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  }
] as unknown as EnvelopeItem[];

const TEMPLATES: QuickTemplateItem[] = [
  {
    id: 'tpl-1',
    label: 'Espresso',
    envelopeName: 'cafe & sorties',
    defaultAmount: 2.5,
    order: 0
  }
];

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.classList.remove('dark');
});

describe('Étape 32 — Auto-complétion & Favoris 1-Tap (Frontend)', () => {
  it('pré-remplit enveloppe, libellé et montant via un favori 1-tap et permet sa suppression (mode clair)', async () => {
    const onDelete = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        quickTemplates={TEMPLATES}
        onDeleteQuickTemplate={onDelete}
        onSubmit={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Options avancées/i }));
    fireEvent.click(screen.getByRole('button', { name: /^⭐ Espresso/i }));

    expect(screen.getByLabelText(/Nom/i)).toHaveValue('Espresso');
    expect(screen.getByTestId('live-remaining-in-envelope')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Supprimer le favori Espresso' }));
    await waitFor(() => {
      expect(onDelete).toHaveBeenCalledWith('tpl-1');
    });
  });

  it('suggère les libellés en temps réel, pré-sélectionne l’enveloppe et enregistre en favori (mode sombre)', async () => {
    document.documentElement.classList.add('dark');
    const onSave = vi.fn().mockResolvedValue(undefined);

    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={vi.fn()}
        envelopes={ENVELOPES}
        suggestions={[
          { label: 'Starbucks', envelopeName: 'Café & Sorties', lastAmount: 5.5, count: 3 }
        ]}
        onSaveQuickTemplate={onSave}
        onSubmit={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Nom/i), {
      target: { value: 'Star' }
    });

    const suggestionChip = screen.getByRole('button', { name: /Starbucks/i });
    fireEvent.click(suggestionChip);

    expect(screen.getByLabelText(/Nom/i)).toHaveValue('Starbucks');

    fireEvent.click(screen.getByRole('button', { name: /Options avancées/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer en favori/i }));
    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        label: 'Starbucks',
        envelopeName: 'Café & Sorties',
        defaultAmount: 5.5
      });
    });
  });
});

```

---

## `frontend/src/__tests__/realtimeSync.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RealtimeToast } from '../components/ui/RealtimeToast';
import {
  parseSseChunks,
  useBudgetRealtimeSync,
  type RealtimeBudgetEvent
} from '../hooks/useBudgetRealtimeSync';

function TestSyncHarness({
  budgetId,
  token,
  currentUserId,
  onExternalActivity
}: {
  budgetId: string | null;
  token: string | null;
  currentUserId: string | null;
  onExternalActivity: (evt: RealtimeBudgetEvent) => void;
}) {
  useBudgetRealtimeSync({ budgetId, token, currentUserId, onExternalActivity });
  return <div>sync-harness</div>;
}

describe('useBudgetRealtimeSync & RealtimeToast (Étape 53)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('parse correctement les trames SSE budget_update et ignore les heartbeats', () => {
    const raw =
      ': ping\n\nevent: budget_update\ndata: {"type":"transaction:created","budgetId":"b1","actorUserId":"u2","actorName":"Alex","summary":"Alex a ajouté 38 €","invalidateKeys":["period"],"timestamp":"2026-01-01T00:00:00Z"}\n\n';
    const { events, remainder } = parseSseChunks(raw);
    expect(events).toHaveLength(1);
    expect(events[0].summary).toBe('Alex a ajouté 38 €');
    expect(remainder).toBe('');
  });

  it('invalide TanStack Query et notifie uniquement pour un autre membre via ReadableStream', async () => {
    const encoder = new TextEncoder();
    const ssePayload =
      'event: budget_update\ndata: {"type":"transaction:created","budgetId":"b1","actorUserId":"u-partner","actorName":"Alex","summary":"Alex a ajouté 38,00 € dans Courses","invalidateKeys":["period","envelopes"],"timestamp":"2026-01-01T00:00:00Z"}\n\n';

    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(ssePayload));
        controller.close();
      }
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(stream, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream' }
      })
    );

    const queryClient = new QueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');
    const onExternal = vi.fn();

    render(
      <QueryClientProvider client={queryClient}>
        <TestSyncHarness
          budgetId="b1"
          token="jwt-token"
          currentUserId="u-me"
          onExternalActivity={onExternal}
        />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(onExternal).toHaveBeenCalledTimes(1);
    });
    expect(onExternal).toHaveBeenCalledWith(
      expect.objectContaining({ summary: 'Alex a ajouté 38,00 € dans Courses' })
    );
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['period'] });
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['envelopes'] });
  });

  it('affiche RealtimeToast et le masque à la fermeture', () => {
    const onDismiss = vi.fn();
    render(
      <RealtimeToast
        message="Alex a ajouté 38,00 € dans Courses"
        onDismiss={onDismiss}
      />
    );
    expect(screen.getByRole('status')).toHaveTextContent('Alex a ajouté 38,00 € dans Courses');

    act(() => {
      screen.getByRole('button', { name: /Fermer la notification en direct/i }).click();
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/receiptScanner.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReceiptScanButton } from '../features/transactions/ReceiptScanButton';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import * as receiptOcr from '../utils/receiptOcr';

vi.mock('../utils/receiptOcr', () => ({
  scanReceiptFile: vi.fn()
}));

const mockedScanReceiptFile = vi.mocked(receiptOcr.scanReceiptFile);

describe('ReceiptScanButton & QuickAddExpenseSheet — Scan de ticket OCR (Étape 61)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('pré-remplit le montant, le libellé, la date et l’enveloppe après un scan réussi et permet de choisir un montant candidat', async () => {
    mockedScanReceiptFile.mockResolvedValueOnce({
      amount: 42.8,
      candidateAmounts: [42.8, 38.5],
      merchant: 'Carrefour Market',
      date: '2026-11-24',
      rawText: 'CARREFOUR MARKET\nTOTAL TTC 42,80',
      confidence: 'high'
    });

    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelopes={[
          {
            id: 'env-1',
            budgetId: 'b1',
            budgetPeriodId: 'p1',
            pillar: 'variable_envelope',
            name: 'Restos',
            icon: '🍽️',
            color: '#F59E0B',
            allocatedAmount: 200,
            spentOrPaidAmount: 0,
            rolloverEnabled: false,
            rolloverMode: 'positive_only',
            rolloverAmount: 0,
            date: '2026-11-01',
            isRecurring: false,
            isPaid: false,
            order: 0
          },
          {
            id: 'env-2',
            budgetId: 'b1',
            budgetPeriodId: 'p1',
            pillar: 'variable_envelope',
            name: 'Courses',
            icon: '🛒',
            color: '#10B981',
            allocatedAmount: 500,
            spentOrPaidAmount: 0,
            rolloverEnabled: false,
            rolloverMode: 'positive_only',
            rolloverAmount: 0,
            date: '2026-11-01',
            isRecurring: false,
            isPaid: false,
            order: 1
          }
        ]}
        suggestions={[
          {
            label: 'Carrefour',
            envelopeName: 'Courses',
            lastAmount: 45,
            count: 5
          }
        ]}
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Options avancées/i }));
    const fileInput = screen.getByLabelText(/Choisir ou photographier un ticket de caisse/i);
    const fakeFile = new File(['fake-img'], 'ticket.jpg', { type: 'image/jpeg' });
    fireEvent.change(fileInput, { target: { files: [fakeFile] } });

    await waitFor(() => {
      expect(screen.getByDisplayValue('Carrefour Market')).toBeInTheDocument();
    });

    // Les chips de montants alternatifs sont affichés
    const altChip = screen.getByRole('button', { name: /38,50/i });
    expect(altChip).toBeInTheDocument();
    fireEvent.click(altChip);

    // Jamais d'enregistrement automatique sans validation
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('affiche un message d’erreur clair si le fichier n’est pas une image ou si l’OCR échoue', async () => {
    const onResult = vi.fn();
    render(<ReceiptScanButton onResult={onResult} />);

    const fileInput = screen.getByLabelText(/Choisir ou photographier un ticket de caisse/i);
    const pdfFile = new File(['pdf'], 'facture.pdf', { type: 'application/pdf' });
    fireEvent.change(fileInput, { target: { files: [pdfFile] } });

    expect(
      await screen.findByText(/Veuillez sélectionner une image/i)
    ).toBeInTheDocument();
    expect(onResult).not.toHaveBeenCalled();

    mockedScanReceiptFile.mockRejectedValueOnce(new Error('Image trop floue'));
    const imgFile = new File(['img'], 'flou.jpg', { type: 'image/jpeg' });
    fireEvent.change(fileInput, { target: { files: [imgFile] } });

    expect(await screen.findByText('Image trop floue')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/reconcileBalance.test.ts`

```ts
import { beforeEach, describe, expect, it } from 'vitest';
import {
  computeReconciliationGap,
  findReconciliationMatches,
  isRecentlyReconciled,
  loadReconciliationState,
  saveReconciliationState,
  type ReconcileTransactionItem,
  type ReconcileUnpaidItem
} from '../utils/reconcileBalance';

describe('reconcileBalance (Étape 180)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('computes exact reconciliation gap with and without opening balance', () => {
    expect(computeReconciliationGap(1250, 1250)).toBe(0);
    expect(computeReconciliationGap(1235.5, 1250)).toBe(-14.5);
    expect(computeReconciliationGap(1264.5, 1250)).toBe(14.5);
    expect(computeReconciliationGap(1750, 1250, 500)).toBe(0);
    expect(computeReconciliationGap(1735.5, 1250, 500)).toBe(-14.5);
  });

  it('finds exact unpaid fixed charge match when bank balance is lower than estimated', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', icon: '🎵', pillar: 'fixed_charge', amount: 14.5 },
      { id: 'f2', name: 'Internet', icon: '📶', pillar: 'fixed_charge', amount: 39.99 },
      { id: 'i1', name: 'Salaire', icon: '💵', pillar: 'income', amount: 2400 }
    ];

    const matches = findReconciliationMatches(-14.5, unpaid, []);
    expect(matches).toHaveLength(1);
    expect(matches[0].kind).toBe('unpaid_fixed_charge');
    expect(matches[0].items[0].id).toBe('f1');
    expect(matches[0].totalAmount).toBe(14.5);
  });

  it('finds pair of 2 unpaid fixed charges summing to the negative gap', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', pillar: 'fixed_charge', amount: 10.99 },
      { id: 'f2', name: 'Cloud', pillar: 'fixed_charge', amount: 2.99 },
      { id: 'f3', name: 'Salle sport', pillar: 'fixed_charge', amount: 29.9 }
    ];

    const matches = findReconciliationMatches(-13.98, unpaid, []);
    expect(matches).toHaveLength(1);
    expect(matches[0].kind).toBe('unpaid_pair');
    expect(matches[0].items.map((i) => i.id)).toEqual(['f1', 'f2']);
  });

  it('finds unpaid income and matching recent expense when bank balance is higher than estimated', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'i1', name: 'Prime', pillar: 'income', amount: 50 }
    ];
    const recentTx: ReconcileTransactionItem[] = [
      { id: 't1', label: 'Boulangerie', amount: 50, type: 'expense' },
      { id: 't2', label: 'Virement', amount: 50, type: 'income' }
    ];

    const matches = findReconciliationMatches(50, unpaid, recentTx);
    expect(matches.map((m) => m.kind)).toEqual(['unpaid_income', 'recent_transaction']);
    expect(matches[1].items[0].id).toBe('t1');
  });

  it('returns no matches when gap is zero', () => {
    const unpaid: ReconcileUnpaidItem[] = [
      { id: 'f1', name: 'Spotify', pillar: 'fixed_charge', amount: 14.5 }
    ];
    expect(findReconciliationMatches(0, unpaid, [])).toEqual([]);
  });

  it('persists openingBalance and lastReconciledAt per periodId', () => {
    expect(loadReconciliationState('p1')).toEqual({
      openingBalance: 0,
      lastReconciledAt: null
    });

    const iso = '2026-12-15T12:00:00.000Z';
    saveReconciliationState('p1', { openingBalance: 350.25, lastReconciledAt: iso });
    expect(loadReconciliationState('p1')).toEqual({
      openingBalance: 350.25,
      lastReconciledAt: iso
    });
    expect(loadReconciliationState('p2')).toEqual({
      openingBalance: 0,
      lastReconciledAt: null
    });
  });

  it('detects recently reconciled timestamps within 7 days', () => {
    const now = new Date('2026-12-15T12:00:00.000Z');
    expect(isRecentlyReconciled('2026-12-14T12:00:00.000Z', now)).toBe(true);
    expect(isRecentlyReconciled('2026-12-01T12:00:00.000Z', now)).toBe(false);
    expect(isRecentlyReconciled(null, now)).toBe(false);
  });
});

```

---

## `frontend/src/__tests__/reconcileBalanceSheet.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReconcileBalanceSheet } from '../features/budget/ReconcileBalanceSheet';
import type { EnvelopeItem } from '../types/budget.types';

vi.mock('../services/transaction.service', () => ({
  listTransactions: vi.fn().mockResolvedValue({
    transactions: [
      {
        id: 'tx-1',
        envelopeId: 'env-var-1',
        label: 'Courses Carrefour',
        amount: 42.5,
        date: '2026-12-14',
        type: 'expense'
      }
    ]
  })
}));

vi.mock('../utils/haptics', () => ({
  triggerHaptic: vi.fn()
}));

import { triggerHaptic } from '../utils/haptics';

function renderWithQueryClient(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

const sampleEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-fixed-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'fixed_charge',
    name: 'Spotify',
    icon: '🎵',
    color: '#16A34A',
    date: '2026-12-10',
    allocatedAmount: 14.5,
    spentOrPaidAmount: 0,
    isRecurring: true,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-income-1',
    budgetId: 'b1',
    budgetPeriodId: 'p1',
    pillar: 'income',
    name: 'Prime',
    icon: '💵',
    color: '#3B82F6',
    date: '2026-12-05',
    allocatedAmount: 100,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    order: 1
  }
];

describe('ReconcileBalanceSheet (Étape 180)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it('celebrates aligned balance with success haptic when gap is 0', async () => {
    const onReconciled = vi.fn();
    renderWithQueryClient(
      <ReconcileBalanceSheet
        isOpen={true}
        onClose={vi.fn()}
        periodId="p1"
        estimatedBalance={1200}
        envelopes={sampleEnvelopes}
        onReconciled={onReconciled}
      />
    );

    const input = screen.getByLabelText(/Solde réel affiché par votre banque/i);
    fireEvent.change(input, { target: { value: '1200' } });

    expect(await screen.findByText(/Comptes alignés/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(triggerHaptic).toHaveBeenCalledWith('success');
      expect(onReconciled).toHaveBeenCalledTimes(1);
    });
  });

  it('highlights exact unpaid fixed charge match and allows 1-tap check-off', async () => {
    const onToggleEnvelopePaid = vi.fn().mockResolvedValue(undefined);
    const onQuickAddExpense = vi.fn();
    const onClose = vi.fn();

    renderWithQueryClient(
      <ReconcileBalanceSheet
        isOpen={true}
        onClose={onClose}
        periodId="p1"
        estimatedBalance={1200}
        envelopes={sampleEnvelopes}
        onToggleEnvelopePaid={onToggleEnvelopePaid}
        onQuickAddExpense={onQuickAddExpense}
      />
    );

    const input = screen.getByLabelText(/Solde réel affiché par votre banque/i);
    fireEvent.change(input, { target: { value: '1185,50' } });

    expect(await screen.findByTestId('reconcile-match-card')).toBeInTheDocument();
    expect(screen.getByText(/Pistes probables/i)).toBeInTheDocument();

    // Cliquer sur "Pointer" dans la piste probable
    fireEvent.click(screen.getByRole('button', { name: /^Pointer$/i }));
    await waitFor(() => {
      expect(onToggleEnvelopePaid).toHaveBeenCalledWith(sampleEnvelopes[0]);
    });

    // Vérifier le raccourci d'ajout de dépense pré-rempli
    const addBtn = screen.getByRole('button', { name: /Saisir une dépense de/i });
    fireEvent.click(addBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onQuickAddExpense).toHaveBeenCalledWith(14.5);
  });
});

```

---

## `frontend/src/__tests__/reimbursements.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DASHBOARD_WIDGET_REGISTRY } from '../features/analytics/dashboardWidgets';
import { PendingReimbursementsCard } from '../features/analytics/PendingReimbursementsCard';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import * as transactionService from '../services/transaction.service';
import type { EnvelopeItem, TransactionItem } from '../types/budget.types';

const sampleEnvelope: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  pillar: 'variable_envelope',
  name: 'Sorties',
  icon: '🍽️',
  color: '#3B82F6',
  allocatedAmount: 300,
  spentOrPaidAmount: 80,
  date: '2026-12-01T00:00:00.000Z',
  isRecurring: false,
  isPaid: false,
  order: 0
};

describe('Étape 160 — Remboursements & Dépenses avancées (UI, Dashboard & Mode Discret)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('enregistre le widget reimbursements dans le paramétrage du dashboard (masqué par défaut en Essentiel)', () => {
    const widget = DASHBOARD_WIDGET_REGISTRY.find((w) => w.id === 'reimbursements');
    expect(widget).toBeDefined();
    expect(widget?.defaultVisibleInEssential).toBe(false);
    expect(widget?.hiddenFromConfig).toBeFalsy();
  });

  it('masque les champs de remboursement par défaut dans AddExpenseSheet pour préserver la saisie rapide', () => {
    render(
      <AddExpenseSheet
        isOpen
        onClose={vi.fn()}
        envelope={sampleEnvelope}
        envelopes={[sampleEnvelope]}
        onSubmit={vi.fn()}
      />
    );

    // Par défaut (saisie rapide) : le champ "Remboursement attendu" n'est pas visible
    expect(screen.queryByText(/Remboursement attendu/i)).not.toBeInTheDocument();

    // En ouvrant "Options avancées", la case apparaît
    fireEvent.click(screen.getByRole('button', { name: /options avancées|advanced options/i }));
    expect(screen.getByText(/Remboursement attendu/i)).toBeInTheDocument();
  });

  it('affiche les pastilles de remboursement avec classe privacy-amount dans TransactionHistory', () => {
    const transactions: TransactionItem[] = [
      {
        id: 'tx-1',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        envelopeId: 'env-1',
        authorId: 'u-1',
        paidByUserId: 'u-1',
        type: 'expense',
        amount: 80,
        label: 'Resto amis',
        date: '2026-12-09T12:00:00.000Z',
        reimbursementStatus: 'expected',
        reimbursementExpectedAmount: 60,
        reimbursedAmount: 0,
        reimbursementFrom: 'Alex'
      },
      {
        id: 'tx-2',
        budgetId: 'b-1',
        budgetPeriodId: 'p-1',
        envelopeId: 'env-1',
        authorId: 'u-1',
        paidByUserId: 'u-1',
        type: 'expense',
        amount: 40,
        label: 'Pharmacie',
        date: '2026-12-08T12:00:00.000Z',
        reimbursementStatus: 'reimbursed',
        reimbursementExpectedAmount: 40,
        reimbursedAmount: 40
      }
    ];

    const { container } = render(
      <TransactionHistory
        transactions={transactions}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    expect(screen.getByText(/Alex/)).toBeInTheDocument();
    expect(screen.getByText(/✓ Remboursé/)).toBeInTheDocument();
    expect(container.querySelector('.privacy-amount')).not.toBeNull();
  });

  it('affiche PendingReimbursementsCard avec support mode discret et permet d’encaisser en 1 tap', async () => {
    vi.spyOn(transactionService, 'listPendingReimbursements').mockResolvedValue({
      status: 'ok',
      totalPending: 60,
      items: [
        {
          id: 'tx-1',
          budgetId: 'b-1',
          budgetPeriodId: 'p-1',
          envelopeId: 'env-1',
          authorId: 'u-1',
          paidByUserId: 'u-1',
          type: 'expense',
          amount: 80,
          label: 'Resto amis',
          date: '2026-12-09T12:00:00.000Z',
          reimbursementStatus: 'expected',
          reimbursementExpectedAmount: 60,
          reimbursedAmount: 0,
          reimbursementFrom: 'Alex',
          remainingAmount: 60,
          envelopeName: 'Sorties',
          envelopeIcon: '🍽️',
          envelopeColor: '#3B82F6'
        }
      ]
    });

    const reimburseSpy = vi
      .spyOn(transactionService, 'reimburseTransaction')
      .mockResolvedValue({ status: 'ok' } as never);

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <PendingReimbursementsCard budgetId="b-1" />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Remboursements en attente')).toBeInTheDocument();
      expect(screen.getByText('Resto amis')).toBeInTheDocument();
    });

    // Vérifie que les montants portent bien la classe privacy-amount pour le mode discret
    expect(container.querySelectorAll('.privacy-amount').length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getByRole('button', { name: /Reçu/i }));

    await waitFor(() => {
      expect(reimburseSpy).toHaveBeenCalledWith('p-1', 'tx-1');
    });
  });
});

```

---

## `frontend/src/__tests__/reminders.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { useAuthStore } from '../store/useAuthStore';

describe('Étape 14 — Rappels & Notifications PWA', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
    useAuthStore.getState().setSession('jwt-1', {
      id: 'u-1',
      email: 'test@eparnio.fr',
      displayName: 'Test User',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });
  });

  it('permet d’activer et désactiver les rappels locaux dans ProfileSheet', async () => {
    Object.defineProperty(window, 'Notification', {
      value: {
        permission: 'granted',
        requestPermission: vi.fn().mockResolvedValue('granted')
      },
      configurable: true
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen onClose={() => undefined} />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('tab', { name: /préférences/i }));
    const enableBtn = screen.getByRole('button', { name: /activer les rappels/i });
    fireEvent.click(enableBtn);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /désactiver les rappels/i })).toBeInTheDocument();
      expect(screen.getByLabelText(/fréquence des rappels/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/fréquence des rappels/i), {
      target: { value: 'weekly' }
    });

    const saved = JSON.parse(window.localStorage.getItem('eparnio-reminders') ?? '{}') as {
      enabled?: boolean;
      frequency?: string;
    };
    expect(saved.enabled).toBe(true);
    expect(saved.frequency).toBe('weekly');

    fireEvent.click(screen.getByRole('button', { name: /désactiver les rappels/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /activer les rappels/i })).toBeInTheDocument();
    });
  });
});

```

---

## `frontend/src/__tests__/resilienceUi.test.tsx`

```tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ActionToast } from '../components/ui/ActionToast';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { useUndoableAction } from '../hooks/useUndoableAction';

function ExplodingChild(): JSX.Element {
  throw new Error('Boom test');
}

function UndoHarness({
  onUndo,
  onCommit
}: {
  onUndo: () => void;
  onCommit: () => void;
}) {
  const { toast, triggerUndoable, handleUndo, dismiss } = useUndoableAction();

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          triggerUndoable({
            message: 'Dépense « Café » supprimée',
            onUndo,
            onCommit,
            durationMs: 5000
          })
        }
      >
        Déclencher
      </button>
      <ActionToast
        message={toast?.message ?? null}
        actionLabel={toast?.actionLabel}
        onAction={toast?.hasAction ? handleUndo : undefined}
        durationMs={toast?.durationMs}
        onDismiss={dismiss}
      />
    </div>
  );
}

describe('Résilience UI : ErrorBoundary & ActionToast Undo (Étape 78)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('capture une erreur enfant dans ErrorBoundary et propose le rechargement', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onReset = vi.fn();

    render(
      <ErrorBoundary onReset={onReset}>
        <ExplodingChild />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Une erreur inattendue est survenue')).toBeInTheDocument();
    expect(screen.queryByText(/Boom test/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Recharger l’application/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  it('annule l’action si l’utilisateur clique sur Annuler dans les 5 secondes', () => {
    vi.useFakeTimers();
    const onUndo = vi.fn();
    const onCommit = vi.fn();

    render(<UndoHarness onUndo={onUndo} onCommit={onCommit} />);

    fireEvent.click(screen.getByRole('button', { name: 'Déclencher' }));
    expect(screen.getByRole('status')).toHaveTextContent('Dépense « Café » supprimée');

    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }));
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onCommit).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('exécute le commit définitif à l’expiration des 5 secondes sans annulation', () => {
    vi.useFakeTimers();
    const onUndo = vi.fn();
    const onCommit = vi.fn();

    render(<UndoHarness onUndo={onUndo} onCommit={onCommit} />);

    fireEvent.click(screen.getByRole('button', { name: 'Déclencher' }));
    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onUndo).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/savings.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { render as rtlRender, screen, within } from '@testing-library/react';

function render(ui: ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  const result = rtlRender(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
  return {
    ...result,
    rerender: (nextUi: ReactElement) =>
      result.rerender(<QueryClientProvider client={client}>{nextUi}</QueryClientProvider>)
  };
}
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { computeSinkingFundInfo } from '../features/savings/sinkingFund';
import { App } from '../App';
import {
  GoalContributionSheet,
  GoalFormSheet,
  GoalWithdrawalSheet
} from '../features/savings/GoalDetailSheet';
import { SavingsGoalsList } from '../features/savings/SavingsGoalsList';
import * as budgetService from '../services/budget.service';
import * as envelopeService from '../services/envelope.service';
import * as goalService from '../services/goal.service';
import * as periodService from '../services/period.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type {
  BudgetMember,
  BudgetPeriodSummary,
  EnvelopeItem,
  SavingsGoalItem
} from '../types/budget.types';
import { formatMonthLabel } from '../utils/format';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

vi.mock('../services/envelope.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/envelope.service')>();
  return {
    ...actual,
    createEnvelope: vi.fn(),
    updateEnvelope: vi.fn(),
    deleteEnvelope: vi.fn()
  };
});

vi.mock('../services/transaction.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/transaction.service')>();
  return {
    ...actual,
    listTransactions: vi.fn(),
    createTransaction: vi.fn(),
    updateTransaction: vi.fn(),
    deleteTransaction: vi.fn()
  };
});

vi.mock('../services/goal.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/goal.service')>();
  return {
    ...actual,
    listGoals: vi.fn(),
    createGoal: vi.fn(),
    updateGoal: vi.fn(),
    deleteGoal: vi.fn(),
    createGoalWithdrawal: vi.fn(),
    updateGoalWithdrawal: vi.fn(),
    deleteGoalWithdrawal: vi.fn()
  };
});

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

const members: BudgetMember[] = [
  {
    userId: 'user-1',
    role: 'owner',
    color: '#7C3AED',
    declaredMonthlyIncome: 2500,
    joinedAt: '2026-11-01T00:00:00.000Z'
  },
  {
    userId: 'user-2',
    role: 'editor',
    color: '#EC4899',
    declaredMonthlyIncome: 2000,
    joinedAt: '2026-11-01T00:00:00.000Z'
  }
];

const baliGoal: SavingsGoalItem = {
  id: 'goal-bali',
  budgetId: 'budget-1',
  name: 'Voyage Bali',
  icon: '✈️',
  color: '#3B82F6',
  targetAmount: 5000,
  initialAmount: 455,
  currentAmount: 505,
  deadline: '2027-07-15T12:00:00.000Z',
  order: 0
};

const precautionGoal: SavingsGoalItem = {
  id: 'goal-precaution',
  budgetId: 'budget-1',
  name: 'Épargne de précaution',
  icon: '🛡️',
  color: '#16A34A',
  targetAmount: 3000,
  initialAmount: 1000,
  currentAmount: 1100,
  order: 1
};

const sampleContributions: EnvelopeItem[] = [
  {
    id: 'env-save-bali',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'savings',
    linkedGoalId: 'goal-bali',
    name: 'Versement Bali novembre',
    icon: '✈️',
    color: '#3B82F6',
    allocatedAmount: 50,
    spentOrPaidAmount: 50,
    date: '2026-11-06T12:00:00.000Z',
    isRecurring: true,
    isPaid: true,
    memberId: 'user-1',
    order: 0
  },
  {
    id: 'env-save-precaution',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'savings',
    linkedGoalId: 'goal-precaution',
    name: 'Virement livret A',
    icon: '🛡️',
    color: '#16A34A',
    allocatedAmount: 100,
    spentOrPaidAmount: 100,
    date: '2026-11-05T12:00:00.000Z',
    isRecurring: false,
    isPaid: true,
    memberId: 'user-2',
    order: 1
  }
];

const sampleSummary: BudgetPeriodSummary = {
  plannedIncome: 3500,
  plannedFixedCharges: 1100,
  plannedEnvelopes: 450,
  plannedSavings: 150,
  spentVariables: 120,
  remainingToAllocate: 1800,
  remainingToLive: 2130
};

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  vi.clearAllMocks();
});

describe('Onglet Epargne — SavingsGoalsList & SavingsGoalCard', () => {
  it('affiche l’état vide et permet de déclencher la création du premier objectif', async () => {
    const user = userEvent.setup();
    const onAddGoal = vi.fn();

    render(
      <SavingsGoalsList
        goals={[]}
        savingsEnvelopes={[]}
        summary={{
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 2500,
          remainingToLive: 2500
        }}
        onAddGoal={onAddGoal}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(
      screen.getByText('Aucun objectif d’épargne configuré pour cet espace.')
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Créer mon premier objectif' }));
    expect(onAddGoal).toHaveBeenCalledTimes(1);
  });

  it('affiche le DonutSummaryCard, l’accordéon ⌄ des versements, le menu ⋮ et le bouton + pastel', async () => {
    const user = userEvent.setup();
    const onEditGoal = vi.fn();
    const onDeleteGoal = vi.fn().mockResolvedValue(undefined);
    const onAddContribution = vi.fn();
    const onEditContribution = vi.fn();
    const onDeleteContribution = vi.fn().mockResolvedValue(undefined);

    render(
      <SavingsGoalsList
        goals={[baliGoal, precautionGoal]}
        savingsEnvelopes={sampleContributions}
        summary={sampleSummary}
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onAddGoal={vi.fn()}
        onEditGoal={onEditGoal}
        onDeleteGoal={onDeleteGoal}
        onAddContribution={onAddContribution}
        onEditContribution={onEditContribution}
        onDeleteContribution={onDeleteContribution}
      />
    );

    // Donut total = 150,00 € + légende avec objectifs
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '150,00 €')
    ).toBeInTheDocument();
    expect(screen.getAllByText('Voyage Bali').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Épargne de précaution').length).toBeGreaterThanOrEqual(2);

    // Montants sur la carte Voyage Bali
    expect(screen.getByRole('progressbar', { name: 'Voyage Bali' })).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '5 000,00 €')
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '505,00 €')
    ).toBeInTheDocument();

    // Accordéon ⌄ fermé par défaut puis déplié
    const baliAccordionToggle = screen.getAllByRole('button', {
      name: /Epargne du mois :/i
    })[0];
    expect(baliAccordionToggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Versement Bali novembre')).not.toBeInTheDocument();

    await user.click(baliAccordionToggle);
    expect(baliAccordionToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Versement Bali novembre')).toBeInTheDocument();
    expect(screen.getByLabelText('Versement récurrent')).toBeInTheDocument();
    expect(screen.getByText('Moi')).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) =>
          node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '+ 50,00 €'
      )
    ).toBeInTheDocument();

    // Édition et suppression d'un versement depuis l'accordéon
    await user.click(
      screen.getByRole('button', { name: 'Modifier le versement Versement Bali novembre' })
    );
    expect(onEditContribution).toHaveBeenCalledWith(baliGoal, sampleContributions[0]);

    await user.click(
      screen.getByRole('button', { name: 'Supprimer le versement Versement Bali novembre' })
    );
    await user.click(screen.getByRole('button', { name: 'Confirmer' }));
    expect(onDeleteContribution).toHaveBeenCalledWith('env-save-bali');

    // Replier l'accordéon
    await user.click(baliAccordionToggle);
    expect(baliAccordionToggle).toHaveAttribute('aria-expanded', 'false');

    // Bouton + pastel
    await user.click(screen.getByRole('button', { name: 'Ajouter un versement pour Voyage Bali' }));
    expect(onAddContribution).toHaveBeenCalledWith(baliGoal);

    // Menu contextuel ⋮ (Modifier puis Supprimer avec confirmation)
    await user.click(screen.getByRole('button', { name: 'Options de l’objectif Voyage Bali' }));
    expect(screen.getByRole('menu', { name: 'Actions pour Voyage Bali' })).toBeInTheDocument();
    await user.click(screen.getByRole('menuitem', { name: 'Modifier l’objectif' }));
    expect(onEditGoal).toHaveBeenCalledWith(baliGoal);

    await user.click(screen.getByRole('button', { name: 'Options de l’objectif Voyage Bali' }));
    await user.click(screen.getByRole('menuitem', { name: 'Supprimer l’objectif' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer' }));
    expect(onDeleteGoal).toHaveBeenCalledWith('goal-bali');
  });
});

describe('Tiroirs Epargne — GoalFormSheet & GoalContributionSheet', () => {
  it('valide, calcule Objectif restant à atteindre en direct et crée un objectif', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(<GoalFormSheet isOpen={true} onClose={vi.fn()} onSubmit={onSubmit} />);

    // Soumission vide -> alerte de montant
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Veuillez saisir un objectif supérieur à 0 €.'
    );

    await user.type(screen.getByLabelText('Montant en euros'), '5000');

    // Options avancées repliées par défaut en création -> on les déplie pour renseigner l'épargne initiale et l'icône
    const optionsToggle = screen.getByRole('button', { name: /Options & personnalisation/i });
    expect(optionsToggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(optionsToggle);
    expect(optionsToggle).toHaveAttribute('aria-expanded', 'true');

    await user.type(screen.getByLabelText('Épargne déjà constituée (optionnel)'), '500');
    expect(
      normalizeSpaces(screen.getByTestId('live-goal-target-remaining').textContent ?? '')
    ).toContain('4 500,00 €');

    await user.type(screen.getByLabelText('Nom'), 'Voyage Bali');
    await user.click(screen.getByRole('button', { name: 'Cliquez pour ajouter un emoji' }));
    await user.click(screen.getByRole('button', { name: 'Choisir l’emoji ✈️' }));
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Voyage Bali',
        targetAmount: 5000,
        initialAmount: 500,
        icon: '✈️'
      })
    );
  });

  it('permet de modifier ou supprimer un objectif existant dans GoalFormSheet', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn().mockResolvedValue(undefined);

    render(
      <GoalFormSheet
        isOpen={true}
        onClose={vi.fn()}
        initialGoal={baliGoal}
        onSubmit={vi.fn()}
        onDelete={onDelete}
      />
    );

    expect(screen.getByRole('dialog', { name: 'Modifier l’objectif' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Supprimer' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer la suppression' }));
    expect(onDelete).toHaveBeenCalledWith('goal-bali');
  });

  it('met à jour Restant à répartir en direct et crée un versement récurrent avec membre', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <GoalContributionSheet
        isOpen={true}
        onClose={vi.fn()}
        goal={baliGoal}
        currentRemainingToAllocate={1800}
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onSubmit={onSubmit}
      />
    );

    expect(screen.getByLabelText('Nom')).toHaveValue('Versement Voyage Bali');
    await user.type(screen.getByLabelText('Montant en euros'), '150');
    expect(
      normalizeSpaces(screen.getByTestId('live-savings-remaining-to-allocate').textContent ?? '')
    ).toContain('1 650,00 €');

    await user.click(screen.getByLabelText(/Ajouter chaque mois/i));
    await user.click(screen.getByRole('button', { name: /Membre 2/i }));
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        pillar: 'savings',
        linkedGoalId: 'goal-bali',
        name: 'Versement Voyage Bali',
        allocatedAmount: 150,
        isRecurring: true,
        isPaid: true,
        memberId: 'user-2'
      })
    );
  });
});

describe('Intégration App — Onglet Epargne complet', () => {
  it('crée un objectif via FAB (+) puis le crédite via + et met à jour Total epargné et le Donut', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const monthIsoPrefix = `${year}-${String(month).padStart(2, '0')}`;

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Budget Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 0,
          spentVariables: 0,
          remainingToAllocate: 2500,
          remainingToLive: 2500
        }
      },
      envelopes: []
    });

    vi.mocked(goalService.listGoals).mockResolvedValue({
      status: 'ok',
      goals: []
    });

    const createdGoal: SavingsGoalItem = {
      id: 'goal-created-1',
      budgetId: 'budget-1',
      name: 'Voyage Bali',
      icon: '✈️',
      color: '#16A34A',
      targetAmount: 5000,
      initialAmount: 300,
      currentAmount: 300,
      order: 0
    };

    vi.mocked(goalService.createGoal).mockResolvedValue({
      status: 'ok',
      goal: createdGoal
    });

    vi.mocked(envelopeService.createEnvelope).mockResolvedValue({
      status: 'ok',
      envelope: {
        id: 'env-contrib-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-active',
        pillar: 'savings',
        linkedGoalId: 'goal-created-1',
        name: 'Versement Voyage Bali',
        icon: '✈️',
        color: '#16A34A',
        allocatedAmount: 150,
        spentOrPaidAmount: 150,
        date: `${monthIsoPrefix}-05T12:00:00.000Z`,
        isRecurring: false,
        isPaid: true,
        order: 0
      },
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 150,
          spentVariables: 0,
          remainingToAllocate: 2350,
          remainingToLive: 2350
        }
      },
      goal: {
        ...createdGoal,
        currentAmount: 450
      }
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'alex@eparnio.fr',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Epargne' }));
    expect(
      await screen.findByText('Aucun objectif d’épargne configuré pour cet espace.')
    ).toBeInTheDocument();

    // Créer l'objectif via le FAB (+)
    await user.click(screen.getByRole('button', { name: 'Ajouter un objectif d’épargne' }));
    await user.type(await screen.findByLabelText('Montant en euros'), '5000');
    await user.click(screen.getByRole('button', { name: /Options & personnalisation/i }));
    await user.type(screen.getByLabelText('Épargne déjà constituée (optionnel)'), '300');
    await user.type(screen.getByLabelText('Nom'), 'Voyage Bali');
    await user.click(screen.getByRole('button', { name: 'Ajouter' }));

    // La carte objectif apparaît avec 300,00 € de Total epargné
    expect(await screen.findByRole('heading', { name: 'Voyage Bali' })).toBeInTheDocument();
    expect(
      screen.getByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '300,00 €')
    ).toBeInTheDocument();

    // Créditer via le bouton + pastel de la carte
    await user.click(screen.getByRole('button', { name: 'Ajouter un versement pour Voyage Bali' }));
    const contributionDialog = await screen.findByRole('dialog', {
      name: 'Ajouter un versement · Voyage Bali'
    });
    await user.type(within(contributionDialog).getByLabelText('Montant en euros'), '150');
    expect(
      normalizeSpaces(
        within(contributionDialog).getByTestId('live-savings-remaining-to-allocate').textContent ??
          ''
      )
    ).toContain('2 350,00 €');

    await user.click(within(contributionDialog).getByRole('button', { name: 'Ajouter' }));

    // Vérifier la mise à jour : Total epargné = 450,00 €, Donut Total = 150,00 € et accordéon dépliable
    expect(
      await screen.findByText(
        (_, node) => normalizeSpaces(node?.textContent ?? '') === '450,00 €'
      )
    ).toBeInTheDocument();
    expect(
      screen.getAllByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '150,00 €')
        .length
    ).toBeGreaterThanOrEqual(2);

    // Déplier l'accordéon ⌄ pour vérifier le versement du mois
    await user.click(screen.getByRole('button', { name: /Epargne du mois :/i }));
    expect(screen.getByText('Versement Voyage Bali')).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) =>
          node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '+ 150,00 €'
      )
    ).toBeInTheDocument();
  });

  it('calcule correctement les mensualités Sinking Funds (active, completed, overdue, none)', () => {
    const refDate = new Date('2026-01-10T12:00:00.000Z');
    const active = computeSinkingFundInfo(1200, 200, '2026-11-10T12:00:00.000Z', refDate);
    expect(active.status).toBe('active');
    expect(active.monthsRemaining).toBe(10);
    expect(active.monthlySuggestedAmount).toBe(100);

    const completed = computeSinkingFundInfo(1000, 1000, '2026-11-10T12:00:00.000Z', refDate);
    expect(completed.status).toBe('completed');

    const overdue = computeSinkingFundInfo(1000, 400, '2025-12-01T12:00:00.000Z', refDate);
    expect(overdue.status).toBe('overdue');
    expect(overdue.remainingAmount).toBe(600);

    const none = computeSinkingFundInfo(1000, 0, null, refDate);
    expect(none.status).toBe('none');
  });
});

describe('Étape 25 — Retraits sur cagnottes d’épargne (GoalWithdrawalSheet, SavingsGoalsList & App)', () => {
  it('valide les champs, calcule le solde live (y compris dépassement), gère les notes et la suppression dans GoalWithdrawalSheet', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onDelete = vi.fn().mockResolvedValue(undefined);

    const { rerender } = render(
      <GoalWithdrawalSheet
        isOpen={true}
        onClose={vi.fn()}
        goal={baliGoal}
        defaultDate="2026-11-12"
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onSubmit={onSubmit}
      />
    );

    expect(
      screen.getByRole('dialog', { name: 'Utiliser / retirer · Voyage Bali' })
    ).toBeInTheDocument();
    expect(
      normalizeSpaces(screen.getByTestId('live-goal-withdrawal-balance').textContent ?? '')
    ).toContain('505,00 €');

    // Validation montant nul
    await user.click(screen.getByRole('button', { name: 'Retirer' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Veuillez saisir un montant supérieur à 0 €.'
    );

    // Dépassement : 600 > 505 -> solde 0,00 € (dépassement de 95,00 €)
    const amountField = screen.getByLabelText('Montant en euros');
    await user.type(amountField, '600');
    const liveBalance = screen.getByTestId('live-goal-withdrawal-balance');
    expect(normalizeSpaces(liveBalance.textContent ?? '')).toContain('0,00 €');
    expect(normalizeSpaces(liveBalance.textContent ?? '')).toContain('dépassement de 95,00 €');

    // Montant normal 200 -> solde 305,00 €
    await user.clear(amountField);
    await user.type(amountField, '200');
    expect(normalizeSpaces(liveBalance.textContent ?? '')).toContain('305,00 €');

    // Libellé requis
    await user.click(screen.getByRole('button', { name: 'Retirer' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Veuillez saisir un libellé de retrait.');

    await user.type(screen.getByLabelText('Nom'), 'Billets d’avion');
    await user.type(screen.getByLabelText('Note (optionnel)'), 'Vol Air France');
    expect(screen.getByText('14 / 300')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Membre 2/i }));
    await user.click(screen.getByRole('button', { name: 'Retirer' }));

    expect(onSubmit).toHaveBeenCalledWith({
      amount: 200,
      label: 'Billets d’avion',
      date: '2026-11-12T12:00:00.000Z',
      memberId: 'user-2',
      notes: 'Vol Air France'
    });

    // Mode édition : effacement de la note puis suppression
    const onEditSubmit = vi.fn().mockResolvedValue(undefined);
    rerender(
      <GoalWithdrawalSheet
        isOpen={true}
        onClose={vi.fn()}
        goal={baliGoal}
        initialWithdrawal={{
          id: 'w-1',
          amount: 200,
          label: 'Billets d’avion',
          date: '2026-11-12T12:00:00.000Z',
          memberId: 'user-2',
          notes: 'Vol Air France'
        }}
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onSubmit={onEditSubmit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByRole('dialog', { name: 'Modifier le retrait' })).toBeInTheDocument();
    const notesInput = screen.getByLabelText('Note (optionnel)');
    expect(notesInput).toHaveValue('Vol Air France');
    await user.clear(notesInput);
    await user.click(screen.getByRole('button', { name: 'Enregistrer' }));

    expect(onEditSubmit).toHaveBeenCalledWith({
      amount: 200,
      label: 'Billets d’avion',
      date: '2026-11-12T12:00:00.000Z',
      memberId: 'user-2',
      notes: ''
    });

    await user.click(screen.getByRole('button', { name: 'Supprimer' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer la suppression' }));
    expect(onDelete).toHaveBeenCalledWith('w-1');
  });

  it('affiche le bouton − et les retraits (badge, notes, édition, suppression) dans l’accordéon en modes clair et sombre', async () => {
    const user = userEvent.setup();
    const onAddWithdrawal = vi.fn();
    const onEditWithdrawal = vi.fn();
    const onDeleteWithdrawal = vi.fn().mockResolvedValue(undefined);

    const goalWithWithdrawals: SavingsGoalItem = {
      ...baliGoal,
      currentAmount: 305,
      withdrawals: [
        {
          id: 'w-1',
          amount: 200,
          label: 'Billets d’avion',
          date: '2026-11-12T12:00:00.000Z',
          memberId: 'user-2',
          notes: 'Vol aller'
        }
      ]
    };

    const { rerender } = render(
      <SavingsGoalsList
        goals={[goalWithWithdrawals]}
        savingsEnvelopes={sampleContributions}
        summary={sampleSummary}
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onAddGoal={vi.fn()}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
        onAddWithdrawal={onAddWithdrawal}
        onEditWithdrawal={onEditWithdrawal}
        onDeleteWithdrawal={onDeleteWithdrawal}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Utiliser ou retirer de Voyage Bali' }));
    expect(onAddWithdrawal).toHaveBeenCalledWith(goalWithWithdrawals);

    await user.click(screen.getByRole('button', { name: /Epargne du mois :/i }));
    expect(screen.getByText('Billets d’avion')).toBeInTheDocument();
    expect(screen.getByText('Retrait')).toBeInTheDocument();
    expect(screen.getByText('Vol aller')).toBeInTheDocument();
    expect(screen.getByText('Membre 2')).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) =>
          node?.tagName === 'SPAN' && normalizeSpaces(node.textContent ?? '') === '− 200,00 €'
      )
    ).toBeInTheDocument();

    // Mode sombre
    document.documentElement.classList.add('dark');
    rerender(
      <SavingsGoalsList
        goals={[goalWithWithdrawals]}
        savingsEnvelopes={sampleContributions}
        summary={sampleSummary}
        members={members}
        currentUserId="user-1"
        isSharedBudget={true}
        onAddGoal={vi.fn()}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
        onAddWithdrawal={onAddWithdrawal}
        onEditWithdrawal={onEditWithdrawal}
        onDeleteWithdrawal={onDeleteWithdrawal}
      />
    );
    expect(screen.getByText('Retrait')).toHaveClass('dark:text-amber-200');

    await user.click(screen.getByRole('button', { name: 'Modifier le retrait Billets d’avion' }));
    expect(onEditWithdrawal).toHaveBeenCalledWith(
      goalWithWithdrawals,
      goalWithWithdrawals.withdrawals![0]
    );

    await user.click(screen.getByRole('button', { name: 'Supprimer le retrait Billets d’avion' }));
    await user.click(screen.getByRole('button', { name: 'Confirmer' }));
    expect(onDeleteWithdrawal).toHaveBeenCalledWith('goal-bali', 'w-1');
  });

  it('enregistre un retrait depuis l’onglet Epargne dans App sans modifier le Donut mensuel', async () => {
    const user = userEvent.setup();
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const monthIsoPrefix = `${year}-${String(month).padStart(2, '0')}`;

    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Budget Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: {
        id: 'period-active',
        budgetId: 'budget-1',
        year,
        month,
        label: formatMonthLabel(new Date(year, month - 1, 1)),
        startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
        endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
        summary: {
          plannedIncome: 2500,
          plannedFixedCharges: 0,
          plannedEnvelopes: 0,
          plannedSavings: 100,
          spentVariables: 0,
          remainingToAllocate: 2400,
          remainingToLive: 2400
        }
      },
      envelopes: [
        {
          id: 'env-save-1',
          budgetId: 'budget-1',
          budgetPeriodId: 'period-active',
          pillar: 'savings',
          linkedGoalId: 'goal-1',
          name: 'Versement Vacances',
          icon: '✈️',
          color: '#3B82F6',
          allocatedAmount: 100,
          spentOrPaidAmount: 100,
          date: `${monthIsoPrefix}-05T12:00:00.000Z`,
          isRecurring: false,
          isPaid: true,
          order: 0
        }
      ]
    });

    const initialGoal: SavingsGoalItem = {
      id: 'goal-1',
      budgetId: 'budget-1',
      name: 'Vacances',
      icon: '✈️',
      color: '#3B82F6',
      targetAmount: 2000,
      initialAmount: 700,
      currentAmount: 800,
      withdrawals: [],
      order: 0
    };

    vi.mocked(goalService.listGoals).mockResolvedValue({
      status: 'ok',
      goals: [initialGoal]
    });

    vi.mocked(goalService.createGoalWithdrawal).mockResolvedValue({
      status: 'ok',
      goal: {
        ...initialGoal,
        currentAmount: 550,
        withdrawals: [
          {
            id: 'w-app-1',
            amount: 250,
            label: 'Hôtel',
            date: `${monthIsoPrefix}-10T12:00:00.000Z`
          }
        ]
      }
    });

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'alex@eparnio.fr',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Epargne' }));
    expect(await screen.findByRole('heading', { name: 'Vacances' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Utiliser ou retirer de Vacances' }));
    const withdrawDialog = await screen.findByRole('dialog', {
      name: 'Utiliser / retirer · Vacances'
    });
    await user.type(within(withdrawDialog).getByLabelText('Montant en euros'), '250');
    expect(
      normalizeSpaces(
        within(withdrawDialog).getByTestId('live-goal-withdrawal-balance').textContent ?? ''
      )
    ).toContain('550,00 €');

    await user.type(within(withdrawDialog).getByLabelText('Nom'), 'Hôtel');
    await user.click(within(withdrawDialog).getByRole('button', { name: 'Retirer' }));

    expect(goalService.createGoalWithdrawal).toHaveBeenCalledWith(
      'budget-1',
      'goal-1',
      expect.objectContaining({ amount: 250, label: 'Hôtel' })
    );

    // Total epargné mis à jour à 550,00 €, tandis que le Donut (plannedSavings) reste à 100,00 €
    expect(
      await screen.findByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '550,00 €')
    ).toBeInTheDocument();
    expect(
      screen.getAllByText((_, node) => normalizeSpaces(node?.textContent ?? '') === '100,00 €')
        .length
    ).toBeGreaterThanOrEqual(2);
  });
});

```

---

## `frontend/src/__tests__/savingsMilestoneBar.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  getNextMilestone,
  MilestoneProgressBar
} from '../components/ui/MilestoneProgressBar';
import { SavingsGoalCard } from '../features/savings/SavingsGoalCard';
import type { SavingsGoalItem } from '../types/budget.types';

function createGoal(overrides: Partial<SavingsGoalItem> = {}): SavingsGoalItem {
  return {
    id: 'goal-1',
    budgetId: 'budget-1',
    name: 'Vacances été',
    icon: '🏖️',
    color: '#7C3AED',
    targetAmount: 1000,
    initialAmount: 0,
    currentAmount: 400,
    order: 0,
    ...overrides
  };
}

describe('MilestoneProgressBar', () => {
  it('exposes accessible progressbar attributes', () => {
    render(<MilestoneProgressBar value={350} max={1000} label="Vacances été" />);
    const bar = screen.getByRole('progressbar', { name: 'Vacances été' });
    expect(bar).toHaveAttribute('aria-valuenow', '35');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('fills 4 segments proportionally at 0%, 12.5%, 25%, 60%, and 100%', () => {
    const { rerender } = render(<MilestoneProgressBar value={0} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '0%' });

    rerender(<MilestoneProgressBar value={125} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '50%' });
    expect(screen.getByTestId('milestone-segment-50').firstChild).toHaveStyle({ width: '0%' });

    rerender(<MilestoneProgressBar value={250} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-25').firstChild).toHaveStyle({ width: '100%' });
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'false');

    rerender(<MilestoneProgressBar value={600} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-75')).toHaveAttribute('data-reached', 'false');
    expect(screen.getByTestId('milestone-segment-75').firstChild).toHaveStyle({ width: '40%' });

    rerender(<MilestoneProgressBar value={1000} max={1000} label="Test" />);
    expect(screen.getByTestId('milestone-segment-100')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-100').firstChild).toHaveStyle({ width: '100%' });
  });
});

describe('getNextMilestone', () => {
  it('computes the next milestone percentage and remaining amount', () => {
    expect(getNextMilestone(0, 1000)).toEqual({ percent: 25, remainingAmount: 250 });
    expect(getNextMilestone(250, 1000)).toEqual({ percent: 50, remainingAmount: 250 });
    expect(getNextMilestone(380, 1000)).toEqual({ percent: 50, remainingAmount: 120 });
    expect(getNextMilestone(750, 1000)).toEqual({ percent: 100, remainingAmount: 250 });
  });

  it('returns null when goal is completed or target is invalid', () => {
    expect(getNextMilestone(1000, 1000)).toBeNull();
    expect(getNextMilestone(1200, 1000)).toBeNull();
    expect(getNextMilestone(0, 0)).toBeNull();
  });
});

describe('SavingsGoalCard segmented milestone bar', () => {
  it('displays the segmented bar and next milestone amount with privacy-amount', () => {
    render(
      <SavingsGoalCard
        goal={createGoal({ currentAmount: 380, targetAmount: 1000 })}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(screen.getByTestId('milestone-segment-25')).toHaveAttribute('data-reached', 'true');
    expect(screen.getByTestId('milestone-segment-50')).toHaveAttribute('data-reached', 'false');

    const hint = screen.getByTestId('savings-next-milestone');
    expect(hint).toHaveTextContent('50 %');
    expect(hint.querySelector('.privacy-amount')).not.toBeNull();
  });

  it('hides the next milestone line when goal is already completed', () => {
    render(
      <SavingsGoalCard
        goal={createGoal({ currentAmount: 1000, targetAmount: 1000 })}
        contributions={[]}
        onEditGoal={vi.fn()}
        onDeleteGoal={vi.fn()}
        onAddContribution={vi.fn()}
        onEditContribution={vi.fn()}
        onDeleteContribution={vi.fn()}
      />
    );

    expect(screen.getByTestId('milestone-segment-100')).toHaveAttribute('data-reached', 'true');
    expect(screen.queryByTestId('savings-next-milestone')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/sectionErrorBoundary.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SectionErrorBoundary } from '../components/ui/SectionErrorBoundary';

function CrashingWidget({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Chart render failure');
  }
  return <div>Widget analytique opérationnel</div>;
}

describe('SectionErrorBoundary (Error Boundaries granulaires)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('isole un widget en erreur sans bloquer les éléments voisins et récupère via « Réessayer »', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const onRetry = vi.fn();
    let shouldThrow = true;

    const { rerender } = render(
      <div>
        <SectionErrorBoundary variant="widget" sectionLabel="Tendances" onRetry={onRetry}>
          <CrashingWidget shouldThrow={shouldThrow} />
        </SectionErrorBoundary>
        <button type="button">Saisir une dépense</button>
      </div>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Tendances/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saisir une dépense' })).toBeInTheDocument();

    shouldThrow = false;
    rerender(
      <div>
        <SectionErrorBoundary variant="widget" sectionLabel="Tendances" onRetry={onRetry}>
          <CrashingWidget shouldThrow={shouldThrow} />
        </SectionErrorBoundary>
        <button type="button">Saisir une dépense</button>
      </div>
    );

    fireEvent.click(screen.getByRole('button', { name: /Réessayer/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Widget analytique opérationnel')).toBeInTheDocument();
  });

  it('se réinitialise automatiquement lorsque resetKey change (changement d’onglet ou de période)', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const { rerender } = render(
      <SectionErrorBoundary variant="tab" resetKey="budget-2026-12">
        <CrashingWidget shouldThrow={true} />
      </SectionErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();

    rerender(
      <SectionErrorBoundary variant="tab" resetKey="enveloppes-2026-12">
        <CrashingWidget shouldThrow={false} />
      </SectionErrorBoundary>
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Widget analytique opérationnel')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/serenityAndAllocationTarget.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AllocationDonutCard } from '../features/analytics/AllocationDonut';
import {
  AllocationTargetSheet,
  rebalanceAllocationPercentages
} from '../features/analytics/AllocationTargetSheet';
import { SerenityDetailSheet } from '../features/analytics/SerenityDetailSheet';
import { SerenityScoreCard } from '../features/analytics/SerenityScoreCard';
import type { SerenityScoreAnalytics } from '../types/budget.types';

const sampleSerenity: SerenityScoreAnalytics = {
  status: 'ready',
  score: 76,
  level: 'solide',
  levelLabel: 'Solide',
  levelDescription: 'De très bonnes bases, encore 1 ou 2 ajustements.',
  deltaFromPreviousMonth: 6,
  pillars: [
    {
      key: 'zero_based',
      label: 'Équilibre Base Zéro',
      score: 20,
      maxScore: 20,
      detail: 'Équilibré à 0,00 €'
    },
    {
      key: 'envelopes',
      label: 'Maîtrise des enveloppes',
      score: 16,
      maxScore: 20,
      detail: '1 enveloppe dépassée'
    },
    {
      key: 'allocation',
      label: 'Répartition vs Ma Cible',
      score: 18,
      maxScore: 20,
      detail: 'Aligné avec votre cible 50/30/20'
    },
    {
      key: 'savings',
      label: "Effort d'épargne",
      score: 14,
      maxScore: 20,
      detail: '14 % épargnés (cible 20 %)'
    },
    {
      key: 'runway',
      label: 'Matelas de sécurité',
      score: 8,
      maxScore: 10,
      detail: '2.4 mois de matelas'
    }
  ],
  tips: [
    {
      pillarKey: 'savings',
      message: "Ajoutez 120 € d'épargne ce mois-ci (+6 pts)",
      potentialGain: 6,
      actionTab: 'savings'
    }
  ],
  allocationComparison: {
    target: { preset: 'classic', fixedPct: 50, variablePct: 30, savingsPct: 20 },
    actual: { fixedPct: 52, variablePct: 34, savingsPct: 14 }
  },
  history: [
    { periodId: 'p1', month: 10, year: 2026, label: 'oct. 26', score: 70 },
    { periodId: 'p2', month: 11, year: 2026, label: 'nov. 26', score: 76 }
  ]
};

describe('Étape 87 — Indice de Sérénité & Répartition Cible Personnalisable', () => {
  it('maintient strictement un total de 100 % lors du rééquilibrage automatique', () => {
    const next = rebalanceAllocationPercentages(
      { fixedPct: 50, variablePct: 30, savingsPct: 20 },
      'fixedPct',
      60
    );
    expect(next.fixedPct + next.variablePct + next.savingsPct).toBe(100);
    expect(next.fixedPct).toBe(60);

    const locked = rebalanceAllocationPercentages(
      { fixedPct: 60, variablePct: 25, savingsPct: 15 },
      'savingsPct',
      25,
      'fixedPct'
    );
    expect(locked.fixedPct).toBe(60);
    expect(locked.savingsPct).toBe(25);
    expect(locked.variablePct).toBe(15);
  });

  it('permet de choisir un profil type ou de sauvegarder une cible personnalisée dans AllocationTargetSheet', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <AllocationTargetSheet
        isOpen
        onClose={onClose}
        plannedIncome={3000}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByText(/Loyer élevé/i));
    expect(screen.getByText('65 %')).toBeInTheDocument();
    expect(screen.getByText('25 %')).toBeInTheDocument();
    expect(screen.getByText('10 %')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enregistrer ma cible/i }));
    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        preset: 'tight',
        fixedPct: 65,
        variablePct: 25,
        savingsPct: 10
      });
    });
    expect(onClose).toHaveBeenCalled();
  });

  it('affiche la cible personnalisée et le bouton d’édition dans AllocationDonutCard', () => {
    const onEditTarget = vi.fn();
    render(
      <AllocationDonutCard
        allocation={{
          totalOutflows: 2000,
          plannedIncome: 2500,
          items: [
            {
              key: 'fixed',
              label: 'Fixe',
              color: '#8B5CF6',
              amount: 1200,
              percentage: 60,
              incomeSharePercentage: 48
            },
            {
              key: 'variable',
              label: 'Variable',
              color: '#3B82F6',
              amount: 500,
              percentage: 25,
              incomeSharePercentage: 20
            },
            {
              key: 'savings',
              label: 'Épargne',
              color: '#22C55E',
              amount: 300,
              percentage: 15,
              incomeSharePercentage: 12
            }
          ]
        }}
        allocationTarget={{ preset: 'tight', fixedPct: 65, variablePct: 25, savingsPct: 10 }}
        onEditTarget={onEditTarget}
      />
    );

    expect(screen.getByText(/Cible 65\/25\/10/)).toBeInTheDocument();
    expect(screen.getByText(/\(cible 65%\)/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Modifier ma répartition cible/i }));
    expect(onEditTarget).toHaveBeenCalledTimes(1);
  });

  it('affiche SerenityScoreCard et SerenityDetailSheet avec les 5 piliers et les conseils', () => {
    const onOpenDetail = vi.fn();
    render(<SerenityScoreCard serenityScore={sampleSerenity} onOpenDetail={onOpenDetail} />);

    expect(screen.getByText('76')).toBeInTheDocument();
    expect(screen.getByText('Solide')).toBeInTheDocument();
    expect(screen.getByText(/\+6 pts vs mois dernier/)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Ouvrir le détail de l'indice de sérénité/i })
    );
    expect(onOpenDetail).toHaveBeenCalledTimes(1);

    render(
      <SerenityDetailSheet
        isOpen
        onClose={vi.fn()}
        serenityScore={sampleSerenity}
        onEditAllocationTarget={vi.fn()}
      />
    );

    expect(screen.getByText('76 / 100')).toBeInTheDocument();
    expect(screen.getByText('Équilibre Base Zéro')).toBeInTheDocument();
    expect(screen.getByText(/Réel vs Ma cible \(50\/30\/20\)/)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/services.test.ts`

```ts
import { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from 'axios';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiClient, getApiErrorMessage } from '../services/api';
import {
  fetchMe,
  loginUser,
  regenerateRecoveryKey,
  registerUser,
  requestPasswordResetCode,
  updateMe,
  updatePassword
} from '../services/auth.service';
import {
  createBudget,
  deleteBudget,
  extractInviteCodeFromInput,
  generateBudgetInvite,
  joinBudgetByCode,
  listBudgets,
  removeBudgetMember,
  updateBudget,
  updateContributionSplit
} from '../services/budget.service';
import { useAuthStore } from '../store/useAuthStore';
import { downloadRecoveryKeyFile, validateStrongPassword } from '../utils/format';

afterEach(() => {
  useAuthStore.getState().clearSession();
  vi.restoreAllMocks();
});

describe('Services API & Intercepteur JWT', () => {
  it('injecte le header Authorization Bearer lorsque le jeton JWT est présent', async () => {
    useAuthStore.getState().setSession('jwt-secret-token', {
      id: 'u1',
      email: 'alice@eparnio.fr',
      displayName: 'Alice',
      avatarEmoji: '👩',
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const adapterSpy = vi.fn(async (config: InternalAxiosRequestConfig) => ({
      data: { status: 'ok', budgets: [] },
      status: 200,
      statusText: 'OK',
      headers: {},
      config
    }));

    const originalAdapter = apiClient.defaults.adapter;
    apiClient.defaults.adapter = adapterSpy;
    try {
      await listBudgets();
    } finally {
      apiClient.defaults.adapter = originalAdapter;
    }

    expect(adapterSpy).toHaveBeenCalledTimes(1);
    const passedConfig = adapterSpy.mock.calls[0]?.[0];
    expect(passedConfig?.headers.Authorization).toBe('Bearer jwt-secret-token');
  });

  it('extrait proprement les messages d’erreur Axios (details, message) et génériques', () => {
    const detailedErr = new AxiosError(
      'Bad Request',
      '400',
      undefined,
      undefined,
      {
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: { headers: new AxiosHeaders() },
        data: {
          status: 'error',
          message: 'Données invalides',
          details: [{ message: 'Le mot de passe doit contenir au moins 8 caractères' }]
        }
      }
    );

    expect(getApiErrorMessage(detailedErr)).toBe(
      'Le mot de passe doit contenir au moins 8 caractères'
    );

    const apiMsgErr = new AxiosError('Unauthorized', '401', undefined, undefined, {
      status: 401,
      statusText: 'Unauthorized',
      headers: {},
      config: { headers: new AxiosHeaders() },
      data: { status: 'error', message: 'E-mail ou mot de passe incorrect' }
    });
    expect(getApiErrorMessage(apiMsgErr)).toBe('E-mail ou mot de passe incorrect');

    expect(getApiErrorMessage(new Error('Erreur réseau'))).toBe('Erreur réseau');
    expect(getApiErrorMessage(null, 'Erreur par défaut')).toBe('Erreur par défaut');
  });

  it('délègue les appels auth.service et budget.service vers apiClient', async () => {
    const postSpy = vi.spyOn(apiClient, 'post').mockResolvedValue({
      data: { status: 'ok', budget: { id: 'b2' } }
    });
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: { status: 'ok', user: { id: 'u1' } }
    });
    const patchSpy = vi.spyOn(apiClient, 'patch').mockResolvedValue({
      data: { status: 'ok', user: { id: 'u1' }, budget: { id: 'b1' }, message: 'ok' }
    });
    const deleteSpy = vi.spyOn(apiClient, 'delete').mockResolvedValue({
      data: { status: 'ok', message: 'deleted' }
    });

    await registerUser({ email: 'a@b.fr', password: 'Password123!', displayName: 'Alice' });
    await loginUser({ email: 'a@b.fr', password: 'Password123!' });
    await fetchMe();
    await updateMe({ displayName: 'Alice 2' });
    await updatePassword({ currentPassword: 'old', newPassword: 'Password123!' });
    await regenerateRecoveryKey();
    await requestPasswordResetCode('a@b.fr');
    await createBudget({ name: 'Couple', type: 'shared' });
    await updateBudget('b1', { name: 'Perso' });
    await deleteBudget('b1');
    await generateBudgetInvite('b1');
    await joinBudgetByCode('https://eparnio.app/?invite=code99');
    await updateContributionSplit('b1', { contributionMode: 'equal_50_50' });
    await removeBudgetMember('b1', 'u2');

    expect(extractInviteCodeFromInput('  ab12cd34  ')).toBe('AB12CD34');
    expect(extractInviteCodeFromInput('https://eparnio.app/?invite=pair88')).toBe('PAIR88');
    expect(postSpy).toHaveBeenCalledTimes(7);
    expect(postSpy).toHaveBeenCalledWith('/auth/recovery-key');
    expect(postSpy).toHaveBeenCalledWith('/auth/password/forgot', { email: 'a@b.fr' });
    expect(postSpy).toHaveBeenCalledWith('/budgets/b1/invite');
    expect(postSpy).toHaveBeenCalledWith('/budgets/join/CODE99');
    expect(getSpy).toHaveBeenCalledWith('/auth/me');
    expect(patchSpy).toHaveBeenCalledTimes(4);
    expect(deleteSpy).toHaveBeenCalledTimes(2);
    expect(deleteSpy).toHaveBeenCalledWith('/budgets/b1/members/u2');
  });

  it('valide la robustesse des mots de passe via validateStrongPassword', () => {
    expect(validateStrongPassword('Ab1')).toBeTruthy();
    expect(validateStrongPassword('toutminuscule1')).toBe(
      'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre.'
    );
    expect(validateStrongPassword('TOUTMAJUSCULE1')).toBe(
      'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre.'
    );
    expect(validateStrongPassword('SansChiffreAa')).toBe(
      'Le mot de passe doit contenir au moins 1 majuscule, 1 minuscule et 1 chiffre.'
    );
    expect(validateStrongPassword('MotDePasseSolide9!')).toBeUndefined();
  });

  it('télécharge localement la clé de récupération via downloadRecoveryKeyFile', () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const appendSpy = vi.spyOn(document.body, 'appendChild');
    downloadRecoveryKeyFile('EPAR-AB12-CD34', 'camille@eparnio.fr');

    expect(clickSpy).toHaveBeenCalledTimes(1);
    const link = appendSpy.mock.calls[0]?.[0] as HTMLAnchorElement;
    expect(link.download).toBe('eparnio-cle-recuperation.txt');
  });
});

import {
  createEnvelope,
  deleteEnvelope,
  reorderEnvelopes,
  updateEnvelope
} from '../services/envelope.service';
import {
  createGoal,
  createGoalWithdrawal,
  deleteGoal,
  deleteGoalWithdrawal,
  updateGoal,
  updateGoalWithdrawal
} from '../services/goal.service';
import { getPeriodByMonth } from '../services/period.service';
import {
  createTransaction,
  deleteTransaction,
  updateTransaction
} from '../services/transaction.service';

describe('Services API (envelopes, goals, periods, transactions)', () => {
  it('appelle correctement les endpoints envelope, goal, period et transaction', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValue({ data: {} });
    const postSpy = vi.spyOn(apiClient, 'post').mockResolvedValue({ data: {} });
    const patchSpy = vi.spyOn(apiClient, 'patch').mockResolvedValue({ data: {} });
    const deleteSpy = vi.spyOn(apiClient, 'delete').mockResolvedValue({ data: {} });

    await createEnvelope('p-1', {
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      allocatedAmount: 300,
      date: '2026-11-01',
      isRecurring: false
    });
    await updateEnvelope('p-1', 'e-1', { allocatedAmount: 350 });
    await reorderEnvelopes('p-1', ['e-1']);
    await deleteEnvelope('p-1', 'e-1');

    await createGoal('b-1', {
      name: 'Vacances',
      icon: '✈️',
      color: '#38BDF8',
      targetAmount: 1000
    });
    await updateGoal('b-1', 'g-1', { targetAmount: 1200 });
    await deleteGoal('b-1', 'g-1');
    await createGoalWithdrawal('b-1', 'g-1', { amount: 100, label: 'Billet' });
    await updateGoalWithdrawal('b-1', 'g-1', 'w-1', { amount: 120 });
    await deleteGoalWithdrawal('b-1', 'g-1', 'w-1');

    await getPeriodByMonth('b-1', 2026, 11);

    await createTransaction('p-1', {
      envelopeId: 'e-1',
      label: 'Pain',
      amount: 2.5,
      date: '2026-11-02'
    });
    await updateTransaction('p-1', 't-1', { amount: 3 });
    await deleteTransaction('p-1', 't-1');

    expect(getSpy).toHaveBeenCalled();
    expect(postSpy).toHaveBeenCalled();
    expect(patchSpy).toHaveBeenCalled();
    expect(deleteSpy).toHaveBeenCalled();
  });
});

```

---

## `frontend/src/__tests__/setup.ts`

```ts
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

if (typeof HTMLDialogElement !== 'undefined') {
  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute('open', '');
    };
  }

  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
      queueMicrotask(() => {
        this.dispatchEvent(new Event('close'));
      });
    };
  }
}

afterEach(() => {
  cleanup();
});

```

---

## `frontend/src/__tests__/sharedBudget.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ShareBudgetModal } from '../components/layout/BudgetSwitcher';
import { ContributionCalculatorSheet } from '../features/shared-budget/ContributionCalculatorSheet';
import { InvitePartnerSheet } from '../features/shared-budget/InvitePartnerSheet';
import { MembersList } from '../features/shared-budget/MembersList';
import { QrCodeModal } from '../features/shared-budget/QrCodeModal';
import * as analyticsService from '../services/analytics.service';
import * as budgetService from '../services/budget.service';
import * as goalService from '../services/goal.service';
import * as periodService from '../services/period.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type { BudgetPeriod, BudgetSpace, UserProfile } from '../types/budget.types';
import { buildQrMatrix } from '../utils/qrCode';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn(),
    generateBudgetInvite: vi.fn(),
    joinBudgetByCode: vi.fn(),
    updateContributionSplit: vi.fn(),
    removeBudgetMember: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

vi.mock('../services/goal.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/goal.service')>();
  return {
    ...actual,
    listGoals: vi.fn()
  };
});

vi.mock('../services/analytics.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/analytics.service')>();
  return {
    ...actual,
    getPeriodAnalytics: vi.fn()
  };
});

function normalizeSpaces(value: string): string {
  return value.replace(/\u202f|\u00a0/g, ' ');
}

function renderWithQuery(ui: React.ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

const sampleUser: UserProfile = {
  id: 'u-johann',
  email: 'johann@eparnio.fr',
  displayName: 'Johann',
  avatarEmoji: '🧑',
  hasCompletedOnboarding: true,
  preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
};

const sharedBudget: BudgetSpace = {
  id: 'budget-shared-1',
  name: 'Budget Couple',
  type: 'shared',
  ownerId: 'u-johann',
  contributionMode: 'equal_50_50',
  inviteCode: 'COUPLE26',
  budgetStartDay: 1,
  members: [
    {
      userId: 'u-johann',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      role: 'owner',
      color: '#7C3AED',
      declaredMonthlyIncome: 2400,
      joinedAt: '2026-01-01T00:00:00.000Z'
    },
    {
      userId: 'u-claire',
      displayName: 'Claire',
      avatarEmoji: '👩',
      role: 'editor',
      color: '#EC4899',
      declaredMonthlyIncome: 1600,
      joinedAt: '2026-01-02T00:00:00.000Z'
    }
  ]
};

const samplePeriod: BudgetPeriod = {
  id: 'period-1',
  budgetId: 'budget-shared-1',
  year: 2026,
  month: 3,
  label: 'Mars 2026',
  startDate: '2026-03-01T00:00:00.000Z',
  endDate: '2026-03-31T23:59:59.999Z',
  summary: {
    plannedIncome: 2000,
    plannedFixedCharges: 1200,
    plannedEnvelopes: 500,
    plannedSavings: 300,
    spentVariables: 0,
    remainingToAllocate: 0,
    remainingToLive: 800
  }
};

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  sessionStorage.clear();
  window.history.replaceState({}, '', '/');
  vi.clearAllMocks();
});

describe('Étape 7 — Partage Complet (QR Code, Lien, Membres, Calculateur 50/50 & Prorata)', () => {
  it('génère un QR Code SVG déterministe client-side et gère ShareBudgetModal & QrCodeModal', async () => {
    const user = userEvent.setup();
    const matrix = buildQrMatrix('https://eparnio.app/?invite=COUPLE26');
    expect(matrix.length).toBeGreaterThanOrEqual(21);
    expect(matrix[0]?.[0]).toBe(true); // Finder pattern coin supérieur gauche

    const onGenerateInvite = vi.fn().mockResolvedValue('NEWCODE9');

    renderWithQuery(
      <ShareBudgetModal
        isOpen
        budget={sharedBudget}
        onGenerateInvite={onGenerateInvite}
        onClose={vi.fn()}
      />
    );

    expect(
      screen.getByText('Partagez votre espace Eparnio avec vos proches !')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Scanner le QR Code' }));
    expect(
      await screen.findByRole('img', { name: 'QR Code d’invitation pour Budget Couple' })
    ).toBeInTheDocument();
    expect(screen.getByText('COUPLE26')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Régénérer un nouveau code' }));
    await waitFor(() => {
      expect(onGenerateInvite).toHaveBeenCalledWith('budget-shared-1');
    });
    expect(await screen.findByText('NEWCODE9')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Copier le lien complet' }));
    expect(await screen.findByText('URL d’invitation copiée !')).toBeInTheDocument();
  });

  it('rend QrCodeModal de manière autonome et permet la fermeture', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <QrCodeModal
        isOpen
        budgetName="Colocation"
        inviteCode="COLOC77"
        inviteUrl="https://eparnio.app/?invite=COLOC77"
        onClose={onClose}
      />
    );

    expect(screen.getByRole('img', { name: 'QR Code d’invitation pour Colocation' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('permet de rejoindre un budget depuis un lien complet saisi manuellement', async () => {
    const user = userEvent.setup();
    const onJoined = vi.fn();
    vi.mocked(budgetService.joinBudgetByCode).mockResolvedValue({
      status: 'ok',
      alreadyMember: false,
      budget: sharedBudget
    });

    renderWithQuery(
      <InvitePartnerSheet isOpen initialCode="" onClose={vi.fn()} onJoined={onJoined} />
    );

    await user.type(
      screen.getByLabelText('Code ou lien d’invitation'),
      'https://eparnio.app/?invite=couple26'
    );
    expect(screen.getByText('Code détecté : COUPLE26')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Rejoindre cet espace' }));
    await waitFor(() => {
      expect(budgetService.joinBudgetByCode).toHaveBeenCalledWith('COUPLE26');
      expect(onJoined).toHaveBeenCalledWith(sharedBudget);
    });
  });

  it('détecte automatiquement ?invite= dans App et ouvre le tiroir pré-rempli', async () => {
    window.history.replaceState({}, '', '/?invite=AUTOJOIN');
    useAuthStore.getState().setSession('jwt-1', sampleUser);
    vi.mocked(budgetService.listBudgets).mockResolvedValue([sharedBudget]);
    vi.mocked(periodService.getPeriodByMonth).mockResolvedValue({
      status: 'ok',
      period: samplePeriod,
      envelopes: []
    });
    vi.mocked(goalService.listGoals).mockResolvedValue({ status: 'ok', goals: [] });
    vi.mocked(analyticsService.getPeriodAnalytics).mockResolvedValue({
      status: 'ok',
      analytics: analyticsService.buildClientPeriodAnalytics(samplePeriod, [], sharedBudget, sampleUser)
    });

    renderWithQuery(<App />);
    expect(await screen.findByText('Rejoindre un espace partagé')).toBeInTheDocument();
    expect(screen.getByText('Code détecté : AUTOJOIN')).toBeInTheDocument();
  });

  it('gère MembersList (rôles, régénération du code, retrait et départ volontaire)', async () => {
    const user = userEvent.setup();
    const onChangeMemberRole = vi.fn();
    const onRemoveMember = vi.fn();
    const onRegenerateInvite = vi.fn();

    const { rerender } = render(
      <MembersList
        members={sharedBudget.members}
        ownerId="u-johann"
        currentUserId="u-johann"
        inviteCode="COUPLE26"
        onChangeMemberRole={onChangeMemberRole}
        onRemoveMember={onRemoveMember}
        onRegenerateInvite={onRegenerateInvite}
      />
    );

    expect(screen.getByText('Membres (2)')).toBeInTheDocument();
    expect(screen.getByText('Propriétaire')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Rôle de Claire'), 'viewer');
    expect(onChangeMemberRole).toHaveBeenCalledWith('u-claire', 'viewer');

    await user.click(screen.getByRole('button', { name: 'Retirer Claire' }));
    expect(onRemoveMember).toHaveBeenCalledWith('u-claire');

    await user.click(
      screen.getByRole('button', { name: 'Régénérer le code (révoquer l’ancien lien)' })
    );
    expect(onRegenerateInvite).toHaveBeenCalledTimes(1);

    // Vue d'un membre non-propriétaire : bouton Quitter
    rerender(
      <MembersList
        members={sharedBudget.members}
        ownerId="u-johann"
        currentUserId="u-claire"
        onRemoveMember={onRemoveMember}
      />
    );
    await user.click(screen.getByRole('button', { name: 'Quitter cet espace partagé' }));
    expect(onRemoveMember).toHaveBeenCalledWith('u-claire');
  });

  it('calcule en direct la répartition 50/50 puis Prorata 60/40 et enregistre via updateContributionSplit', async () => {
    const user = userEvent.setup();
    vi.mocked(budgetService.updateContributionSplit).mockResolvedValue({
      status: 'ok',
      budget: { ...sharedBudget, contributionMode: 'income_prorata' },
      split: {
        mode: 'income_prorata',
        targetAmount: 2000,
        totalDeclaredIncome: 4000,
        members: []
      }
    });

    const { container } = renderWithQuery(
      <ContributionCalculatorSheet
        isOpen
        budget={sharedBudget}
        periodId="period-1"
        defaultTargetAmount={2000}
        currentUserId="u-johann"
        onClose={vi.fn()}
      />
    );

    // En mode initial 50/50 sur 2 000 € -> 1 000,00 € chacun
    expect(screen.getAllByText('50 %')).toHaveLength(2);
    expect(
      normalizeSpaces(container.textContent ?? '')
    ).toContain('1 000,00 €');

    // Bascule vers Prorata des salaires (2400 € vs 1600 € -> 60% / 40% soit 1 200 € / 800 €)
    await user.click(screen.getByRole('button', { name: 'Prorata des salaires' }));
    expect(screen.getByText('60 %')).toBeInTheDocument();
    expect(screen.getByText('40 %')).toBeInTheDocument();
    const text = normalizeSpaces(container.textContent ?? '');
    expect(text).toContain('1 200,00 €');
    expect(text).toContain('800,00 €');

    // Met à jour le salaire de Claire à 2400 -> repasse à 50 % / 50 %
    const claireIncomeInput = screen.getByLabelText('Revenu net mensuel de Claire (€)');
    await user.clear(claireIncomeInput);
    await user.type(claireIncomeInput, '2400');
    expect(screen.getAllByText('50 %')).toHaveLength(2);

    // Remet Claire à 1600 et valide
    await user.clear(claireIncomeInput);
    await user.type(claireIncomeInput, '1600');
    await user.click(screen.getByRole('button', { name: 'Appliquer cette répartition' }));

    await waitFor(() => {
      expect(budgetService.updateContributionSplit).toHaveBeenCalledWith('budget-shared-1', {
        contributionMode: 'income_prorata',
        targetAmount: 2000,
        periodId: 'period-1',
        applyToPeriod: true,
        members: [
          { userId: 'u-johann', declaredMonthlyIncome: 2400 },
          { userId: 'u-claire', declaredMonthlyIncome: 1600 }
        ]
      });
    });
  });
});

```

---

## `frontend/src/__tests__/sharedSettlementAndActivity.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  computeSettlementSuggestion,
  MemberBreakdownCard
} from '../features/analytics/MemberBreakdownCard';
import { SharedActivityCard } from '../features/analytics/SharedActivityCard';
import type { EnvelopeItem, MemberBreakdownItem } from '../types/budget.types';

describe('Étape 23 — Améliorations Budget Commun (Équilibrage & Activité)', () => {
  const members: MemberBreakdownItem[] = [
    {
      userId: 'u1',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      color: '#8B5CF6',
      role: 'owner',
      incomeContributed: 1500,
      fixedChargesPaid: 600,
      variableExpensesPaid: 200,
      savingsContributed: 0,
      expensesPaid: 800,
      netBalance: 700,
      incomeSharePercentage: 50,
      expensesSharePercentage: 80
    },
    {
      userId: 'u2',
      displayName: 'Claire',
      avatarEmoji: '👩',
      color: '#EC4899',
      role: 'editor',
      incomeContributed: 1500,
      fixedChargesPaid: 0,
      variableExpensesPaid: 200,
      savingsContributed: 0,
      expensesPaid: 200,
      netBalance: 1300,
      incomeSharePercentage: 50,
      expensesSharePercentage: 20
    }
  ];

  it('calcule qui doit à qui et permet de marquer comme réglé', async () => {
    const user = userEvent.setup();
    const suggestion = computeSettlementSuggestion(members);
    expect(suggestion).toEqual({ fromName: 'Claire', toName: 'Johann', amount: 300 });

    render(<MemberBreakdownCard members={members} currentUserId="u1" />);
    expect(screen.getAllByText(/Claire/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Marquer comme réglé/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Marquer comme réglé/i }));
    expect(screen.getByText(/Équilibre réglé pour ce mois/i)).toBeInTheDocument();
  });

  it('affiche SharedActivityCard avec les dernières activités du foyer', () => {
    const envelopes: EnvelopeItem[] = [
      {
        id: 'e1',
        budgetId: 'b1',
        budgetPeriodId: 'p1',
        pillar: 'variable_envelope',
        name: 'Courses',
        icon: '🛒',
        color: '#34D399',
        allocatedAmount: 400,
        spentOrPaidAmount: 120,
        date: '2026-11-10',
        isRecurring: true,
        isPaid: false,
        order: 0
      }
    ];

    render(<SharedActivityCard envelopes={envelopes} />);
    expect(screen.getByText('Activité récente du foyer')).toBeInTheDocument();
    expect(screen.getByText('Courses')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/smartCategorizer.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import type { EnvelopeItem } from '../types/budget.types';
import type { PayeeRule } from '../utils/applyPayeeRules';
import {
  normalizeMerchantLabel,
  suggestEnvelope
} from '../utils/smartCategorizer';

function makeEnvelope(id: string, name: string): EnvelopeItem {
  return {
    id,
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name,
    icon: '🛒',
    color: '#7C3AED',
    pillar: 'variable_envelope',
    allocatedAmount: 300,
    spentOrPaidAmount: 0,
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  };
}

const ENVELOPES: EnvelopeItem[] = [
  makeEnvelope('env-courses', 'Courses'),
  makeEnvelope('env-resto', 'Restaurants'),
  makeEnvelope('env-transport', 'Transport'),
  makeEnvelope('env-sante', 'Santé'),
  makeEnvelope('env-custom', 'Miam Perso')
];

describe('normalizeMerchantLabel', () => {
  it('strips accents, dates, numbers, apostrophes, asterisks, and punctuation', () => {
    expect(normalizeMerchantLabel('CB CARREFOUR MARKET 12/05/2026 #42')).toBe(
      'cb carrefour market'
    );
    expect(normalizeMerchantLabel('Boulangerie Été - 75011')).toBe('boulangerie ete');
    expect(normalizeMerchantLabel("UBER*EATS L'ATELIER")).toBe('uber eats l atelier');
  });
});

describe('suggestEnvelope', () => {
  it('prioritizes explicit Payee Rules over history and dictionary', () => {
    const rules: PayeeRule[] = [
      {
        id: 'rule-1',
        budgetId: 'budget-1',
        pattern: 'carrefour',
        matchType: 'contains',
        transactionType: 'expense',
        targetEnvelopeName: 'Restaurants',
        isActive: true,
        addTags: [],
        autoExcludeFromImport: false,
        order: 0
      }
    ];

    const result = suggestEnvelope({
      rawLabel: 'CB CARREFOUR MARKET 12/05',
      envelopes: ENVELOPES,
      rules,
      history: [{ label: 'Carrefour', envelopeId: 'env-transport' }]
    });

    expect(result).toEqual({
      envelopeId: 'env-resto',
      confidence: 1,
      source: 'rule'
    });
  });

  it('uses personal history before dictionary when no rule matches', () => {
    const result = suggestEnvelope({
      rawLabel: 'Chez Luigi 42',
      envelopes: ENVELOPES,
      history: [
        { label: 'Chez Luigi', envelopeId: 'env-custom', type: 'expense' }
      ]
    });

    expect(result).not.toBeNull();
    expect(result?.envelopeId).toBe('env-custom');
    expect(result?.source).toBe('history');
    expect(result?.confidence).toBeGreaterThanOrEqual(0.9);
  });

  it('handles OCR-truncated labels via fuzzy prefix matching', () => {
    const result = suggestEnvelope({
      rawLabel: 'CB CARR 12/05 PARIS',
      envelopes: ENVELOPES
    });

    expect(result).not.toBeNull();
    expect(result?.envelopeId).toBe('env-courses');
    expect(result?.source).toBe('dictionary');
  });

  it('works on cold start with dictionary fallback', () => {
    expect(
      suggestEnvelope({ rawLabel: 'SNCF Voyageurs', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-transport');
    expect(
      suggestEnvelope({ rawLabel: 'Pharmacie du Parc', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-sante');
    expect(
      suggestEnvelope({ rawLabel: 'Uber Eats', envelopes: ENVELOPES })?.envelopeId
    ).toBe('env-resto');
  });

  it('returns null for unknown labels and avoids short 3-letter prefix false positives', () => {
    expect(
      suggestEnvelope({ rawLabel: 'ZZZ XYWZ 99', envelopes: ENVELOPES })
    ).toBeNull();
    expect(
      suggestEnvelope({ rawLabel: 'Barbier Central', envelopes: ENVELOPES })
    ).toBeNull();
    expect(
      suggestEnvelope({ rawLabel: '   ', envelopes: ENVELOPES })
    ).toBeNull();
  });

  it('uses frequency-weighted majority voting in personal history', () => {
    const result = suggestEnvelope({
      rawLabel: 'Amazon',
      envelopes: ENVELOPES,
      history: [
        { label: 'Amazon', envelopeId: 'env-custom', type: 'expense' },
        { label: 'Amazon', envelopeId: 'env-courses', type: 'expense' },
        { label: 'Amazon', envelopeId: 'env-courses', type: 'expense' }
      ]
    });

    expect(result?.envelopeId).toBe('env-courses');
    expect(result?.source).toBe('history');
  });

  it('prefers direct envelope name match inside label over generic store dictionary match', () => {
    const envsWithFuel = [...ENVELOPES, makeEnvelope('env-carburant', 'Carburant')];
    const result = suggestEnvelope({
      rawLabel: 'Carrefour - Carburant',
      envelopes: envsWithFuel
    });

    expect(result?.envelopeId).toBe('env-carburant');
  });
});

```

---

## `frontend/src/__tests__/splitTransaction.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type { EnvelopeItem, TransactionItem } from '../types/budget.types';

const ENVELOPES = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Courses',
    allocatedAmount: 300,
    spentOrPaidAmount: 50,
    icon: '🛒',
    color: '#22C55E',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: 'variable_envelope',
    name: 'Maison',
    allocatedAmount: 200,
    spentOrPaidAmount: 0,
    icon: '🏠',
    color: '#3B82F6',
    date: '2026-11-01',
    isPaid: false,
    isRecurring: false
  }
] as unknown as EnvelopeItem[];

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.classList.remove('dark');
});

describe('Étape 33 — Fractionnement de Ticket (Frontend)', () => {
  it('répartit un ticket sur 2 enveloppes avec calcul live du reste à répartir (mode clair)', async () => {
    const onSplitSubmit = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();

    render(
      <AddExpenseSheet
        isOpen={true}
        onClose={onClose}
        envelopes={ENVELOPES}
        onSplitSubmit={onSplitSubmit}
        onSubmit={vi.fn()}
      />
    );

    // Saisir un total de 100 €
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chiffre 0' }));

    fireEvent.change(screen.getByLabelText(/Nom/i), {
      target: { value: 'Leclerc' }
    });

    // Ouvrir Plus d'options puis activer le mode fractionné
    fireEvent.click(screen.getByRole('button', { name: /Options avancées/i }));
    fireEvent.click(screen.getByRole('button', { name: /Répartir sur plusieurs enveloppes/i }));

    fireEvent.change(screen.getByLabelText('Montant part 1'), { target: { value: '70' } });
    expect(screen.getByText(/30,00\s*€/)).toBeInTheDocument();

    // Compléter la dernière part en 1 tap
    fireEvent.click(screen.getByRole('button', { name: 'Compléter' }));
    expect(screen.getByText(/^0,00\s*€$/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ajouter/i }));

    await waitFor(() => {
      expect(onSplitSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          label: 'Leclerc',
          parts: [
            { envelopeId: 'env-1', amount: 70 },
            { envelopeId: 'env-2', amount: 30 }
          ]
        })
      );
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it('affiche le badge ✂️ Ticket partagé dans TransactionHistory (mode sombre)', () => {
    document.documentElement.classList.add('dark');

    const txs: TransactionItem[] = [
      {
        id: 'tx-1',
        budgetId: 'budget-1',
        budgetPeriodId: 'period-1',
        envelopeId: 'env-1',
        authorId: 'user-1',
        paidByUserId: 'user-1',
        type: 'expense',
        amount: 70,
        label: 'Leclerc',
        date: '2026-11-12T00:00:00.000Z',
        splitGroupId: 'group-1'
      }
    ];

    render(
      <TransactionHistory
        transactions={txs}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );
    expect(screen.getByText('✂️ Ticket partagé')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/step156.test.tsx`

```tsx
import { QueryClient } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  BudgetActionsProvider,
  useBudgetActionsContext,
  useOptionalBudgetActionsContext,
  type BudgetActionsContextValue
} from '../contexts/BudgetActionsContext';
import {
  attachQueryCachePersister,
  clearPersistedQueryCache,
  hydrateQueryCache
} from '../lib/queryCachePersister';

describe('Étape 156 — Tests unitaires Frontend (queryCachePersister & BudgetActionsContext)', () => {
  describe('queryCachePersister', () => {
    it('reste sans effet (no-op sécurisé) lorsque IndexedDB n’est pas disponible', async () => {
      const queryClient = new QueryClient();
      await expect(hydrateQueryCache(queryClient)).resolves.toBeUndefined();
      await expect(clearPersistedQueryCache()).resolves.toBeUndefined();
      const unsubscribe = attachQueryCachePersister(queryClient);
      expect(typeof unsubscribe).toBe('function');
      unsubscribe();
    });
  });

  describe('BudgetActionsContext', () => {
    function OptionalConsumer() {
      const ctx = useOptionalBudgetActionsContext();
      return <span data-testid="optional-ctx">{ctx ? 'present' : 'absent'}</span>;
    }

    function RequiredConsumer() {
      const ctx = useBudgetActionsContext();
      return (
        <button type="button" onClick={() => ctx.showToastMessage('ok')}>
          trigger
        </button>
      );
    }

    it('retourne null avec useOptionalBudgetActionsContext hors provider', () => {
      render(<OptionalConsumer />);
      expect(screen.getByTestId('optional-ctx').textContent).toBe('absent');
    });

    it('fournit les actions via BudgetActionsProvider', () => {
      const showToastMessage = vi.fn();
      const mockValue = {
        actions: {} as BudgetActionsContextValue['actions'],
        mutations: {} as BudgetActionsContextValue['mutations'],
        modals: {} as BudgetActionsContextValue['modals'],
        exportHandlers: {} as BudgetActionsContextValue['exportHandlers'],
        showToastMessage,
        onCoverOverspend: vi.fn()
      } satisfies BudgetActionsContextValue;

      render(
        <BudgetActionsProvider value={mockValue}>
          <OptionalConsumer />
          <RequiredConsumer />
        </BudgetActionsProvider>
      );

      expect(screen.getByTestId('optional-ctx').textContent).toBe('present');
      screen.getByRole('button', { name: 'trigger' }).click();
      expect(showToastMessage).toHaveBeenCalledWith('ok');
    });
  });
});

```

---

## `frontend/src/__tests__/subscriptions.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { SubscriptionsSummaryCard } from '../features/budget/SubscriptionsSummaryCard';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';
import {
  computeAnnualizedCost,
  isLikelySubscriptionName,
  summarizeSubscriptions
} from '../utils/subscriptionUtils';

const sampleSummary: BudgetPeriodSummary = {
  plannedIncome: 3000,
  plannedFixedCharges: 1100,
  plannedEnvelopes: 800,
  plannedSavings: 400,
  spentVariables: 200,
  remainingToAllocate: 700,
  remainingToLive: 1300
};

const sampleFixedCharges: EnvelopeItem[] = [
  {
    id: 'fc-loyer',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Loyer',
    icon: '🏠',
    color: '#8B5CF6',
    allocatedAmount: 900,
    spentOrPaidAmount: 900,
    date: '2026-12-01T12:00:00.000Z',
    isRecurring: true,
    isSubscription: false,
    recurrenceFrequency: 'monthly',
    isPaid: true,
    order: 0
  },
  {
    id: 'fc-netflix',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Netflix',
    icon: '🍿',
    color: '#EF4444',
    allocatedAmount: 13.49,
    spentOrPaidAmount: 0,
    date: '2026-12-05T12:00:00.000Z',
    isRecurring: true,
    isSubscription: true,
    recurrenceFrequency: 'monthly',
    isPaid: false,
    order: 1
  },
  {
    id: 'fc-prime',
    budgetId: 'b-1',
    budgetPeriodId: 'p-1',
    pillar: 'fixed_charge',
    name: 'Amazon Prime',
    icon: '📦',
    color: '#3B82F6',
    allocatedAmount: 69.9,
    spentOrPaidAmount: 69.9,
    date: '2026-12-10T12:00:00.000Z',
    isRecurring: true,
    isSubscription: true,
    recurrenceFrequency: 'yearly',
    isPaid: true,
    order: 2
  }
];

describe('Étape 95 — Vue Dédiée Abonnements (coût annuel & simulateur)', () => {
  it('détecte les libellés d’abonnements et calcule les coûts annuels par fréquence', () => {
    expect(isLikelySubscriptionName('Netflix Standard')).toBe(true);
    expect(isLikelySubscriptionName('Basic-Fit Duo')).toBe(true);
    expect(isLikelySubscriptionName('Loyer appartement')).toBe(false);

    expect(computeAnnualizedCost(13.49, 'monthly')).toBe(161.88);
    expect(computeAnnualizedCost(30, 'quarterly')).toBe(120);
    expect(computeAnnualizedCost(50, 'semiannual')).toBe(100);
    expect(computeAnnualizedCost(69.9, 'yearly')).toBe(69.9);

    const summary = summarizeSubscriptions(sampleFixedCharges, 3000);
    expect(summary.count).toBe(2);
    expect(summary.totalAnnual).toBe(231.78);
    expect(summary.items[0]?.envelope.name).toBe('Netflix');
  });

  it('affiche la synthèse annuelle et simule les économies de résiliation', async () => {
    const user = userEvent.setup();
    render(
      <SubscriptionsSummaryCard
        fixedCharges={sampleFixedCharges}
        plannedIncome={3000}
      />
    );

    expect(screen.getByText(/231,78\s*€/)).toBeInTheDocument();
    expect(screen.getByText(/Simulateur de résiliation/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Netflix/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/161,88/);
  });

  it('expose l’onglet Abonnements (2) dans FixedChargesList', async () => {
    const user = userEvent.setup();
    render(
      <FixedChargesList
        items={sampleFixedCharges}
        summary={sampleSummary}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
      />
    );

    const subsBtn = screen.getByRole('button', { name: /Abonnements\s*2/i });
    await user.click(subsBtn);
    expect(screen.getByText(/Vue Abonnements/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/swipeGestures.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import type { EnvelopeItem } from '../types/budget.types';

const sampleItem: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'fixed_charge',
  name: 'Loyer',
  icon: '🏠',
  color: '#38BDF8',
  allocatedAmount: 850,
  spentOrPaidAmount: 0,
  rolloverEnabled: false,
  rolloverMode: 'positive_only',
  rolloverAmount: 0,
  date: '2026-03-05T00:00:00.000Z',
  isRecurring: true,
  recurrenceFrequency: 'monthly',
  isPaid: false,
  order: 0,
  createdAt: '2026-03-01T00:00:00.000Z',
  updatedAt: '2026-03-01T00:00:00.000Z'
};

describe('Gestes tactiles natifs (Swipe — Étape 116)', () => {
  it('déclenche onTogglePaid sur CheckableListCard après un swipe droite >= 64px', () => {
    const onTogglePaid = vi.fn();
    const onEdit = vi.fn();

    const { container } = render(
      <CheckableListCard item={sampleItem} onEdit={onEdit} onTogglePaid={onTogglePaid} />
    );

    const swipeRoot = container.firstElementChild as HTMLElement;
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 20, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 100, clientY: 104 }] });
    fireEvent.touchEnd(swipeRoot);

    expect(onTogglePaid).toHaveBeenCalledTimes(1);
    expect(onTogglePaid).toHaveBeenCalledWith(sampleItem);
    expect(onEdit).not.toHaveBeenCalled();
  });

  it('ignore un swipe vertical ou trop court sur CheckableListCard', () => {
    const onTogglePaid = vi.fn();
    const { container } = render(
      <CheckableListCard item={sampleItem} onEdit={vi.fn()} onTogglePaid={onTogglePaid} />
    );

    const swipeRoot = container.firstElementChild as HTMLElement;
    // Scroll vertical
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 50, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 60, clientY: 200 }] });
    fireEvent.touchEnd(swipeRoot);
    expect(onTogglePaid).not.toHaveBeenCalled();

    // Swipe horizontal trop court (< 64px)
    fireEvent.touchStart(swipeRoot, { touches: [{ clientX: 50, clientY: 100 }] });
    fireEvent.touchMove(swipeRoot, { touches: [{ clientX: 85, clientY: 102 }] });
    fireEvent.touchEnd(swipeRoot);
    expect(onTogglePaid).not.toHaveBeenCalled();
  });

  it('navigue vers le mois précédent (swipe droite) et suivant (swipe gauche) sur PeriodSelector', () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();

    render(
      <PeriodSelector
        label="Mars 2026"
        onPrevious={onPrevious}
        onNext={onNext}
      />
    );

    const pill = screen.getByText('Mars 2026').closest('div') as HTMLElement;

    // Swipe vers la droite -> mois précédent
    fireEvent.touchStart(pill, { touches: [{ clientX: 40, clientY: 50 }] });
    fireEvent.touchMove(pill, { touches: [{ clientX: 110, clientY: 52 }] });
    fireEvent.touchEnd(pill);
    expect(onPrevious).toHaveBeenCalledTimes(1);

    // Swipe vers la gauche -> mois suivant
    fireEvent.touchStart(pill, { touches: [{ clientX: 140, clientY: 50 }] });
    fireEvent.touchMove(pill, { touches: [{ clientX: 60, clientY: 52 }] });
    fireEvent.touchEnd(pill);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/swipeToAction.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type { EnvelopeItem, TransactionItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';

const mockTx: TransactionItem = {
  id: 'tx-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  envelopeId: 'env-1',
  authorId: 'u-1',
  paidByUserId: 'u-1',
  amount: 34.5,
  label: 'Boulangerie',
  date: '2026-12-10',
  type: 'expense'
};

const mockFixedCharge: EnvelopeItem = {
  id: 'fc-1',
  budgetId: 'b-1',
  budgetPeriodId: 'p-1',
  name: 'Loyer',
  pillar: 'fixed_charge',
  allocatedAmount: 850,
  spentOrPaidAmount: 0,
  icon: '🏠',
  color: '#7C3AED',
  date: '2026-12-05',
  isRecurring: true,
  isPaid: false,
  order: 0
};

describe('Étape 163 — Gestes tactiles Swipe-to-Action', () => {
  it('TransactionHistory révèle Modifier/Supprimer au swipe vers la gauche avec haptique puis referme au swipe vers la droite', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <TransactionHistory
        transactions={[mockTx]}
        onEditTransaction={onEdit}
        onDeleteTransaction={onDelete}
      />
    );

    const row = screen.getByRole('listitem');
    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();

    fireEvent.touchStart(row, { touches: [{ clientX: 200, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 120, clientY: 52 }] });
    fireEvent.touchEnd(row);

    expect(hapticSpy).toHaveBeenCalledWith('light');
    expect(screen.getByRole('button', { name: /Modifier Boulangerie/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Supprimer Boulangerie/i })).toBeInTheDocument();

    // Swipe vers la droite pour refermer
    fireEvent.touchStart(row, { touches: [{ clientX: 100, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 150, clientY: 50 }] });
    fireEvent.touchEnd(row);

    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();
    hapticSpy.mockRestore();
  });

  it('TransactionHistory ignore un geste vertical (scroll) sans révéler les actions', () => {
    render(
      <TransactionHistory
        transactions={[mockTx]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    const row = screen.getByRole('listitem');
    fireEvent.touchStart(row, { touches: [{ clientX: 150, clientY: 50 }] });
    fireEvent.touchMove(row, { touches: [{ clientX: 145, clientY: 140 }] });
    fireEvent.touchEnd(row);

    expect(screen.queryByRole('button', { name: /Modifier Boulangerie/i })).not.toBeInTheDocument();
  });

  it('CheckableListCard pointe une dépense fixe au swipe vers la droite avec haptique', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onTogglePaid = vi.fn();

    const { container } = render(
      <CheckableListCard
        item={mockFixedCharge}
        onEdit={vi.fn()}
        onTogglePaid={onTogglePaid}
      />
    );

    const cardWrapper = container.firstElementChild as HTMLElement;
    fireEvent.touchStart(cardWrapper, { touches: [{ clientX: 20, clientY: 40 }] });
    fireEvent.touchMove(cardWrapper, { touches: [{ clientX: 100, clientY: 42 }] });
    fireEvent.touchEnd(cardWrapper);

    expect(hapticSpy).toHaveBeenCalledWith('medium');
    expect(onTogglePaid).toHaveBeenCalledWith(mockFixedCharge);
    hapticSpy.mockRestore();
  });
});

```

---

## `frontend/src/__tests__/tags.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TagInput } from '../components/ui/TagInput';
import { TagAnalyticsCard } from '../features/analytics/TagAnalyticsCard';
import { TagDetailModal } from '../features/analytics/TagDetailModal';
import * as analyticsService from '../services/analytics.service';

describe('Étape 36 — Tags Transversaux & Suivi Visuel (Frontend)', () => {
  it('permet d’ajouter, suggérer et retirer des tags via TagInput', () => {
    const onChange = vi.fn();
    render(
      <TagInput
        tags={['pro']}
        onChange={onChange}
        suggestions={['vacances-ete', 'pro']}
      />
    );

    expect(screen.getByText('#pro')).toBeInTheDocument();
    fireEvent.click(screen.getByText('+ #vacances-ete'));
    expect(onChange).toHaveBeenCalledWith(['pro', 'vacances-ete']);
  });

  it('affiche TagAnalyticsCard et ouvre TagDetailModal avec les graphiques', async () => {
    vi.spyOn(analyticsService, 'getTagDetailAnalytics').mockResolvedValue({
      tag: 'vacances-ete',
      totalAmount: 100,
      count: 2,
      byEnvelope: [
        {
          envelopeId: 'e1',
          envelopeName: 'Courses',
          envelopeIcon: '🛒',
          envelopeColor: '#22C55E',
          amount: 60,
          percentage: 60
        },
        {
          envelopeId: 'e2',
          envelopeName: 'Transports',
          envelopeIcon: '🚆',
          envelopeColor: '#3B82F6',
          amount: 40,
          percentage: 40
        }
      ],
      byMonth: [{ year: 2026, month: 8, label: 'Août 26', amount: 100 }],
      transactions: [
        {
          id: 't1',
          label: 'Pique-nique plage',
          amount: 60,
          date: '2026-08-10T12:00:00.000Z',
          envelopeId: 'e1',
          envelopeName: 'Courses',
          envelopeIcon: '🛒',
          envelopeColor: '#22C55E',
          month: 8,
          year: 2026
        }
      ]
    });

    const onSelectTag = vi.fn();
    render(
      <>
        <TagAnalyticsCard
          tags={[{ tag: 'vacances-ete', totalAmount: 100, count: 2 }]}
          onSelectTag={onSelectTag}
        />
        <TagDetailModal
          isOpen
          budgetId="b1"
          tag="vacances-ete"
          onClose={vi.fn()}
        />
      </>
    );

    fireEvent.click(screen.getAllByText('#vacances-ete', { exact: false })[0]);
    expect(onSelectTag).toHaveBeenCalledWith('vacances-ete');

    expect(await screen.findByText('Répartition par enveloppe')).toBeInTheDocument();
    expect(screen.getByText('Évolution mois par mois')).toBeInTheDocument();
    expect(screen.getByText('Pique-nique plage')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/technicalReliability.test.tsx`

```tsx
import { QueryClient } from '@tanstack/react-query';
import { describe, expect, it, vi } from 'vitest';
import { roundCurrency, sumCurrency } from '../utils/currency';
import { invalidateBudgetCaches } from '../utils/queryInvalidation';

describe('Fiabilité technique : arrondi monétaire & invalidation centralisée (Étape 84)', () => {
  it('arrondit correctement les cas limites flottants et protège contre NaN/Infinity', () => {
    expect(roundCurrency(0.1 + 0.2)).toBe(0.3);
    expect(roundCurrency(1.005)).toBe(1.01);
    expect(roundCurrency(-12.345)).toBe(-12.34);
    expect(roundCurrency(Number.NaN)).toBe(0);
    expect(roundCurrency(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it('additionne proprement un tableau de montants avec sumCurrency', () => {
    expect(sumCurrency([0.1, 0.2, 19.99, Number.NaN])).toBe(20.29);
    expect(sumCurrency([])).toBe(0);
  });

  it('invalide exactement les clés attendues pour chaque scope', async () => {
    const qc = new QueryClient();
    const spy = vi.spyOn(qc, 'invalidateQueries').mockResolvedValue();

    await invalidateBudgetCaches(qc, 'goals');
    const goalKeys = spy.mock.calls.map((call) => (call[0]?.queryKey as string[])[0]);
    expect(goalKeys).toEqual(['goals', 'period', 'analytics', 'net-worth']);

    spy.mockClear();
    await invalidateBudgetCaches(qc, 'period');
    const periodKeys = spy.mock.calls.map((call) => (call[0]?.queryKey as string[])[0]);
    expect(periodKeys).toContain('envelopes');
    expect(periodKeys).toContain('transactions');
    expect(periodKeys).toContain('analytics');
  });
});

```

---

## `frontend/src/__tests__/todayCashFlowAlert.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetTodayView } from '../features/budget/BudgetTodayView';
import * as calendarService from '../services/calendar.service';

const baseForecast: calendarService.CashFlowForecastData = {
  budgetId: 'b1',
  months: 3,
  startDateKey: '2026-03-01',
  endDateKey: '2026-06-01',
  startingBalance: 1000,
  balanceSource: 'checking_account',
  selectedAccountId: null,
  checkingAccounts: [],
  monthlyVariableBudget: 400,
  estimatedNonRecurringIncome: 0,
  autoEstimatedNonRecurringIncome: 0,
  incomeEstimationSource: 'none',
  incomeEstimationMonthsCount: 0,
  minBalance: 500,
  minBalanceDate: '2026-03-20',
  minBalanceWithVariables: 300,
  minBalanceWithVariablesDate: '2026-03-20',
  endBalance: 900,
  endBalanceWithVariables: 600,
  overdraftDaysCount: 0,
  overdraftDaysCountWithVariables: 0,
  points: [],
  majorEvents: [],
};

function renderToday(onGoToCalendar = vi.fn()) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return {
    onGoToCalendar,
    ...render(
      <QueryClientProvider client={client}>
        <BudgetTodayView
          budgetId="b1"
          onGoToCalendar={onGoToCalendar}
          dailyBudget={{
            startDate: '2026-03-01',
            endDate: '2026-03-31',
            referenceDate: '2026-03-16',
            totalDays: 31,
            daysRemaining: 15,
            dailyAmount: 35,
            remainingToLive: 525,
          }}
          remainingToAllocate={0}
          variableEnvelopes={[]}
          fixedCharges={[]}
        />
      </QueryClientProvider>
    ),
  };
}

describe('BudgetTodayView — Alerte Préventive de Trésorerie (Étape 118)', () => {
  it('affiche une alerte découvert rouge avec bouton Voir la courbe', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      ...baseForecast,
      minBalanceWithVariables: -145,
      minBalanceWithVariablesDate: '2026-03-18',
    });

    const { onGoToCalendar } = renderToday();

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Risque de découvert');
      expect(screen.getByRole('alert')).toHaveTextContent('18/03/2026');
    });

    fireEvent.click(screen.getByRole('button', { name: 'Voir la courbe →' }));
    expect(onGoToCalendar).toHaveBeenCalledTimes(1);
  });

  it('affiche une alerte échéance ambre si une grosse échéance périodique arrive sous 30 jours', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      ...baseForecast,
      majorEvents: [
        {
          dateKey: '2026-03-20',
          label: 'Assurance auto',
          emoji: '🚗',
          amount: -600,
          pillar: 'fixed_charge',
          recurrenceFrequency: 'yearly',
          kind: 'periodic',
        },
      ],
    });

    renderToday();

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Échéance à venir');
      expect(screen.getByRole('alert')).toHaveTextContent('Assurance auto');
      expect(screen.getByRole('alert')).toHaveTextContent('20/03/2026');
    });
  });

  it('ne rend aucune alerte si le solde reste positif et aucune échéance sous 30 jours', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue(baseForecast);

    renderToday();

    await waitFor(() => {
      expect(calendarService.fetchCashFlowForecast).toHaveBeenCalled();
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/todayView.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetTodayView } from '../features/budget/BudgetTodayView';
import type { EnvelopeItem } from '../types/budget.types';
import { getNextUpcomingFixedCharge, selectTopDailyEnvelopes } from '../utils/todayView';

function renderWithQuery(ui: ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

function makeEnvelope(overrides: Partial<EnvelopeItem>): EnvelopeItem {
  return {
    id: overrides.id ?? 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    pillar: overrides.pillar ?? 'variable_envelope',
    name: overrides.name ?? 'Courses',
    icon: overrides.icon ?? '🛒',
    color: overrides.color ?? '#3B82F6',
    allocatedAmount: overrides.allocatedAmount ?? 400,
    spentOrPaidAmount: overrides.spentOrPaidAmount ?? 100,
    date: overrides.date ?? '2026-12-01T00:00:00.000Z',
    isRecurring: false,
    isPaid: overrides.isPaid ?? false,
    order: 0,
    ...overrides
  };
}

describe("Étape 91 — Vue Aujourd'hui (todayView & BudgetTodayView)", () => {
  it('sélectionne en priorité les enveloppes épinglées puis complète jusqu’à 3', () => {
    const envs = [
      makeEnvelope({ id: '1', name: 'Courses', allocatedAmount: 500, spentOrPaidAmount: 100 }),
      makeEnvelope({ id: '2', name: 'Sorties', allocatedAmount: 200, spentOrPaidAmount: 180 }),
      makeEnvelope({ id: '3', name: 'Carburant', allocatedAmount: 150, spentOrPaidAmount: 30 }),
      makeEnvelope({ id: '4', name: 'Loisirs', allocatedAmount: 100, spentOrPaidAmount: 0 })
    ];

    const selected = selectTopDailyEnvelopes(envs, ['Loisirs'], 3);
    expect(selected.map((e) => e.name)).toEqual(['Loisirs', 'Sorties', 'Courses']);
  });

  it('retourne la prochaine charge fixe non payée sous 5 jours', () => {
    const ref = new Date('2026-12-01T12:00:00.000Z');
    const charges = [
      makeEnvelope({
        id: 'f1',
        pillar: 'fixed_charge',
        name: 'Internet',
        isPaid: true,
        date: '2026-12-02T00:00:00.000Z'
      }),
      makeEnvelope({
        id: 'f2',
        pillar: 'fixed_charge',
        name: 'Loyer',
        isPaid: false,
        date: '2026-12-03T00:00:00.000Z'
      }),
      makeEnvelope({
        id: 'f3',
        pillar: 'fixed_charge',
        name: 'Assurance',
        isPaid: false,
        date: '2026-12-20T00:00:00.000Z'
      })
    ];

    const next = getNextUpcomingFixedCharge(charges, ref, 5);
    expect(next?.envelope.name).toBe('Loyer');
    expect(next?.daysUntilDue).toBe(2);
  });

  it('affiche le Hero, les 3 enveloppes, la prochaine charge fixe et déclenche les actions', () => {
    const onSelectEnvelopeForExpense = vi.fn();
    const onToggleFixedChargePaid = vi.fn();
    const onOpenQuickAdd = vi.fn();
    const todayIso = new Date().toISOString();

    const variableEnvelopes = [
      makeEnvelope({ id: 'v1', name: 'Courses', allocatedAmount: 400, spentOrPaidAmount: 150 }),
      makeEnvelope({ id: 'v2', name: 'Sorties', allocatedAmount: 150, spentOrPaidAmount: 50 })
    ];
    const fixedCharges = [
      makeEnvelope({
        id: 'f1',
        pillar: 'fixed_charge',
        name: 'Loyer',
        allocatedAmount: 850,
        isPaid: false,
        date: todayIso
      })
    ];

    renderWithQuery(
      <BudgetTodayView
        dailyBudget={{
          daysRemaining: 12,
          totalDays: 30,
          dailyAmount: 28.5,
          remainingToLive: 342,
          startDate: todayIso,
          endDate: todayIso,
          referenceDate: todayIso
        }}
        remainingToAllocate={0}
        variableEnvelopes={variableEnvelopes}
        fixedCharges={fixedCharges}
        onSelectEnvelopeForExpense={onSelectEnvelopeForExpense}
        onToggleFixedChargePaid={onToggleFixedChargePaid}
        onOpenQuickAdd={onOpenQuickAdd}
      />
    );

    expect(screen.getByText(/Budget du jour disponible/i)).toBeInTheDocument();
    expect(screen.getByText(/J-12 avant la fin du cycle/i)).toBeInTheDocument();
    expect(screen.getByText(/Équilibre 0 € ✓/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Courses'));
    expect(onSelectEnvelopeForExpense).toHaveBeenCalledWith(variableEnvelopes[0]);

    fireEvent.click(screen.getByRole('button', { name: /Pointer Loyer comme payée/i }));
    expect(onToggleFixedChargePaid).toHaveBeenCalledWith(fixedCharges[0]);

    fireEvent.click(screen.getByRole('button', { name: /Saisir une dépense/i }));
    expect(onOpenQuickAdd).toHaveBeenCalledTimes(1);
  });

  it('affiche les Favoris 1-Tap sur la Vue Aujourd’hui et permet la saisie instantanée + Annuler', async () => {
    const onInstantQuickAdd = vi.fn().mockResolvedValue({ transactionId: 'tx-99' });
    const onUndoInstantQuickAdd = vi.fn().mockResolvedValue(undefined);
    const coursesEnv = makeEnvelope({ id: 'env-1', name: 'Courses', icon: '🛒', allocatedAmount: 400, spentOrPaidAmount: 100 });

    renderWithQuery(
      <BudgetTodayView
        dailyBudget={{
          startDate: '2026-12-01T00:00:00.000Z',
          endDate: '2026-12-31T23:59:59.999Z',
          referenceDate: '2026-12-10T12:00:00.000Z',
          totalDays: 31,
          daysRemaining: 21,
          remainingToLive: 630,
          dailyAmount: 30
        }}
        remainingToAllocate={0}
        variableEnvelopes={[coursesEnv]}
        fixedCharges={[]}
        quickTemplates={[
          { id: 'tpl-1', label: 'Boulangerie', envelopeName: 'Courses', defaultAmount: 4.5, order: 0 }
        ]}
        onInstantQuickAdd={onInstantQuickAdd}
        onUndoInstantQuickAdd={onUndoInstantQuickAdd}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Boulangerie/i }));
    expect(onInstantQuickAdd).toHaveBeenCalledTimes(1);

    const toast = await screen.findByRole('status');
    expect(toast).toHaveTextContent(/Boulangerie/);

    fireEvent.click(screen.getByRole('button', { name: /Annuler/i }));
    expect(onUndoInstantQuickAdd).toHaveBeenCalledWith('tx-99');
  });
});

```

---

## `frontend/src/__tests__/touchDragReorder.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import { EnvelopesList } from '../features/budget/EnvelopesList';
import { reorderIds, useTouchDragReorder } from '../hooks/useTouchDragReorder';
import type { BudgetPeriodSummary, EnvelopeItem } from '../types/budget.types';
import * as haptics from '../utils/haptics';

const mockSummary: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 800,
  plannedSavings: 700,
  spentVariables: 250,
  remainingToAllocate: 0,
  remainingToLive: 550
};

const mockEnvelopes: EnvelopeItem[] = [
  {
    id: 'env-1',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Courses',
    pillar: 'variable_envelope',
    allocatedAmount: 400,
    spentOrPaidAmount: 120,
    icon: '🛒',
    color: '#3B82F6',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 0
  },
  {
    id: 'env-2',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Restaurants',
    pillar: 'variable_envelope',
    allocatedAmount: 200,
    spentOrPaidAmount: 80,
    icon: '🍽️',
    color: '#EC4899',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 1
  },
  {
    id: 'env-3',
    budgetId: 'budget-1',
    budgetPeriodId: 'period-1',
    name: 'Transports',
    pillar: 'variable_envelope',
    allocatedAmount: 200,
    spentOrPaidAmount: 50,
    icon: '🚗',
    color: '#6366F1',
    date: '2026-12-01',
    isRecurring: false,
    isPaid: false,
    order: 2
  }
];

function DragHarness({
  ids,
  onReorder
}: {
  ids: string[];
  onReorder: (next: string[]) => void;
}) {
  const { draggingId, overId, registerItemRef, getHandleProps } = useTouchDragReorder({
    items: ids,
    onReorder,
    axis: 'y'
  });

  return (
    <div>
      {ids.map((id, idx) => (
        <div
          key={id}
          data-testid={`item-${id}`}
          data-dragging={draggingId === id ? 'true' : 'false'}
          data-over={overId === id ? 'true' : 'false'}
          ref={(node) => {
            if (node) {
              node.getBoundingClientRect = () =>
                ({
                  top: idx * 60,
                  bottom: (idx + 1) * 60,
                  left: 0,
                  right: 300,
                  width: 300,
                  height: 60,
                  x: 0,
                  y: idx * 60,
                  toJSON: () => ({})
                }) as DOMRect;
            }
            registerItemRef(id)(node);
          }}
        >
          <button type="button" data-testid={`handle-${id}`} {...getHandleProps(id)}>
            {id}
          </button>
        </div>
      ))}
    </div>
  );
}

describe('Étape 161 — Drag & Drop tactile pour réorganiser', () => {
  it('reorderIds déplace un identifiant vers la position cible sans muter le tableau', () => {
    const initial = ['a', 'b', 'c', 'd'];
    expect(reorderIds(initial, 'a', 'c')).toEqual(['b', 'c', 'a', 'd']);
    expect(reorderIds(initial, 'd', 'b')).toEqual(['a', 'd', 'b', 'c']);
    expect(reorderIds(initial, 'b', 'b')).toEqual(['a', 'b', 'c', 'd']);
    expect(initial).toEqual(['a', 'b', 'c', 'd']);
  });

  it('useTouchDragReorder réordonne sur pointerdown -> pointermove -> pointerup avec haptique', () => {
    const hapticSpy = vi.spyOn(haptics, 'triggerHaptic').mockImplementation(() => {});
    const onReorder = vi.fn();

    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent(
      handleA,
      new MouseEvent('pointerdown', { bubbles: true, clientX: 50, clientY: 20, button: 0 })
    );
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'true');
    expect(hapticSpy).toHaveBeenCalledWith('light');

    // Déplacement vers l'élément c (y = 140 dans [120, 180])
    fireEvent(
      handleA,
      new MouseEvent('pointermove', { bubbles: true, clientX: 50, clientY: 140 })
    );
    expect(screen.getByTestId('item-c')).toHaveAttribute('data-over', 'true');

    fireEvent(
      handleA,
      new MouseEvent('pointerup', { bubbles: true, clientX: 50, clientY: 140 })
    );
    expect(onReorder).toHaveBeenCalledWith(['b', 'c', 'a']);
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'false');

    hapticSpy.mockRestore();
  });

  it('useTouchDragReorder annule proprement sur pointercancel sans appeler onReorder', () => {
    const onReorder = vi.fn();
    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent.pointerDown(handleA, { pointerId: 1, clientX: 50, clientY: 20, button: 0 });
    fireEvent.pointerMove(handleA, { pointerId: 1, clientX: 50, clientY: 140 });
    fireEvent.pointerCancel(handleA, { pointerId: 1 });

    expect(onReorder).not.toHaveBeenCalled();
    expect(screen.getByTestId('item-a')).toHaveAttribute('data-dragging', 'false');
  });

  it('useTouchDragReorder supporte le réordonnancement clavier (ArrowDown / ArrowUp)', () => {
    const onReorder = vi.fn();
    render(<DragHarness ids={['a', 'b', 'c']} onReorder={onReorder} />);

    const handleA = screen.getByTestId('handle-a');
    fireEvent.keyDown(handleA, { key: 'ArrowDown' });
    expect(onReorder).toHaveBeenCalledWith(['b', 'a', 'c']);
  });

  it('EnvelopesList active le mode réorganisation et persiste le nouvel ordre via onReorder', () => {
    const onReorder = vi.fn();
    render(
      <EnvelopesList
        items={mockEnvelopes}
        summary={mockSummary}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
        onReorder={onReorder}
      />
    );

    const reorderButton = screen.getByRole('button', { name: /Réorganiser les enveloppes/i });
    fireEvent.click(reorderButton);

    const coursesHandle = screen.getByRole('button', { name: /Réorganiser Courses/i });
    fireEvent.keyDown(coursesHandle, { key: 'ArrowRight' });

    expect(onReorder).toHaveBeenCalledWith(['env-2', 'env-1', 'env-3']);
  });

  it('BudgetDashboardConfigSheet expose une poignée de réorganisation tactile sur les widgets', () => {
    const onSave = vi.fn();
    render(
      <BudgetDashboardConfigSheet
        isOpen
        onClose={vi.fn()}
        budgetViewMode="advanced"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    const handles = screen.getAllByRole('button', { name: /Réorganiser /i });
    expect(handles.length).toBeGreaterThanOrEqual(2);

    // Déplace le premier widget d'un cran vers le bas au clavier
    fireEvent.keyDown(handles[0]!, { key: 'ArrowDown' });
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/transactionDuplicate.test.tsx`

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type { TransactionItem } from '../types/budget.types';

const SAMPLE_TX: TransactionItem = {
  id: 'tx-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  envelopeId: 'env-1',
  authorId: 'user-1',
  amount: 14.5,
  label: 'Boulangerie',
  date: '2026-12-01T10:00:00.000Z',
  type: 'expense',
  paidByUserId: 'user-1',
  notes: 'Pain + croissants',
  tags: ['matin']
};

describe('TransactionHistory — action rapide Dupliquer aujourd’hui', () => {
  it('affiche le bouton Dupliquer lors de la sélection et appelle onDuplicateTransaction', async () => {
    const onDuplicate = vi.fn().mockResolvedValue(undefined);
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        onEditTransaction={onEdit}
        onDuplicateTransaction={onDuplicate}
        onDeleteTransaction={onDelete}
      />
    );

    // Non affiché avant sélection
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();

    // Sélection de la ligne
    fireEvent.click(screen.getByText('Boulangerie'));

    const duplicateButton = screen.getByRole('button', { name: /Dupliquer Boulangerie/i });
    expect(duplicateButton).toBeInTheDocument();

    fireEvent.click(duplicateButton);

    await waitFor(() => {
      expect(onDuplicate).toHaveBeenCalledTimes(1);
      expect(onDuplicate).toHaveBeenCalledWith(SAMPLE_TX);
    });

    // La barre d'actions se referme après duplication
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();
  });

  it('n’affiche pas le bouton Dupliquer si onDuplicateTransaction n’est pas fourni (période clôturée)', () => {
    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Boulangerie'));
    expect(screen.queryByRole('button', { name: /Dupliquer Boulangerie/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Modifier Boulangerie/i })).toBeInTheDocument();
  });

  it('désactive le bouton Dupliquer lorsque isDuplicating est vrai', () => {
    render(
      <TransactionHistory
        transactions={[SAMPLE_TX]}
        isDuplicating={true}
        onEditTransaction={vi.fn()}
        onDuplicateTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Boulangerie'));
    expect(screen.getByRole('button', { name: /Dupliquer Boulangerie/i })).toBeDisabled();
  });
});

```

---

## `frontend/src/__tests__/ui-layout.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { BottomNav } from '../components/layout/BottomNav';
import { MobileShell } from '../components/layout/MobileShell';
import { PeriodSelector } from '../components/layout/PeriodSelector';
import { QuickAddButton } from '../components/layout/QuickAddButton';
import { TopHeader } from '../components/layout/TopHeader';
import { Badge } from '../components/ui/Badge';
import { BottomSheet } from '../components/ui/BottomSheet';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import { PastelEnvelopeCard, resolvePastelTheme } from '../components/ui/PastelEnvelopeCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { RingGauge } from '../components/ui/RingGauge';
import { CashFlowSummaryCard } from '../features/analytics/CashFlowSummaryCard';
import { DailyBudgetCard } from '../features/analytics/DailyBudgetCard';
import { CREATION_COLOR_SWATCHES } from '../features/budget/SharedFormFields';
import * as budgetService from '../services/budget.service';
import * as periodService from '../services/period.service';
import { useAuthStore } from '../store/useAuthStore';
import { useBudgetStore } from '../store/useBudgetStore';
import type { EnvelopeItem } from '../types/budget.types';
import { formatCurrency, formatMonthLabel } from '../utils/format';
import { LIGHT_THEME_TOKENS } from '../utils/lightTheme';

vi.mock('../services/budget.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/budget.service')>();
  return {
    ...actual,
    listBudgets: vi.fn()
  };
});

vi.mock('../services/period.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/period.service')>();
  return {
    ...actual,
    getPeriodByMonth: vi.fn()
  };
});

afterEach(() => {
  useAuthStore.getState().clearSession();
  useBudgetStore.getState().setActiveBudgetId(null);
  localStorage.clear();
  vi.clearAllMocks();
});

describe('Helpers de formatage Eparnio', () => {
  it('formate les montants en EUR et les libellés de mois en français', () => {
    const formattedAmount = formatCurrency(2240.01).replace(/\u202f|\u00a0/g, ' ');
    expect(formattedAmount).toBe('2 240,01 €');
    expect(formatMonthLabel(new Date(2025, 11, 1))).toBe('Décembre 2025');
  });
});

describe('Briques UI de base', () => {
  it('rend Card, Button et Badge avec les variantes attendues', () => {
    render(
      <Card>
        <Badge tone="emerald">Base Zéro</Badge>
        <Button variant="violet" fullWidth>
          Valider
        </Button>
      </Card>
    );

    expect(screen.getByText('Base Zéro')).toHaveClass('tabular-nums');
    expect(screen.getByRole('button', { name: 'Valider' })).toHaveClass('w-full', 'min-h-11');
  });

  it('rend RingGauge avec le montant formaté au centre et gère les valeurs négatives', () => {
    const { rerender } = render(
      <RingGauge value={1130} max={2000} label="Reste dans les enveloppes" />
    );

    expect(screen.getByText('Reste dans les enveloppes')).toBeInTheDocument();
    const img = screen.getByRole('img', { name: /Reste dans les enveloppes/i });
    expect(img).toBeInTheDocument();

    rerender(<RingGauge value={-50} max={2000} label="Reste dans les enveloppes" />);
    const negativeText = screen.getByText((content) => content.includes('-50,00'));
    expect(negativeText).toHaveClass('text-red-500');
  });

  it('rend ProgressBar bornée entre 0% et 100%', () => {
    render(<ProgressBar value={150} max={100} label="Objectif vacances" />);
    const bar = screen.getByRole('progressbar', { name: 'Objectif vacances' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
  });

  it('ouvre et ferme BottomSheet y compris sur clic extérieur en repli sans closedBy', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { rerender } = render(
      <BottomSheet isOpen onClose={onClose} title="Nouvelle dépense">
        <p>Contenu du tiroir</p>
      </BottomSheet>
    );

    const dialog = screen.getByRole('dialog', { name: 'Nouvelle dépense' });
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAttribute('closedby', 'any');

    await user.click(screen.getByRole('button', { name: 'Fermer le tiroir' }));
    expect(onClose).toHaveBeenCalledTimes(1);

    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({
      top: 400,
      left: 0,
      width: 400,
      height: 300,
      right: 400,
      bottom: 700,
      x: 0,
      y: 400,
      toJSON: () => ({})
    });

    // Clic à l'intérieur de la boîte : ne ferme pas le tiroir
    fireEvent.click(dialog, { clientX: 100, clientY: 500 });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Clic sur le backdrop (hors de la boîte) : ferme le tiroir via le repli
    fireEvent.click(dialog, { clientX: 100, clientY: 100 });
    expect(onClose).toHaveBeenCalledTimes(2);

    rerender(
      <BottomSheet isOpen={false} onClose={onClose} title="Nouvelle dépense">
        <p>Contenu du tiroir</p>
      </BottomSheet>
    );
    expect(dialog).not.toHaveAttribute('open');
  });
});

describe('Layout MobileShell, BottomNav et App', () => {
  it('rend les 5 onglets de BottomNav avec l’onglet actif marqué aria-current="page"', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<BottomNav activeTab="revenus" onChange={onChange} />);

    expect(screen.getByRole('button', { name: 'Revenus' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Budget' })).not.toHaveAttribute('aria-current');

    await user.click(screen.getByRole('button', { name: 'Enveloppes' }));
    expect(onChange).toHaveBeenCalledWith('enveloppes');
  });

  it('permet de naviguer entre les mois, changer d’onglet et masquer le FAB sur Budget', async () => {
    const user = userEvent.setup();
    vi.mocked(budgetService.listBudgets).mockResolvedValue([
      {
        id: 'budget-1',
        name: 'Budget Perso',
        type: 'personal',
        ownerId: 'user-1',
        contributionMode: 'equal_50_50',
        members: [],
        budgetStartDay: 1
      }
    ]);

    vi.mocked(periodService.getPeriodByMonth).mockImplementation(
      async (budgetId, year, month) => ({
        status: 'ok',
        period: {
          id: `period-${year}-${month}`,
          budgetId,
          year,
          month,
          label: formatMonthLabel(new Date(year, month - 1, 1)),
          startDate: new Date(Date.UTC(year, month - 1, 1)).toISOString(),
          endDate: new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)).toISOString(),
          summary: {
            plannedIncome: 0,
            plannedFixedCharges: 0,
            plannedEnvelopes: 0,
            plannedSavings: 0,
            spentVariables: 0,
            remainingToAllocate: 0,
            remainingToLive: 0
          }
        },
        envelopes: []
      })
    );

    useAuthStore.getState().setSession('jwt-valid', {
      id: 'user-1',
      email: 'johann@eparnio.fr',
      displayName: 'Johann',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR',
        budgetStartDay: 1,
        theme: 'light'
      }
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });

    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    const now = new Date();
    const currentMonthDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const previousMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const currentMonthLabel = formatMonthLabel(currentMonthDate);
    const previousMonthLabel = formatMonthLabel(previousMonthDate);

    expect(screen.getByText('Bonjour Johann')).toBeInTheDocument();
    expect(screen.getByText(currentMonthLabel)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ajouter une dépense fixe' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mois précédent' }));
    expect(screen.getByText(previousMonthLabel)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mois suivant' }));
    expect(screen.getByText(currentMonthLabel)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ajouter une dépense fixe' }));
    expect(
      await screen.findByRole('dialog', { name: 'Ajouter une dépense fixe' })
    ).toHaveAttribute('open');
    await user.click(screen.getByRole('button', { name: 'Fermer le tiroir' }));

    await user.click(screen.getByRole('button', { name: 'Budget' }));
    expect(screen.queryByRole('heading', { level: 1, name: 'Budget' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Ajouter/i })).not.toBeInTheDocument();
  });

  it('supporte le gabarit MobileShell autonome avec en-tête et actions', async () => {
    const user = userEvent.setup();
    const onSwitcher = vi.fn();
    render(
      <MobileShell
        firstName="Camille"
        periodLabel="Janvier 2026"
        activeTab="enveloppes"
        sectionTitle="Dépenses variables"
        sectionDescription="Enveloppes du mois"
        onTabChange={vi.fn()}
        onPreviousPeriod={vi.fn()}
        onNextPeriod={vi.fn()}
        onBudgetSwitcherClick={onSwitcher}
      >
        <div>Contenu test</div>
      </MobileShell>
    );

    expect(screen.getByText('Bonjour Camille')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: "Changer d'espace budget" }));
    expect(onSwitcher).toHaveBeenCalledTimes(1);
  });
});

describe('Non-régression du Thème Clair par défaut (Light Mode)', () => {
  it('fige l’intégralité des couleurs, des 11 pastilles et des 5 thèmes pastel dans LIGHT_THEME_TOKENS', () => {
    expect(LIGHT_THEME_TOKENS.surfaces.appBackground).toBe('#F6F7FB');
    expect(LIGHT_THEME_TOKENS.surfaces.cardBackground).toBe('#FFFFFF');
    expect(LIGHT_THEME_TOKENS.surfaces.cardShadow).toBe('0 4px 20px -2px rgba(15, 23, 42, 0.05)');
    expect(LIGHT_THEME_TOKENS.surfaces.sheetBackdrop).toBe('rgba(15, 23, 42, 0.5)');

    expect(LIGHT_THEME_TOKENS.brand.violetPrimary).toBe('#7C3AED');
    expect(LIGHT_THEME_TOKENS.brand.avatarViolet).toBe('#8B3DFF');
    expect(LIGHT_THEME_TOKENS.brand.actionBlue).toBe('#1D7DFA');
    expect(LIGHT_THEME_TOKENS.brand.gaugeBlue).toBe('#3B82F6');
    expect(LIGHT_THEME_TOKENS.brand.gaugeTrack).toBe('#E5E7EB');

    expect(LIGHT_THEME_TOKENS.semantic.successGreen).toBe('#22C55E');
    expect(LIGHT_THEME_TOKENS.semantic.warningAmber).toBe('#F59E0B');
    expect(LIGHT_THEME_TOKENS.semantic.dangerRed).toBe('#EF4444');

    expect(LIGHT_THEME_TOKENS.creationSwatches).toHaveLength(24);
    expect([...LIGHT_THEME_TOKENS.creationSwatches]).toEqual([...CREATION_COLOR_SWATCHES]);

    expect(resolvePastelTheme('#16A34A')).toMatchObject({
      background: LIGHT_THEME_TOKENS.pastelEnvelopes.mint.background,
      ring: LIGHT_THEME_TOKENS.pastelEnvelopes.mint.ring
    });
    expect(resolvePastelTheme('#34D399')).toMatchObject({
      background: LIGHT_THEME_TOKENS.pastelEnvelopes.mint.background,
      ring: LIGHT_THEME_TOKENS.pastelEnvelopes.mint.altRing
    });
    expect(resolvePastelTheme('#38BDF8')).toMatchObject({
      background: LIGHT_THEME_TOKENS.pastelEnvelopes.glacier.background,
      ring: LIGHT_THEME_TOKENS.pastelEnvelopes.glacier.ring
    });
    expect(resolvePastelTheme('#075985')).toMatchObject({
      background: LIGHT_THEME_TOKENS.pastelEnvelopes.glacier.background,
      ring: LIGHT_THEME_TOKENS.pastelEnvelopes.glacier.deepRing
    });
    expect(resolvePastelTheme('#F472B6')).toEqual(LIGHT_THEME_TOKENS.pastelEnvelopes.powderPink);
    expect(resolvePastelTheme('#FCE96A')).toEqual(LIGHT_THEME_TOKENS.pastelEnvelopes.vanilla);
    expect(resolvePastelTheme('#4F46E5')).toEqual(LIGHT_THEME_TOKENS.pastelEnvelopes.lavender);
    expect(resolvePastelTheme('#123456')).toEqual({
      background: '#12345624',
      ring: '#123456'
    });
  });

  it('préserve les classes visuelles du squelette MobileShell, TopHeader, PeriodSelector, BottomNav et FAB en mode clair', () => {
    const { container, rerender } = render(
      <MobileShell
        firstName="Johann"
        activeBudgetName="Budget Perso"
        periodLabel="Décembre 2025"
        activeTab="enveloppes"
        sectionTitle="Dépenses variables"
        sectionDescription="Enveloppes du mois"
        onTabChange={vi.fn()}
        onPreviousPeriod={vi.fn()}
        onNextPeriod={vi.fn()}
        onQuickAdd={vi.fn()}
      >
        <div>Contenu mode clair</div>
      </MobileShell>
    );

    expect(container.firstElementChild).toHaveClass('bg-eparnio-bg');

    const profileBtn = screen.getByRole('button', { name: 'Profil de Johann' });
    const avatarBadge = profileBtn.querySelector('span.rounded-full');
    expect(avatarBadge).toHaveClass('bg-[#8B3DFF]');
    expect(screen.getByText('Bonjour Johann')).toHaveClass('text-slate-900');

    const switcherBtn = screen.getByRole('button', { name: "Changer d'espace budget" });
    expect(switcherBtn).toHaveClass('bg-white', 'text-slate-900', 'shadow-card');

    const periodText = screen.getByText('Décembre 2025');
    expect(periodText).toHaveClass('text-slate-900');
    expect(periodText.parentElement).toHaveClass('bg-white', 'border-slate-100/80', 'shadow-card');
    expect(screen.getByRole('button', { name: 'Mois précédent' })).toHaveClass(
      'bg-slate-50',
      'text-slate-500'
    );

    const nav = screen.getByRole('navigation', { name: 'Navigation principale' });
    expect(nav).toHaveClass('bg-white', 'border-slate-100');
    expect(screen.getByRole('button', { name: 'Enveloppes' })).toHaveClass('text-[#7C3AED]');
    expect(screen.getByRole('button', { name: 'Revenus' })).toHaveClass('text-slate-500');

    const fab = screen.getByRole('button', { name: 'Ajouter dans Dépenses variables' });
    expect(fab).toHaveClass('bg-[#1D7DFA]', 'text-white');

    rerender(
      <>
        <TopHeader firstName="Alice" />
        <PeriodSelector label="Janvier 2026" onPrevious={vi.fn()} onNext={vi.fn()} />
        <QuickAddButton onClick={vi.fn()} ariaLabel="FAB test" />
      </>
    );
    expect(screen.getByText('Bonjour Alice')).toHaveClass('text-slate-900');
    expect(screen.getByRole('button', { name: 'Mois précédent' })).toHaveClass(
      'bg-slate-50',
      'text-slate-500'
    );
    expect(screen.getByRole('button', { name: 'FAB test' })).toHaveClass('bg-[#1D7DFA]');
  });

  it('préserve les couleurs des composants UI et graphiques en mode clair', () => {
    const sampleCharge: EnvelopeItem = {
      id: 'env-fixed-1',
      budgetId: 'budget-1',
      budgetPeriodId: 'period-1',
      pillar: 'fixed_charge',
      name: 'Loyer',
      icon: '🏠',
      color: '#4F46E5',
      allocatedAmount: 850,
      spentOrPaidAmount: 0,
      date: '2025-12-05T00:00:00.000Z',
      isRecurring: true,
      isPaid: false,
      order: 0
    };

    const baseVariableEnvelope: EnvelopeItem = {
      id: 'env-var-1',
      budgetId: 'budget-1',
      budgetPeriodId: 'period-1',
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#16A34A',
      allocatedAmount: 200,
      spentOrPaidAmount: 40,
      date: '2025-12-01T00:00:00.000Z',
      isRecurring: false,
      isPaid: false,
      order: 0
    };

    const { container, rerender } = render(
      <div>
        <Card data-testid="light-card">Contenu carte</Card>
        <Button variant="primary">Btn Primary</Button>
        <Button variant="violet">Btn Violet</Button>
        <Button variant="secondary">Btn Secondary</Button>
        <Button variant="ghost">Btn Ghost</Button>
        <Button variant="danger">Btn Danger</Button>
        <Badge tone="neutral">Badge Neutral</Badge>
        <Badge tone="violet">Badge Violet</Badge>
        <Badge tone="blue">Badge Blue</Badge>
        <Badge tone="emerald">Badge Emerald</Badge>
        <Badge tone="amber">Badge Amber</Badge>
        <Badge tone="red">Badge Red</Badge>
        <RingGauge value={500} max={1000} label="Jauge claire" />
        <ProgressBar value={50} max={100} label="Barre claire" />
        <CheckableListCard
          item={sampleCharge}
          onEdit={vi.fn()}
          onTogglePaid={vi.fn()}
        />
        <PastelEnvelopeCard envelope={baseVariableEnvelope} onSelect={vi.fn()} />
        <CashFlowSummaryCard
          cashFlow={{
            plannedIncome: 3000,
            plannedFixedCharges: 1000,
            plannedEnvelopes: 800,
            spentVariables: 300,
            plannedSavings: 400,
            remainingToLive: 1300
          }}
        />
        <DailyBudgetCard
          dailyBudget={{
            startDate: '2025-12-01T00:00:00.000Z',
            endDate: '2025-12-31T23:59:59.999Z',
            referenceDate: '2025-12-21T00:00:00.000Z',
            totalDays: 31,
            daysRemaining: 10,
            remainingToLive: 250,
            dailyAmount: 25
          }}
        />
      </div>
    );

    expect(screen.getByTestId('light-card')).toHaveClass('bg-white', 'border-slate-100/80', 'shadow-card');

    expect(screen.getByRole('button', { name: 'Btn Primary' })).toHaveClass('bg-eparnio-blue', 'text-white');
    expect(screen.getByRole('button', { name: 'Btn Violet' })).toHaveClass('bg-eparnio-violet', 'text-white');
    expect(screen.getByRole('button', { name: 'Btn Secondary' })).toHaveClass('bg-slate-100', 'text-slate-900');
    expect(screen.getByRole('button', { name: 'Btn Ghost' })).toHaveClass('bg-transparent', 'text-slate-700');
    expect(screen.getByRole('button', { name: 'Btn Danger' })).toHaveClass('bg-red-50', 'text-red-600');

    expect(screen.getByText('Badge Neutral')).toHaveClass('bg-slate-100', 'text-slate-700');
    expect(screen.getByText('Badge Violet')).toHaveClass('bg-violet-50', 'text-violet-700');
    expect(screen.getByText('Badge Blue')).toHaveClass('bg-blue-50', 'text-blue-600');
    expect(screen.getByText('Badge Emerald')).toHaveClass('bg-emerald-50', 'text-emerald-600');
    expect(screen.getByText('Badge Amber')).toHaveClass('bg-amber-50', 'text-amber-700');
    expect(screen.getByText('Badge Red')).toHaveClass('bg-red-50', 'text-red-600');

    const gaugeSvg = screen.getByRole('img', { name: /Jauge claire/i });
    const gaugeCircles = gaugeSvg.querySelectorAll('circle');
    expect(gaugeCircles[0]).toHaveAttribute('stroke', '#E5E7EB');
    expect(gaugeCircles[1]).toHaveAttribute('stroke', '#3B82F6');
    expect(gaugeSvg.parentElement?.querySelector('span')).toHaveClass('text-slate-900');

    const progressBar = screen.getByRole('progressbar', { name: 'Barre claire' });
    expect(progressBar).toHaveClass('bg-[#E5E7EB]');
    expect(progressBar.firstElementChild).toHaveStyle({ backgroundColor: '#7C3AED' });

    const toggleUnpaidBtn = screen.getByRole('button', { name: 'Marquer Loyer comme payé' });
    expect(toggleUnpaidBtn.parentElement).toHaveClass('bg-white', 'border-slate-100/80', 'shadow-card');
    expect(toggleUnpaidBtn.querySelector('span')).toHaveClass('border-slate-300', 'bg-white', 'text-slate-300');

    const envBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    expect(envBtn.parentElement).toHaveStyle({ backgroundColor: '#CBEAD6' });
    expect(envBtn.querySelector('span.bg-white')).toBeInTheDocument();
    expect(envBtn.querySelector('.bg-\\[\\#3B82F6\\]')).toBeInTheDocument();
    expect(envBtn.querySelector('.bg-\\[\\#EF4444\\]')).toBeInTheDocument();
    const envHealthyCircles = envBtn.querySelectorAll('svg circle');
    expect(envHealthyCircles[1]).toHaveAttribute('stroke', '#16A34A');

    for (const badgeClass of Object.values(LIGHT_THEME_TOKENS.cashFlowBadges)) {
      const [bgCls, textCls] = badgeClass.split(' ');
      expect(container.querySelector(`.${bgCls}.${textCls}`)).toBeInTheDocument();
    }
    expect(screen.getByText('10 jours')).toHaveClass('text-[#EF4444]');
    expect(screen.getByText((text) => text.includes('25,00'))).toHaveClass('text-[#22C55E]');

    rerender(
      <div>
        <RingGauge value={-50} max={1000} label="Jauge claire" />
        <CheckableListCard
          item={{ ...sampleCharge, isPaid: true }}
          onEdit={vi.fn()}
          onTogglePaid={vi.fn()}
        />
        <PastelEnvelopeCard
          envelope={{ ...baseVariableEnvelope, spentOrPaidAmount: 160 }}
          onSelect={vi.fn()}
        />
      </div>
    );

    const negGaugeSvg = screen.getByRole('img', { name: /Jauge claire/i });
    expect(negGaugeSvg.querySelectorAll('circle')[1]).toHaveAttribute('stroke', '#EF4444');
    expect(negGaugeSvg.parentElement?.querySelector('span')).toHaveClass('text-red-500');

    const togglePaidBtn = screen.getByRole('button', { name: 'Marquer Loyer comme en attente' });
    expect(togglePaidBtn.querySelector('span')).toHaveClass('border-[#22C55E]', 'bg-[#22C55E]', 'text-white');

    const warnEnvCircles = screen
      .getByRole('button', { name: 'Ouvrir l’enveloppe Courses' })
      .querySelectorAll('svg circle');
    expect(warnEnvCircles[1]).toHaveAttribute('stroke', '#F59E0B');

    rerender(
      <PastelEnvelopeCard
        envelope={{ ...baseVariableEnvelope, spentOrPaidAmount: 195 }}
        onSelect={vi.fn()}
      />
    );
    const alertEnvCircles = screen
      .getByRole('button', { name: 'Ouvrir l’enveloppe Courses' })
      .querySelectorAll('svg circle');
    expect(alertEnvCircles[1]).toHaveAttribute('stroke', '#EF4444');

    rerender(
      <PastelEnvelopeCard
        envelope={{ ...baseVariableEnvelope, spentOrPaidAmount: 220 }}
        onSelect={vi.fn()}
      />
    );
    const overEnvBtn = screen.getByRole('button', { name: 'Ouvrir l’enveloppe Courses' });
    expect(overEnvBtn.querySelectorAll('svg circle')[1]).toHaveAttribute('stroke', '#EF4444');
    expect(screen.getByText((text) => text.includes('-20,00'))).toHaveClass('text-red-600');
  });
});

describe('Mode Sombre (Dark Mode)', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = '';
    useAuthStore.setState({ user: null, isAuthenticated: false });
  });

  it('applique et retire la classe dark et colorScheme sur documentElement selon les préférences utilisateur', () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    useAuthStore.setState({
      isAuthenticated: false,
      user: {
        id: 'u1',
        email: 'johann@eparnio.app',
        displayName: 'Johann',
        avatarEmoji: '😊',
        hasCompletedOnboarding: true,
        preferences: { theme: 'dark', currency: 'EUR', budgetStartDay: 1 },
      },
    });

    const { rerender } = render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');

    useAuthStore.setState({
      user: {
        id: 'u1',
        email: 'johann@eparnio.app',
        displayName: 'Johann',
        avatarEmoji: '😊',
        hasCompletedOnboarding: true,
        preferences: { theme: 'light', currency: 'EUR', budgetStartDay: 1 },
      },
    });

    rerender(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    expect(document.documentElement).not.toHaveClass('dark');
    expect(document.documentElement.style.colorScheme).toBe('light');
  });

  it('inclut les classes dark: sur MobileShell, Card, BottomNav et PeriodSelector', () => {
    const { container } = render(
      <MobileShell
        firstName="Johann"
        periodLabel="Décembre 2025"
        activeTab="budget"
        sectionTitle="Budget"
        sectionDescription="Vue globale"
        onPreviousPeriod={vi.fn()}
        onNextPeriod={vi.fn()}
        onTabChange={vi.fn()}
      >
        <Card>Contenu</Card>
      </MobileShell>
    );

    expect(container.firstChild).toHaveClass('dark:bg-slate-950');
    expect(screen.getByText('Contenu').closest('div')).toHaveClass('dark:bg-slate-900/95');
    expect(screen.getByRole('button', { name: 'Budget' })).toHaveClass('dark:text-violet-400');
    expect(screen.getByText('Décembre 2025').closest('div')).toHaveClass('dark:bg-slate-900');
  });
});

```

---

## `frontend/src/__tests__/uiUxPolish.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopHeader } from '../components/layout/TopHeader';
import { BottomSheet } from '../components/ui/BottomSheet';
import { PastelEnvelopeCard } from '../components/ui/PastelEnvelopeCard';
import { ActivityFeedSheet } from '../features/shared-budget/ActivityFeedSheet';
import type { EnvelopeItem } from '../types/budget.types';

describe('Polish UI/UX Mobile-First — Étape 82', () => {
  it('tronque proprement un prénom long dans TopHeader avec les 4 boutons actifs', () => {
    render(
      <TopHeader
        firstName="Jean-Baptiste-Alexandre"
        activeBudgetName="Budget Commun Vacances 2026"
        onSearchClick={vi.fn()}
        onTogglePrivacyMode={vi.fn()}
        onActivityClick={vi.fn()}
        onBudgetSwitcherClick={vi.fn()}
      />
    );

    const greeting = screen.getByText('Bonjour Jean-Baptiste-Alexandre');
    expect(greeting).toHaveClass('truncate');
    expect(screen.getByRole('button', { name: 'Rechercher dans le budget' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Masquer les montants' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Activité du budget commun' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "Changer d'espace budget" })).toBeInTheDocument();
  });

  it('affiche des Skeletons animés dans ActivityFeedSheet en cours de chargement', () => {
    render(<ActivityFeedSheet isOpen onClose={vi.fn()} items={[]} isLoading />);
    expect(screen.getByLabelText('Chargement de l’activité')).toBeInTheDocument();
  });

  it('affiche le bouton Combler sur PastelEnvelopeCard en dépassement sans ouvrir le détail', () => {
    const onSelect = vi.fn();
    const onCover = vi.fn();
    const envelope = {
      id: 'env-1',
      budgetId: 'b-1',
      budgetPeriodId: 'p-1',
      pillar: 'variable_envelope',
      name: 'Courses',
      icon: '🛒',
      color: '#3B82F6',
      allocatedAmount: 200,
      spentOrPaidAmount: 230,
      isRecurring: false,
      isPaid: false,
      order: 0
    } as EnvelopeItem;

    render(
      <PastelEnvelopeCard
        envelope={envelope}
        onSelect={onSelect}
        onCoverOverspend={onCover}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Combler' }));
    expect(onCover).toHaveBeenCalledWith(envelope);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('ferme BottomSheet sur Escape', () => {
    const onClose = vi.fn();
    render(
      <BottomSheet isOpen onClose={onClose} title="Test tiroir">
        <p>Contenu</p>
      </BottomSheet>
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

```

---

## `frontend/src/__tests__/useAppModals.test.tsx`

```tsx
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useAppModals } from '../hooks/useAppModals';

describe('useAppModals — Isolation des états de modales (Étape 73)', () => {
  it('initialise toutes les modales fermées et permet de tout fermer via closeAllOverlays', () => {
    const { result } = renderHook(() => useAppModals());

    expect(result.current.isProfileOpen).toBe(false);
    expect(result.current.isQuickAddExpenseOpen).toBe(false);
    expect(result.current.isClosingWizardOpen).toBe(false);
    expect(result.current.editorState.isOpen).toBe(false);

    act(() => {
      result.current.setIsProfileOpen(true);
      result.current.setIsQuickAddExpenseOpen(true);
      result.current.setIsClosingWizardOpen(true);
      result.current.setEditorState({ isOpen: true, pillar: 'income', item: null });
      result.current.setSelectedTag('vacances');
    });

    expect(result.current.isProfileOpen).toBe(true);
    expect(result.current.isQuickAddExpenseOpen).toBe(true);
    expect(result.current.isClosingWizardOpen).toBe(true);
    expect(result.current.editorState.isOpen).toBe(true);
    expect(result.current.selectedTag).toBe('vacances');

    act(() => {
      result.current.closeAllOverlays();
    });

    expect(result.current.isProfileOpen).toBe(false);
    expect(result.current.isQuickAddExpenseOpen).toBe(false);
    expect(result.current.isClosingWizardOpen).toBe(false);
    expect(result.current.editorState.isOpen).toBe(false);
    expect(result.current.selectedTag).toBeNull();
  });
});

```

---

## `frontend/src/__tests__/useBudgetMutations.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useBudgetMutations } from '../hooks/useBudgetMutations';
import * as envelopeService from '../services/envelope.service';
import * as transactionService from '../services/transaction.service';
import type {
  PeriodWithEnvelopesResponse,
  TransactionsListResponse
} from '../types/api.types';
import type {
  BudgetPeriod,
  BudgetSpace,
  EnvelopeItem
} from '../types/budget.types';

const basePeriod: BudgetPeriod = {
  id: 'period-1',
  budgetId: 'budget-1',
  year: 2026,
  month: 11,
  label: 'Novembre 2026',
  startDate: '2026-11-01T00:00:00.000Z',
  endDate: '2026-11-30T23:59:59.999Z',
  summary: {
    plannedIncome: 3000,
    plannedFixedCharges: 1000,
    plannedEnvelopes: 500,
    plannedSavings: 200,
    spentVariables: 100,
    remainingToAllocate: 1300,
    remainingToLive: 1700
  }
};

const fixedEnvelope: EnvelopeItem = {
  id: 'env-fixed-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'fixed_charge',
  name: 'Loyer',
  icon: '🏠',
  color: '#3B82F6',
  allocatedAmount: 800,
  spentOrPaidAmount: 0,
  date: '2026-11-05T00:00:00.000Z',
  isRecurring: true,
  isPaid: false,
  order: 0
};

const variableEnvelope: EnvelopeItem = {
  id: 'env-var-1',
  budgetId: 'budget-1',
  budgetPeriodId: 'period-1',
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#22C55E',
  allocatedAmount: 500,
  spentOrPaidAmount: 100,
  date: '2026-11-01T00:00:00.000Z',
  isRecurring: false,
  isPaid: false,
  order: 1
};

const activeBudget: BudgetSpace = {
  id: 'budget-1',
  name: 'Budget Perso',
  type: 'personal',
  ownerId: 'user-1',
  budgetStartDay: 1,
  contributionMode: 'equal_50_50',
  members: [],
  createdAt: '2026-01-01T00:00:00.000Z'
};

const periodQueryKey = ['period', 'budget-1', 1, 2026, 11] as const;
const goalsQueryKey = ['goals', 'budget-1'] as const;

function createWrapper(queryClient: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

describe('useBudgetMutations — Optimistic UI & Rollback (Étape 73)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('applique le pointage ✓ de manière optimiste et effectue un rollback propre en cas d’erreur API', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } }
    });
    queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
      status: 'ok',
      period: basePeriod,
      envelopes: [fixedEnvelope, variableEnvelope]
    });

    let rejectApi!: (err: Error) => void;
    vi.spyOn(envelopeService, 'updateEnvelope').mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectApi = reject;
        })
    );

    const { result } = renderHook(
      () =>
        useBudgetMutations({
          periodQueryKey,
          goalsQueryKey,
          activeBudget,
          selectedEnvelopeId: null,
          setSelectedEnvelopeId: vi.fn(),
          setIsClosingWizardOpen: vi.fn(),
          setReferenceDate: vi.fn()
        }),
      { wrapper: createWrapper(queryClient) }
    );

    act(() => {
      result.current.updateEnvelopeMutation.mutate({
        periodId: 'period-1',
        envelopeId: 'env-fixed-1',
        payload: { isPaid: true }
      });
    });

    // Mise à jour optimiste immédiate avant la résolution réseau
    await waitFor(() => {
      const cached = queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      const updated = cached?.envelopes.find((e) => e.id === 'env-fixed-1');
      expect(updated?.isPaid).toBe(true);
      expect(updated?.spentOrPaidAmount).toBe(800);
    });

    // Échec API -> rollback exact vers l'état initial
    act(() => {
      rejectApi(new Error('Network error'));
    });

    await waitFor(() => {
      const cached = queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      const restored = cached?.envelopes.find((e) => e.id === 'env-fixed-1');
      expect(restored?.isPaid).toBe(false);
      expect(restored?.spentOrPaidAmount).toBe(0);
    });
  });

  it('ajoute une dépense variable de manière optimiste dans le cache puis la remplace par la réponse serveur', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } }
    });
    const txKey = ['transactions', 'period-1', 'env-var-1'] as const;
    queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
      status: 'ok',
      period: basePeriod,
      envelopes: [fixedEnvelope, variableEnvelope]
    });
    queryClient.setQueryData<TransactionsListResponse>(txKey, {
      status: 'ok',
      transactions: []
    });

    let resolveApi!: (value: Awaited<ReturnType<typeof transactionService.createTransaction>>) => void;
    vi.spyOn(transactionService, 'createTransaction').mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveApi = resolve;
        })
    );

    const { result } = renderHook(
      () =>
        useBudgetMutations({
          periodQueryKey,
          goalsQueryKey,
          activeBudget,
          selectedEnvelopeId: 'env-var-1',
          setSelectedEnvelopeId: vi.fn(),
          setIsClosingWizardOpen: vi.fn(),
          setReferenceDate: vi.fn()
        }),
      { wrapper: createWrapper(queryClient) }
    );

    act(() => {
      result.current.createTransactionMutation.mutate({
        periodId: 'period-1',
        payload: {
          envelopeId: 'env-var-1',
          amount: 45,
          label: 'Boulangerie',
          date: '2026-11-12',
          type: 'expense'
        }
      });
    });

    await waitFor(() => {
      const cachedPeriod = queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      const env = cachedPeriod?.envelopes.find((e) => e.id === 'env-var-1');
      expect(env?.spentOrPaidAmount).toBe(145);

      const cachedTx = queryClient.getQueryData<TransactionsListResponse>(txKey);
      expect(cachedTx?.transactions).toHaveLength(1);
      expect(cachedTx?.transactions[0].label).toBe('Boulangerie');
      expect(cachedTx?.transactions[0].id.startsWith('optimistic-')).toBe(true);
    });

    act(() => {
      resolveApi({
        status: 'ok',
        transaction: {
          id: 'tx-server-1',
          budgetId: 'budget-1',
          budgetPeriodId: 'period-1',
          envelopeId: 'env-var-1',
          authorId: 'user-1',
          paidByUserId: 'user-1',
          type: 'expense',
          amount: 45,
          label: 'Boulangerie',
          date: '2026-11-12'
        },
        envelope: { ...variableEnvelope, spentOrPaidAmount: 145 },
        period: basePeriod
      });
    });

    await waitFor(() => {
      const cachedTx = queryClient.getQueryData<TransactionsListResponse>(txKey);
      expect(cachedTx?.transactions).toHaveLength(1);
      expect(cachedTx?.transactions[0].id).toBe('tx-server-1');
    });
  });

  it('réordonne les enveloppes de manière optimiste puis rollback en cas d’erreur', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } }
    });
    queryClient.setQueryData<PeriodWithEnvelopesResponse>(periodQueryKey, {
      status: 'ok',
      period: basePeriod,
      envelopes: [fixedEnvelope, variableEnvelope]
    });

    let rejectApi!: (err: Error) => void;
    vi.spyOn(envelopeService, 'reorderEnvelopes').mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectApi = reject;
        })
    );

    const { result } = renderHook(
      () =>
        useBudgetMutations({
          periodQueryKey,
          goalsQueryKey,
          activeBudget,
          selectedEnvelopeId: null,
          setSelectedEnvelopeId: vi.fn(),
          setIsClosingWizardOpen: vi.fn(),
          setReferenceDate: vi.fn()
        }),
      { wrapper: createWrapper(queryClient) }
    );

    act(() => {
      result.current.reorderMutation.mutate({
        periodId: 'period-1',
        orderedIds: ['env-var-1', 'env-fixed-1']
      });
    });

    await waitFor(() => {
      const cached = queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      expect(cached?.envelopes.find((e) => e.id === 'env-var-1')?.order).toBe(0);
      expect(cached?.envelopes.find((e) => e.id === 'env-fixed-1')?.order).toBe(1);
    });

    act(() => {
      rejectApi(new Error('Reorder failed'));
    });

    await waitFor(() => {
      const cached = queryClient.getQueryData<PeriodWithEnvelopesResponse>(periodQueryKey);
      expect(cached?.envelopes.find((e) => e.id === 'env-fixed-1')?.order).toBe(0);
      expect(cached?.envelopes.find((e) => e.id === 'env-var-1')?.order).toBe(1);
    });
  });
});

```

---

## `frontend/src/__tests__/uxFrictionRegressions.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BottomNav } from '../components/layout/BottomNav';
import { TopHeader } from '../components/layout/TopHeader';
import { OfflineQueueSheet } from '../components/pwa/OfflineQueueSheet';
import { BottomSheet } from '../components/ui/BottomSheet';
import { CheckableListCard } from '../components/ui/CheckableListCard';
import { MonthlyInsights } from '../features/analytics/MonthlyInsights';
import { OnboardingStep4Form } from '../features/auth/onboarding/OnboardingStep4Form';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import { FixedChargesList } from '../features/budget/FixedChargesList';
import { GlobalSearchModal } from '../features/budget/GlobalSearchModal';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import { GoalContributionSheet } from '../features/savings/GoalContributionSheet';
import { GoalWithdrawalSheet } from '../features/savings/GoalWithdrawalSheet';
import { ContributionCalculatorSheet } from '../features/shared-budget/ContributionCalculatorSheet';
import { InvitePartnerSheet } from '../features/shared-budget/InvitePartnerSheet';
import { useAuthStore } from '../store/useAuthStore';
import { EnvelopesTab } from '../features/tabs/EnvelopesTab';
import { FixedChargesTab } from '../features/tabs/FixedChargesTab';
import { RevenuesTab } from '../features/tabs/RevenuesTab';
import { AddExpenseSheet } from '../features/transactions/AddExpenseSheet';
import { TransactionHistory } from '../features/transactions/TransactionHistory';
import type {
  BudgetPeriodSummary,
  EnvelopeItem,
  PeriodAnalytics,
  TransactionItem
} from '../types/budget.types';

const SUMMARY: BudgetPeriodSummary = {
  plannedIncome: 2500,
  plannedFixedCharges: 1000,
  plannedEnvelopes: 800,
  plannedSavings: 700,
  spentVariables: 200,
  remainingToAllocate: 0,
  remainingToLive: 600
};

const ENVELOPE: EnvelopeItem = {
  id: 'env-1',
  budgetId: 'b-1',
  budgetPeriodId: 'period-1',
  order: 0,
  pillar: 'variable_envelope',
  name: 'Courses',
  icon: '🛒',
  color: '#10B981',
  allocatedAmount: 300,
  spentOrPaidAmount: 100,
  rolloverAmount: 0,
  isRecurring: true,
  isPaid: false,
  date: '2026-11-05'
};

function renderWithQueryClient(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('UX Friction Regressions', () => {
  it('preserves reimbursementStatus when editing an existing transaction', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const initialTx: TransactionItem = {
      id: 'tx-1',
      budgetId: 'b-1',
      budgetPeriodId: 'period-1',
      authorId: 'u-1',
      paidByUserId: 'u-1',
      envelopeId: 'env-1',
      type: 'expense',
      amount: 50,
      label: 'Pharmacie',
      date: '2026-11-10T12:00:00.000Z',
      reimbursementStatus: 'partial',
      reimbursementExpectedAmount: 40,
      reimbursedAmount: 20,
      reimbursementFrom: 'Mutuelle'
    };

    renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        initialTransaction={initialTx}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    const labelInput = screen.getByDisplayValue('Pharmacie');
    await user.clear(labelInput);
    await user.type(labelInput, 'Pharmacie centre');

    await user.click(screen.getByRole('button', { name: /Enregistrer/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        label: 'Pharmacie centre',
        reimbursementStatus: 'partial',
        reimbursementExpectedAmount: 40,
        reimbursementFrom: 'Mutuelle'
      })
    );
  });

  it('uses inputMode="none" for custom keypad and closes keypad when focusing advanced options', () => {
    const { container } = renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    const amountInput = screen.getByLabelText('Montant en euros');
    expect(amountInput).toHaveAttribute('inputmode', 'none');
    expect(screen.getByText('7')).toBeInTheDocument();

    const advancedToggle = screen.getByRole('button', { name: /Options avancées/i });
    fireEvent.click(advancedToggle);
    const notesInput = container.querySelector('textarea');
    expect(notesInput).not.toBeNull();
    fireEvent.focus(notesInput!);

    expect(screen.queryByText('7')).not.toBeInTheDocument();
  });

  it('constrains BottomSheet inner container height with min-h-0', () => {
    render(
      <BottomSheet isOpen onClose={vi.fn()} title="Test Sheet" footer={<button type="button">OK</button>}>
        <p>Contenu</p>
      </BottomSheet>
    );

    const dialog = document.querySelector('dialog.eparnio-sheet');
    expect(dialog).not.toBeNull();
    const innerWrapper = dialog?.firstElementChild as HTMLElement | null;
    expect(innerWrapper?.className).toContain('min-h-0');
  });

  it('renders a Reopen month CTA in MonthlyInsights when period is closed', async () => {
    const user = userEvent.setup();
    const onOpenMonthClosing = vi.fn();
    const analytics = {
      periodId: 'period-1',
      year: 2026,
      month: 11,
      zeroBased: {
        plannedIncome: 2500,
        plannedFixedCharges: 1000,
        plannedVariableEnvelopes: 800,
        plannedSavings: 700,
        remainingToAllocate: 0,
        remainingToLive: 600
      },
      cashFlow: {
        totalInflows: 2500,
        totalOutflows: 1900,
        netCashFlow: 600,
        savingsRate: 28
      },
      allocationRatio: {
        needsPercent: 40,
        wantsPercent: 32,
        savingsPercent: 28,
        needsAmount: 1000,
        wantsAmount: 800,
        savingsAmount: 700
      },
      dailyBudget: {
        remainingToLive: 600,
        daysRemaining: 10,
        dailyAllowance: 60,
        cycleTotalDays: 30,
        daysElapsed: 20,
        isCurrentPeriod: true
      },
      envelopesBreakdown: [],
      monthlyTrend: [],
      envelopesComparison: []
    } as unknown as PeriodAnalytics;

    render(
      <MonthlyInsights
        analytics={analytics}
        isPeriodClosed
        periodClosedAt="2026-11-30T10:00:00.000Z"
        onOpenMonthClosing={onOpenMonthClosing}
      />
    );

    const reopenBtn = screen.getByRole('button', { name: /Rouvrir le mois/i });
    await user.click(reopenBtn);
    expect(onOpenMonthClosing).toHaveBeenCalledTimes(1);
  });

  it('locks RevenuesTab and FixedChargesTab lists when isPeriodClosed is true', () => {
    const { container: revContainer } = render(
      <RevenuesTab
        items={[]}
        summary={SUMMARY}
        isPeriodClosed
        onAddIncome={vi.fn()}
        onEditIncome={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteIncome={vi.fn()}
      />
    );
    expect(revContainer.querySelector('[aria-disabled="true"]')).not.toBeNull();

    const { container: fixedContainer } = render(
      <FixedChargesTab
        items={[]}
        summary={SUMMARY}
        activeBalance={500}
        isPeriodClosed
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onBulkTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );
    expect(fixedContainer.querySelector('[aria-disabled="true"]')).not.toBeNull();
  });

  it('applies safe-area top padding and mobile-friendly input font size in GlobalSearchModal', () => {
    const { container } = render(
      <GlobalSearchModal
        isOpen
        budgetId="budget-1"
        onClose={vi.fn()}
        onSelectResult={vi.fn()}
      />
    );

    const header = container.querySelector('.border-b');
    expect(header?.className).toContain('env(safe-area-inset-top)');
    const searchInput = screen.getByRole('searchbox');
    expect(searchInput.className).toContain('text-base');
  });

  it('respects rolloverAmount before triggering overspend micro-coach in EnvelopesTab', () => {
    const envelopeWithRollover: EnvelopeItem = {
      ...ENVELOPE,
      allocatedAmount: 200,
      rolloverAmount: 100,
      spentOrPaidAmount: 250
    };

    render(
      <EnvelopesTab
        items={[envelopeWithRollover]}
        summary={SUMMARY}
        onAddEnvelope={vi.fn()}
        onSelectEnvelope={vi.fn()}
      />
    );

    expect(screen.queryByTestId('micro-coach-overspend')).not.toBeInTheDocument();
  });

  it('filters FixedChargesList items to subscriptions when Abonnements tab is selected', async () => {
    const user = userEvent.setup();
    const rent: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-1',
      pillar: 'fixed_charge',
      name: 'Loyer',
      isSubscription: false
    };
    const spotify: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-2',
      pillar: 'fixed_charge',
      name: 'Spotify',
      isSubscription: true
    };

    render(
      <FixedChargesList
        items={[rent, spotify]}
        summary={SUMMARY}
        activeBalance={500}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );

    expect(screen.getByText('Loyer')).toBeInTheDocument();
    expect(screen.getByText('Spotify')).toBeInTheDocument();

    const subsTab = screen.getByRole('tab', { name: /Abonnements/i });
    await user.click(subsTab);

    expect(screen.getAllByText('Spotify').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('Loyer')).not.toBeInTheDocument();
  });

  it('renders empty string instead of 0 when clearing OnboardingStep4Form numeric inputs', () => {
    const setMonthlyIncome = vi.fn();
    render(
      <OnboardingStep4Form
        isCelebrating={false}
        setIsCelebrating={vi.fn()}
        isSaving={false}
        selectedProfile="solo"
        handleSelectProfile={vi.fn()}
        createSharedForCouple={false}
        setCreateSharedForCouple={vi.fn()}
        monthlyIncome={0}
        setMonthlyIncome={setMonthlyIncome}
        fixedAmount={0}
        setFixedAmount={vi.fn()}
        groceriesName="Courses"
        setGroceriesName={vi.fn()}
        groceriesAmount={0}
        setGroceriesAmount={vi.fn()}
        leisureName="Loisirs"
        setLeisureName={vi.fn()}
        leisureAmount={0}
        setLeisureAmount={vi.fn()}
        customEnvelopes={[]}
        handleAddCustomEnvelope={vi.fn()}
        handleUpdateCustomEnvelope={vi.fn()}
        handleRemoveCustomEnvelope={vi.fn()}
        savingsAmount={0}
        setSavingsAmount={vi.fn()}
        savingsGoalPreset="emergency"
        setSavingsGoalPreset={vi.fn()}
        handleAutoAdjustOverBudget={vi.fn()}
        finishOnboarding={vi.fn().mockResolvedValue(undefined)}
        handleFinish={vi.fn().mockResolvedValue(undefined)}
        onPreviousStep={vi.fn()}
      />
    );

    const incomeInput = screen.getByLabelText(/Revenus/i);
    expect(incomeInput).toHaveAttribute('inputmode', 'decimal');
    expect(incomeInput).toHaveValue(null);
    fireEvent.change(incomeInput, { target: { value: '2500' } });
    expect(setMonthlyIncome).toHaveBeenCalledWith(2500);
  });

  it('triggers budget switcher when tapping activeBudgetName in TopHeader', async () => {
    const user = userEvent.setup();
    const onProfileClick = vi.fn();
    const onBudgetSwitcherClick = vi.fn();

    render(
      <TopHeader
        firstName="Alex"
        avatarEmoji="🧑"
        activeBudgetName="Budget Perso"
        onProfileClick={onProfileClick}
        onBudgetSwitcherClick={onBudgetSwitcherClick}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Budget Perso' }));
    expect(onBudgetSwitcherClick).toHaveBeenCalledTimes(1);
    expect(onProfileClick).not.toHaveBeenCalled();
  });

  it('hides the paid check button in CheckableListCard during manage mode', () => {
    const item: EnvelopeItem = {
      ...ENVELOPE,
      pillar: 'fixed_charge',
      name: 'Internet'
    };

    render(
      <CheckableListCard
        item={item}
        isManageMode
        onEdit={vi.fn()}
        onTogglePaid={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { pressed: false })).not.toBeInTheDocument();
  });

  it('keeps grid-cols-5 in BottomNav even when actionSlot is omitted on closed periods', () => {
    const { container } = render(
      <BottomNav activeTab="budget" onChange={vi.fn()} />
    );

    const list = container.querySelector('ul');
    expect(list?.className).toContain('grid-cols-5');
  });

  it('shows a Check income shortcut in ZeroBasedBanner when over-allocated', async () => {
    const user = userEvent.setup();
    const onNavigateToTab = vi.fn();

    render(
      <ZeroBasedBanner
        plannedIncome={2000}
        remainingToAllocate={-150}
        currentTab="enveloppes"
        onNavigateToTab={onNavigateToTab}
      />
    );

    const incomeBtn = screen.getByRole('button', { name: /Vérifier les revenus/i });
    await user.click(incomeBtn);
    expect(onNavigateToTab).toHaveBeenCalledWith('revenus');
  });

  it('requires 2-step confirmation before discarding an offline action and hides raw HTTP verb', async () => {
    const user = userEvent.setup();
    const onDiscardAction = vi.fn();

    render(
      <OfflineQueueSheet
        isOpen
        onClose={vi.fn()}
        isOnline={false}
        isSyncing={false}
        onSyncAll={vi.fn()}
        onRetryAction={vi.fn()}
        onDiscardAction={onDiscardAction}
        actions={[
          {
            id: 'act-1',
            userId: 'u-1',
            method: 'POST',
            url: '/transactions',
            label: 'Boulangerie 4,50 €',
            createdAt: '2026-11-10T12:30:00.000Z',
            status: 'pending',
            retryCount: 0
          }
        ]}
      />
    );

    expect(screen.queryByText(/POST/)).not.toBeInTheDocument();
    const firstDiscardBtn = screen.getByRole('button', { name: /Ignorer|Supprimer/i });
    await user.click(firstDiscardBtn);
    expect(onDiscardAction).not.toHaveBeenCalled();

    const confirmBtn = screen.getByRole('button', { name: /Confirmer/i });
    await user.click(confirmBtn);
    expect(onDiscardAction).toHaveBeenCalledWith('act-1');
  });

  it('renders sticky footer submit buttons in GoalContributionSheet and GoalWithdrawalSheet', () => {
    const goal = {
      id: 'goal-1',
      budgetId: 'b-1',
      name: 'Vacances',
      icon: '🏖️',
      color: '#10B981',
      targetAmount: 1000,
      initialAmount: 200,
      currentAmount: 400,
      totalContributions: 200,
      totalWithdrawals: 0,
      withdrawals: [],
      order: 0
    };

    const { unmount } = render(
      <GoalContributionSheet
        isOpen
        goal={goal}
        currentRemainingToAllocate={0}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(document.querySelector('button[form="goal-contribution-form"]')).not.toBeNull();
    unmount();

    render(
      <GoalWithdrawalSheet
        isOpen
        goal={goal}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(document.querySelector('button[form="goal-withdrawal-form"]')).not.toBeNull();
  });

  it('supports dark mode in InvitePartnerSheet and decimal comma input in ContributionCalculatorSheet', () => {
    const { unmount } = renderWithQueryClient(
      <InvitePartnerSheet isOpen onClose={vi.fn()} onJoined={vi.fn()} />
    );
    const codeInput = screen.getByLabelText(/Code ou lien/i);
    expect(codeInput.className).toContain('dark:bg-slate-800');
    unmount();

    renderWithQueryClient(
      <ContributionCalculatorSheet
        isOpen
        budget={{
          id: 'b-1',
          name: 'Commun',
          type: 'shared',
          ownerId: 'u-1',
          budgetStartDay: 1,
          members: [
            {
              userId: 'u-1',
              displayName: 'Alex',
              avatarEmoji: '🧑',
              role: 'owner',
              color: '#7C3AED',
              declaredMonthlyIncome: 2500,
              joinedAt: '2026-01-01T00:00:00.000Z'
            }
          ],
          contributionMode: 'equal_50_50'
        }}
        defaultTargetAmount={1500}
        onClose={vi.fn()}
      />
    );
    const targetInput = document.getElementById('calc-target-amount');
    expect(targetInput).toHaveAttribute('type', 'text');
    expect(targetInput).toHaveAttribute('inputmode', 'decimal');
    expect(targetInput?.className).toContain('dark:bg-slate-800');
  });

  it('reverts unsaved theme preview when ProfileSheet closes without saving', () => {
    const user = {
      id: 'u-1',
      email: 'alex@example.com',
      displayName: 'Alex',
      avatarEmoji: '🧑',
      hasCompletedOnboarding: true,
      preferences: {
        currency: 'EUR' as const,
        theme: 'light' as const,
        language: 'fr' as const,
        budgetStartDay: 1,
        defaultTab: 'depenses' as const
      }
    };

    useAuthStore.setState({ user });
    document.documentElement.classList.remove('dark');

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } }
    });
    const { rerender } = render(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen onClose={vi.fn()} />
      </QueryClientProvider>
    );

    // Simulate user previewing dark mode without saving
    document.documentElement.classList.add('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Close sheet without saving
    rerender(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen={false} onClose={vi.fn()} />
      </QueryClientProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('renders validation error in always-visible BottomSheet slot on invalid submit', async () => {
    const user = userEvent.setup();

    renderWithQueryClient(
      <AddExpenseSheet
        isOpen
        envelope={ENVELOPE}
        envelopes={[ENVELOPE]}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /Ajouter/i }));
    const alert = screen.getByTestId('bottom-sheet-error');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveAttribute('role', 'alert');
  });

  it('renders TransactionHistory actions below the row instead of crushing narrow viewports', async () => {
    const user = userEvent.setup();
    const tx: TransactionItem = {
      id: 'tx-row-1',
      budgetId: 'b-1',
      budgetPeriodId: 'period-1',
      authorId: 'u-1',
      paidByUserId: 'u-1',
      envelopeId: 'env-1',
      type: 'expense',
      amount: 18.5,
      label: 'Supermarché Bio du Quartier',
      date: '2026-11-10T12:00:00.000Z'
    };

    render(
      <TransactionHistory
        transactions={[tx]}
        onEditTransaction={vi.fn()}
        onDeleteTransaction={vi.fn()}
      />
    );

    await user.click(screen.getByText('Supermarché Bio du Quartier'));
    const actionBar = screen.getByTestId('tx-actions-tx-row-1');
    expect(actionBar.className).toContain('border-t');
  });

  it('hides Reconduire button in FixedChargesList when items exist outside manage mode', () => {
    const rent: EnvelopeItem = {
      ...ENVELOPE,
      id: 'fix-1',
      pillar: 'fixed_charge',
      name: 'Loyer'
    };

    render(
      <FixedChargesList
        items={[rent]}
        summary={SUMMARY}
        activeBalance={500}
        onAddFixedCharge={vi.fn()}
        onEditFixedCharge={vi.fn()}
        onTogglePaid={vi.fn()}
        onReorder={vi.fn()}
        onDeleteFixedCharge={vi.fn()}
        onSyncRecurring={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { name: /Reconduire le mois précédent/i })).not.toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/viewModeSwitch.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetDashboardConfigSheet } from '../features/analytics/BudgetDashboardConfigSheet';
import { ViewModePillBar } from '../features/analytics/ViewModePillBar';

describe('Étape 101 — Unification & Bascule Mode Essentiel ↔ Mode Détaillé', () => {
  it('affiche ViewModePillBar en mode Essentiel et bascule vers Détaillé en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModePillBar budgetViewMode="essential" onSwitchMode={onSwitchMode} />);

    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });

    expect(essentialBtn).toHaveAttribute('aria-pressed', 'true');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(detailedBtn);
    expect(onSwitchMode).toHaveBeenCalledWith('advanced');
  });

  it('affiche ViewModePillBar en mode Détaillé et revient au mode Essentiel en 1 tap', () => {
    const onSwitchMode = vi.fn();
    render(<ViewModePillBar budgetViewMode="advanced" onSwitchMode={onSwitchMode} />);

    const essentialBtn = screen.getByRole('button', { name: /Essentiel/i });
    const detailedBtn = screen.getByRole('button', { name: /Détaillé/i });

    expect(essentialBtn).toHaveAttribute('aria-pressed', 'false');
    expect(detailedBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(essentialBtn);
    expect(onSwitchMode).toHaveBeenCalledWith('essential');
  });

  it('ouvre la personnalisation du tableau de bord depuis ViewModePillBar', () => {
    const onOpenCustomize = vi.fn();
    render(
      <ViewModePillBar
        budgetViewMode="essential"
        onSwitchMode={vi.fn()}
        onOpenCustomize={onOpenCustomize}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Personnaliser/i }));
    expect(onOpenCustomize).toHaveBeenCalledTimes(1);
  });

  it('synchronise budgetViewMode lors de la sélection d’un preset dans BudgetDashboardConfigSheet', async () => {
    const onSave = vi.fn();
    render(
      <BudgetDashboardConfigSheet
        isOpen={true}
        onClose={vi.fn()}
        budgetViewMode="essential"
        isSharedBudget={false}
        onSave={onSave}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Complet/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }));

    expect(onSave).toHaveBeenCalledWith(expect.any(Object), 'advanced');
  });
});

```

---

## `frontend/src/__tests__/viewTransitions.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BudgetSwitcherOverlay } from '../components/layout/BudgetSwitcher';
import { BottomSheet } from '../components/ui/BottomSheet';
import { runViewTransition } from '../utils/viewTransition';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Étape 105 — Transitions fluides (runViewTransition & classes spring)', () => {
  it('utilise document.startViewTransition quand disponible et que reduced-motion est inactif', () => {
    const startViewTransition = vi.fn((cb: () => void) => cb());
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: startViewTransition
    });
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: false
    } as MediaQueryList);

    const update = vi.fn();
    runViewTransition(update);

    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(1);

    // Nettoyage
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: undefined
    });
  });

  it('bascule en repli synchrone lorsque prefers-reduced-motion est actif ou startViewTransition absent', () => {
    const startViewTransition = vi.fn((cb: () => void) => cb());
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: startViewTransition
    });
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true
    } as MediaQueryList);

    const update = vi.fn();
    runViewTransition(update);

    expect(startViewTransition).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledTimes(1);

    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: undefined
    });
  });

  it('applique les classes d’animation spring sur BottomSheet et BudgetSwitcherOverlay', () => {
    const { container } = render(
      <BottomSheet isOpen onClose={vi.fn()} title="Mon tiroir">
        <p>Contenu</p>
      </BottomSheet>
    );
    const dialog = container.querySelector('dialog');
    expect(dialog).toHaveClass('eparnio-sheet');

    const { container: switcherContainer } = render(
      <BudgetSwitcherOverlay
        isOpen
        budgets={[
          {
            id: 'b-1',
            ownerId: 'u-1',
            name: 'Budget Perso',
            type: 'personal',
            budgetStartDay: 1,
            contributionMode: 'custom',
            members: []
          }
        ]}
        activeBudgetId="b-1"
        onClose={vi.fn()}
        onSelectBudget={vi.fn()}
        onCreateNewBudget={vi.fn()}
        onOpenSettings={vi.fn()}
      />
    );
    expect(screen.getByText('Budget Perso')).toBeInTheDocument();
    expect(switcherContainer.querySelector('.animate-eparnio-overlay-in')).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/webauthn.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthScreen } from '../features/auth/AuthScreen';
import { ProfileSheet } from '../features/auth/ProfileSheet';
import * as authService from '../services/auth.service';
import { useAuthStore } from '../store/useAuthStore';

describe('Étape 12 — Connexion Biométrique Mobile (WebAuthn)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    useAuthStore.getState().clearSession();
  });

  it('affiche le bouton Face ID / Empreinte sur AuthScreen et connecte l’utilisateur', async () => {
    vi.spyOn(authService, 'browserSupportsWebAuthn').mockReturnValue(true);
    const loginBioSpy = vi.spyOn(authService, 'loginWithBiometrics').mockResolvedValue({
      token: 'jwt-bio',
      user: {
        id: 'u-1',
        email: 'bio@eparnio.fr',
        displayName: 'Bio User',
        avatarEmoji: '🧑',
        hasBiometrics: true,
        hasCompletedOnboarding: true,
        preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
      }
    });

    render(<AuthScreen />);
    fireEvent.change(screen.getByLabelText(/adresse e-mail/i), {
      target: { value: 'bio@eparnio.fr' }
    });
    fireEvent.click(screen.getByRole('button', { name: /face id \/ empreinte/i }));

    await waitFor(() => {
      expect(loginBioSpy).toHaveBeenCalledWith('bio@eparnio.fr');
      expect(useAuthStore.getState().token).toBe('jwt-bio');
    });
  });

  it('permet d’activer la biométrie depuis ProfileSheet', async () => {
    vi.spyOn(authService, 'browserSupportsWebAuthn').mockReturnValue(true);
    const registerBioSpy = vi.spyOn(authService, 'registerBiometrics').mockResolvedValue({
      user: {
        id: 'u-1',
        email: 'bio@eparnio.fr',
        displayName: 'Bio User',
        avatarEmoji: '🧑',
        hasBiometrics: true,
        hasCompletedOnboarding: true,
        preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
      }
    });

    useAuthStore.getState().setSession('jwt-1', {
      id: 'u-1',
      email: 'bio@eparnio.fr',
      displayName: 'Bio User',
      avatarEmoji: '🧑',
      hasBiometrics: false,
      hasCompletedOnboarding: true,
      preferences: { currency: 'EUR', budgetStartDay: 1, theme: 'light' }
    });

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <ProfileSheet isOpen onClose={() => undefined} />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('tab', { name: /sécurité/i }));
    fireEvent.click(screen.getByRole('button', { name: /activer face id \/ empreinte/i }));
    await waitFor(() => {
      expect(registerBioSpy).toHaveBeenCalledTimes(1);
    });
  });
});

```

---

## `frontend/src/__tests__/weeklyHabit.test.tsx`

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HabitMilestonesCard } from '../features/analytics/HabitMilestonesCard';
import { WeeklyDigestCard } from '../features/analytics/WeeklyDigestCard';
import { WeeklyDigestSheet } from '../features/analytics/WeeklyDigestSheet';
import type {
  HabitMilestoneItem,
  WeeklyDigestResult
} from '../services/weeklyHabit.service';

const mockDigest: WeeklyDigestResult = {
  periodId: 'p1',
  periodLabel: 'Novembre 2026',
  remainingToLive: 640,
  dailyAllowance: 40,
  daysRemaining: 16,
  monthProgressPercent: 50,
  rhythmStatus: 'watch',
  upcomingFixedCharges: [
    {
      id: 'f1',
      periodId: 'p1',
      name: 'Internet',
      icon: '📱',
      color: '#3B82F6',
      amount: 35,
      dueDate: '2026-11-18T00:00:00.000Z'
    }
  ],
  upcomingFixedTotal: 35,
  envelopesToWatch: [
    {
      id: 'e1',
      name: 'Sorties',
      icon: '🎉',
      color: '#EC4899',
      allocatedAmount: 100,
      spentAmount: 85,
      remainingAmount: 15,
      consumedPercent: 85
    }
  ],
  positiveNote: 'Tu as déjà prévu 200 € d’épargne sur ce cycle.'
};

const mockMilestones: HabitMilestoneItem[] = [
  {
    id: 'zb-1',
    category: 'zero_based',
    title: '1er mois équilibré à 0 €',
    description: 'Chaque euro a trouvé sa mission.',
    unlocked: true,
    progress: 100,
    currentValue: 1,
    targetValue: 1
  },
  {
    id: 'zb-3',
    category: 'zero_based',
    title: '3 mois équilibrés à 0 €',
    description: 'Trois cycles équilibrés.',
    unlocked: false,
    progress: 33,
    currentValue: 1,
    targetValue: 3
  }
];

describe('Point du dimanche & Jalons de régularité (Étape 64)', () => {
  it('affiche WeeklyDigestCard et déclenche l’ouverture au clic', () => {
    const onOpen = vi.fn();
    render(<WeeklyDigestCard digest={mockDigest} onOpenDigest={onOpen} />);

    expect(screen.getByText('Point du dimanche')).toBeInTheDocument();
    expect(screen.getByText('À surveiller')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button'));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('affiche WeeklyDigestSheet et permet de pointer une charge fixe ou ouvrir une enveloppe', () => {
    const onMarkPaid = vi.fn();
    const onSelectEnvelope = vi.fn();
    const onClose = vi.fn();

    render(
      <WeeklyDigestSheet
        isOpen
        onClose={onClose}
        digest={mockDigest}
        onMarkFixedChargePaid={onMarkPaid}
        onSelectEnvelope={onSelectEnvelope}
      />
    );

    // Slide 1 : note positive
    expect(screen.getByText(/200 € d’épargne/i)).toBeInTheDocument();

    // Slide 2 : charges fixes à venir
    fireEvent.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByText('Internet')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /pointer internet comme payée/i }));
    expect(onMarkPaid).toHaveBeenCalledWith('p1', 'f1');

    // Slide 3 : enveloppes à surveiller
    fireEvent.click(screen.getByRole('button', { name: /Suivant/i }));
    expect(screen.getByText('Sorties')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /sorties/i }));
    expect(onSelectEnvelope).toHaveBeenCalledWith('e1');
    expect(onClose).toHaveBeenCalled();
  });

  it('affiche HabitMilestonesCard avec les jalons débloqués et le prochain palier', () => {
    render(<HabitMilestonesCard milestones={mockMilestones} />);

    expect(screen.getByText('Mes jalons de régularité')).toBeInTheDocument();
    expect(screen.getByText('1/2')).toBeInTheDocument();
    expect(screen.getByText('1er mois équilibré à 0 €')).toBeInTheDocument();
    expect(screen.getByText(/prochain palier : 3 mois équilibrés/i)).toBeInTheDocument();
  });
});

```

---

## `frontend/src/__tests__/whatIfForecast.test.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CashFlowProjectionChart } from '../features/budget/CashFlowProjectionChart';
import { applyWhatIfToForecast } from '../features/budget/whatIfForecast';
import * as calendarService from '../services/calendar.service';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="recharts-container">{children}</div>
  ),
  LineChart: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Line: ({ dataKey }: { dataKey?: string }) => <div data-testid={`line-${dataKey}`} />,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  ReferenceLine: () => null,
}));

const samplePoints = [
  { dateKey: '2026-01-01', projectedValue: 1000 },
  { dateKey: '2026-02-01', projectedValue: 900 },
  { dateKey: '2026-03-01', projectedValue: 800 },
  { dateKey: '2026-04-01', projectedValue: 700 },
];

describe('applyWhatIfToForecast (Étape 117)', () => {
  it('détecte un nouveau découvert avec un crédit/abonnement mensuel', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'recurring_expense',
      amount: 300,
    });
    expect(res.simulatedMinBalance).toBeLessThan(0);
    expect(res.triggersNewOverdraft).toBe(true);
    expect(res.simulatedMinBalanceDate).toBe('2026-04-01');
  });

  it('applique un achat ponctuel sans cumul mensuel', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'one_off',
      amount: 500,
    });
    expect(res.points[0].simulatedValue).toBe(500);
    expect(res.simulatedEndBalance).toBe(200);
    expect(res.triggersNewOverdraft).toBe(false);
  });

  it('augmente le solde avec un revenu mensuel simulé', () => {
    const res = applyWhatIfToForecast(samplePoints, {
      type: 'recurring_income',
      amount: 200,
    });
    expect(res.simulatedEndBalance).toBeGreaterThan(700);
    expect(res.triggersNewOverdraft).toBe(false);
  });
});

describe('CashFlowProjectionChart — Couplage « Et si… ? » (Étape 117)', () => {
  it('superpose la courbe simulatedValue et affiche le verdict découvert', async () => {
    vi.spyOn(calendarService, 'fetchCashFlowForecast').mockResolvedValue({
      budgetId: 'b1',
      months: 3,
      startDateKey: '2026-01-01',
      endDateKey: '2026-04-01',
      startingBalance: 1000,
      balanceSource: 'checking_account',
      selectedAccountId: null,
      checkingAccounts: [],
      monthlyVariableBudget: 0,
      estimatedNonRecurringIncome: 0,
      autoEstimatedNonRecurringIncome: 0,
      incomeEstimationSource: 'none',
      incomeEstimationMonthsCount: 0,
      minBalance: 700,
      minBalanceDate: '2026-04-01',
      minBalanceWithVariables: 700,
      minBalanceWithVariablesDate: '2026-04-01',
      endBalance: 700,
      endBalanceWithVariables: 700,
      overdraftDaysCount: 0,
      overdraftDaysCountWithVariables: 0,
      points: samplePoints.map((pt) => ({
        dateKey: pt.dateKey,
        projectedBalance: pt.projectedValue,
        projectedBalanceWithVariables: pt.projectedValue,
        eventsSummary: [],
      })),
      majorEvents: [],
    });

    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <CashFlowProjectionChart
          budgetId="b1"
          curve={[
            {
              dateKey: '2026-01-01',
              isToday: true,
              isFuture: false,
              realizedBalance: 1000,
              projectedBalance: 1000,
              projectedBalanceWithVariablePace: 1000,
            },
          ]}
          dailyVariablePace={0}
        />
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('tab', { name: '3 mois' }));

    await waitFor(() => {
      expect(screen.getByText(/Simuler un impact/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/Simuler un impact/));
    fireEvent.change(screen.getByLabelText('Montant de la simulation'), {
      target: { value: '300' },
    });

    expect(screen.getByTestId('line-simulatedValue')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Cette simulation fait passer votre solde à'
    );
  });
});

```

---

## `frontend/src/__tests__/whatIfScenarios.test.ts`

```ts
import { describe, expect, it } from 'vitest';
import { buildAnnualTrendScenarios } from '../features/budget/whatIfScenarios';
import type { PeriodPredictionsResult } from '../types/prediction.types';

function makePredictions(
  overrides: Partial<PeriodPredictionsResult> = {}
): PeriodPredictionsResult {
  return {
    periodId: 'p1',
    budgetId: 'b1',
    hasEnoughHistory: true,
    completedMonthsCount: 12,
    confidence: 'high',
    landing: {
      daysElapsed: 15,
      daysTotal: 30,
      daysRemaining: 15,
      unpaidFixedChargesRemaining: 200,
      currentRemainingToLive: 900,
      projectedRemainingToLive: 600,
      atRiskEnvelopesCount: 0,
      envelopes: []
    },
    nextMonthCalibration: [
      {
        envelopeId: 'e1',
        name: 'Courses',
        icon: '🛒',
        color: '#22C55E',
        currentAllocated: 400,
        suggestedAllocated: 480,
        delta: 80,
        monthsUsed: 12,
        seasonalAdjusted: true,
        reasonCode: 'seasonal_match',
        confidence: 'high'
      }
    ],
    incomeRange: {
      hasVariableIncome: false,
      monthsUsed: 12,
      conservative: 2400,
      median: 2500,
      optimistic: 2600,
      plannedFixedCharges: 1100,
      coversFixedCharges: true,
      safetyMargin: 1300
    },
    hiddenRecurring: [],
    ...overrides
  };
}

describe('buildAnnualTrendScenarios', () => {
  it('returns an empty list on cold start (< 2 completed months)', () => {
    expect(buildAnnualTrendScenarios(null, 2500)).toEqual([]);
    expect(
      buildAnnualTrendScenarios(makePredictions({ hasEnoughHistory: false }), 2500)
    ).toEqual([]);
  });

  it('builds income drop, seasonal peak, and savings boost scenarios when history is sufficient', () => {
    const scenarios = buildAnnualTrendScenarios(makePredictions(), 2000);
    expect(scenarios.map((s) => s.id)).toEqual([
      'income-drop-15',
      'seasonal-peak',
      'savings-boost'
    ]);

    expect(scenarios[0].incomeDelta).toBe(-300);
    expect(scenarios[1].expenseDelta).toBe(80);
    expect(scenarios[2].savingsDelta).toBeGreaterThanOrEqual(50);
  });

  it('omits seasonal scenario when no seasonal positive delta is detected', () => {
    const scenarios = buildAnnualTrendScenarios(
      makePredictions({ nextMonthCalibration: [] }),
      2000
    );
    expect(scenarios.map((s) => s.id)).toEqual(['income-drop-15', 'savings-boost']);
  });
});

```

---

## `frontend/src/__tests__/zeroBasedBannerDeficit.test.tsx`

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ZeroBasedBanner } from '../features/budget/ZeroBasedBanner';
import type { EnvelopeItem } from '../types/budget.types';

function makeEnvelope(overrides: Partial<EnvelopeItem> & { id: string; name: string }): EnvelopeItem {
  return {
    icon: '🛒',
    color: '#7C3AED',
    pillar: 'variable_envelope',
    allocatedAmount: 0,
    spentOrPaidAmount: 0,
    isRecurring: false,
    isPaid: false,
    sortOrder: 0,
    rolloverMode: 'disabled',
    rolloverAmount: 0,
    ...overrides
  } as EnvelopeItem;
}

describe('ZeroBasedBanner — réduction en cas de restant à répartir négatif', () => {
  it('déplie les enveloppes triées par marge disponible et réduit en 1 tap', async () => {
    const user = userEvent.setup();
    const onAutoBalanceToEnvelope = vi.fn().mockResolvedValue(undefined);

    const envCourses = makeEnvelope({
      id: 'env-courses',
      name: 'Courses',
      icon: '🛒',
      allocatedAmount: 400,
      spentOrPaidAmount: 100
    });
    const envLoisirs = makeEnvelope({
      id: 'env-loisirs',
      name: 'Loisirs',
      icon: '🎉',
      allocatedAmount: 150,
      spentOrPaidAmount: 70
    });
    const envPlein = makeEnvelope({
      id: 'env-plein',
      name: 'Transport',
      icon: '🚇',
      allocatedAmount: 80,
      spentOrPaidAmount: 80
    });

    render(
      <ZeroBasedBanner
        remainingToAllocate={-120}
        plannedIncome={2000}
        variableEnvelopes={[envLoisirs, envPlein, envCourses]}
        onAutoBalanceToEnvelope={onAutoBalanceToEnvelope}
      />
    );

    const toggle = screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i });
    await user.click(toggle);

    // Transport n'a aucune marge disponible et ne doit pas apparaître
    expect(screen.queryByRole('button', { name: /Transport/i })).not.toBeInTheDocument();

    const coursesBtn = screen.getByRole('button', { name: /Courses/i });
    const loisirsBtn = screen.getByRole('button', { name: /Loisirs/i });

    // Courses (marge 300 €) doit apparaître avant Loisirs (marge 80 €)
    expect(coursesBtn.compareDocumentPosition(loisirsBtn) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    // Loisirs plafonné à 70 € dépensés → laisse -40,00 €
    expect(loisirsBtn.textContent).toContain('Reste −40,00');

    // Clic sur Courses → réduction de -120 € + message de confirmation
    await user.click(coursesBtn);
    await waitFor(() => {
      expect(onAutoBalanceToEnvelope).toHaveBeenCalledWith(envCourses, -120);
    });
    expect(
      screen.getByText(/Courses réduit de 120,00\s€ \(nouveau budget : 280,00\s€\)\./i)
    ).toBeInTheDocument();
  });

  it('affiche un message explicite quand aucune enveloppe n’a de marge disponible', async () => {
    const user = userEvent.setup();
    const envPlein = makeEnvelope({
      id: 'env-plein',
      name: 'Courses',
      allocatedAmount: 200,
      spentOrPaidAmount: 200
    });

    render(
      <ZeroBasedBanner
        remainingToAllocate={-50}
        plannedIncome={1000}
        variableEnvelopes={[envPlein]}
        onAutoBalanceToEnvelope={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /Auto-équilibrer à 0 €/i }));
    expect(
      screen.getByText(/Toutes les enveloppes variables ont déjà atteint leur montant dépensé/i)
    ).toBeInTheDocument();
  });
});

```
