# Eparnio — Frontend Core & Config

> Export généré automatiquement pour NotebookLM — **59 fichiers**.

## Table des matières

- `frontend/AGENTS.md`
- `frontend/android-widgets/java/com/eparnio/app/DailyBudgetWidgetProvider.kt`
- `frontend/android-widgets/java/com/eparnio/app/EnvelopesWidgetProvider.kt`
- `frontend/android-widgets/java/com/eparnio/app/QuickActionsWidgetProvider.kt`
- `frontend/android-widgets/java/com/eparnio/app/WidgetBridgePlugin.kt`
- `frontend/android-widgets/res/drawable/widget_badge_purple.xml`
- `frontend/android-widgets/res/drawable/widget_bg_card.xml`
- `frontend/android-widgets/res/drawable/widget_btn_pill.xml`
- `frontend/android-widgets/res/drawable/widget_btn_pill_blue.xml`
- `frontend/android-widgets/res/drawable/widget_btn_primary.xml`
- `frontend/android-widgets/res/drawable/widget_info_pill.xml`
- `frontend/android-widgets/res/drawable/widget_progress_amber.xml`
- `frontend/android-widgets/res/drawable/widget_progress_green.xml`
- `frontend/android-widgets/res/drawable/widget_progress_red.xml`
- `frontend/android-widgets/res/layout/widget_daily_budget.xml`
- `frontend/android-widgets/res/layout/widget_envelopes.xml`
- `frontend/android-widgets/res/layout/widget_quick_actions.xml`
- `frontend/android-widgets/res/xml/widget_daily_budget_info.xml`
- `frontend/android-widgets/res/xml/widget_envelopes_info.xml`
- `frontend/android-widgets/res/xml/widget_quick_actions_info.xml`
- `frontend/capacitor.config.ts`
- `frontend/index.html`
- `frontend/package.json`
- `frontend/postcss.config.js`
- `frontend/public/icon.svg`
- `frontend/public/push-sw.js`
- `frontend/scripts/setup-android-widgets.sh`
- `frontend/src/App.tsx`
- `frontend/src/contexts/AppModalsContext.tsx`
- `frontend/src/contexts/BudgetActionsContext.tsx`
- `frontend/src/i18n/enResources.ts`
- `frontend/src/i18n/index.ts`
- `frontend/src/index.css`
- `frontend/src/lib/queryCachePersister.ts`
- `frontend/src/locales/domains/analyticsDomain.ts`
- `frontend/src/locales/domains/authDomain.ts`
- `frontend/src/locales/domains/budgetTools/automationAndRules.ts`
- `frontend/src/locales/domains/budgetTools/calendarAndPatrimoine.ts`
- `frontend/src/locales/domains/budgetTools/searchClosingAndExport.ts`
- `frontend/src/locales/domains/budgetTools/toolsAndReconcile.ts`
- `frontend/src/locales/domains/budgetToolsDomain.ts`
- `frontend/src/locales/domains/savingsSharedDomain.ts`
- `frontend/src/locales/domains/transactionsDomain.ts`
- `frontend/src/locales/en.ts`
- `frontend/src/locales/fr.ts`
- `frontend/src/main.tsx`
- `frontend/src/store/useAuthStore.ts`
- `frontend/src/store/useBudgetStore.ts`
- `frontend/src/styles/designTokens.ts`
- `frontend/src/sw-push.ts`
- `frontend/src/types/api.types.ts`
- `frontend/src/types/budget.types.ts`
- `frontend/src/types/prediction.types.ts`
- `frontend/src/vite-env.d.ts`
- `frontend/tailwind.config.js`
- `frontend/tsconfig.json`
- `frontend/vercel.json`
- `frontend/vite.config.ts`
- `frontend/vitest.config.ts`

---

## `frontend/AGENTS.md`

````md
# Règles Frontend — Eparnio (`frontend/`)

## Stack Technique
* **Core :** React 18+, TypeScript (`strict: true`), Vite, Tailwind CSS.
* **Données & État :** TanStack Query (`@tanstack/react-query`) + Axios (`src/services/`), Zustand (`src/store/`).
* **Navigation & UI :** React Router, Lucide React, Recharts, `vite-plugin-pwa`.
* **Tests & Couverture :** Vitest, `@vitest/coverage-v8`, React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`), `jsdom`.

## Contraintes Mobile-First & Ergonomie Tactile
1. **Conception Mobile d'abord :**
   * Toujours concevoir chaque écran pour une largeur mobile (`375px` à `430px`), encapsulée dans le composant `MobileShell` (`max-w-md mx-auto min-h-dvh`) afin d'offrir un rendu application mobile cohérent sur desktop comme sur smartphone.
2. **Zone de confort du pouce :**
   * Tous les boutons, liens interactifs et items cliquables doivent avoir une zone tactile d'au moins `44px × 44px` (`min-h-11`).
   * La navigation principale est assurée par la `BottomNav` fixée en bas de l'écran (avec `env(safe-area-inset-bottom)`) composée de **5 onglets** (`Revenus`, `Dépenses`, `Enveloppes`, `Epargne`, `Budget` — icône active en violet), accompagnée du bouton flottant bleu `(+)` positionné **en bas à droite** au-dessus de la barre pour créer l'élément principal de l'onglet actif (sur *Enveloppes*, le `(+)` crée uniquement une nouvelle enveloppe).
   * Pour saisir une **dépense variable**, l'utilisateur tape directement sur la carte pastel de l'enveloppe concernée, ouvrant son détail puis le formulaire d'ajout dans un `BottomSheet` doté d'un grand montant centré avec sous-titre `Restant` en direct, **pavé numérique tactile intégré (`NumericKeypad`)** et cartes blanches (`Nom`, `Date`, `Payé par...`).
   * Tous les formulaires de création (revenu, charge fixe, enveloppe) suivent le patron visuel `CreationFormModal` défini dans le skill `eparnio-mobile-ui` (trio de bulles d'icônes, grand montant + `Restant à répartir`, cartes blanches `Nom`, `Date`, `Récurrence`, `Apparence Icône` + 11 pastilles couleur, bouton bleu `Ajouter`).

## Règles Visuelles & Formatage Financier
* **Chiffres alignés :** Appliquer systématiquement `tabular-nums` (`font-variant-numeric: tabular-nums`) sur tous les montants en euros, compteurs et pourcentages.
* **Formatage français :** Utiliser un helper dédié reposant sur `Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })`.
* **Design System :** Avant de créer ou modifier un composant UI, une carte, une barre de progression, un tiroir modal ou un écran, activer et suivre le skill `eparnio-mobile-ui`.

## Architecture du Code Frontend
* **Couche API isolée :** Aucun appel `fetch` ou `axios` directement dans les composants React. Tout passe par `src/services/*.service.ts` et des hooks TanStack Query.
* **Fraîcheur des données :** Toute mutation (`POST`, `PATCH`, `DELETE`) sur une enveloppe, une charge fixe ou une transaction doit invalider les clés TanStack Query impactées (`['period']`, `['envelopes']`, `['transactions']`, `['analytics']`) pour que le *Reste à vivre* et le *Reste à attribuer* soient toujours synchronisés à l'écran.

## Tests Automatisés & Couverture Obligatoires
* **Tests de composants & parcours utilisateur :** Pour chaque nouveau composant UI clé (`RingGauge`, `PastelEnvelopeCard`, `NumericKeypad`, `CreationFormModal`...) ou écran fonctionnel, ajouter des tests Vitest + React Testing Library dans `src/__tests__/` ou en co-localisation (`*.test.tsx`).
* **Non-régression & Couverture :** Exécuter `npx vitest run --coverage` (ou `npm run test:coverage` à la racine) après chaque développement pour vérifier l'absence de régression et contrôler la couverture de code.

````

---

## `frontend/android-widgets/java/com/eparnio/app/DailyBudgetWidgetProvider.kt`

```kotlin
package com.eparnio.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.widget.RemoteViews
import org.json.JSONArray
import org.json.JSONObject

class DailyBudgetWidgetProvider : AppWidgetProvider() {

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == ACTION_SWITCH_BUDGET) {
            switchToNextBudget(context)
            val manager = AppWidgetManager.getInstance(context)
            val ids = manager.getAppWidgetIds(ComponentName(context, DailyBudgetWidgetProvider::class.java))
            for (appWidgetId in ids) {
                updateAppWidget(context, manager, appWidgetId)
            }
        }
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId)
        }
    }

    companion object {
        const val ACTION_SWITCH_BUDGET = "com.eparnio.app.ACTION_SWITCH_WIDGET_BUDGET"

        private fun getBudgetsList(context: Context): List<JSONObject> {
            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val raw = prefs.getString(WidgetBridgePlugin.KEY_BUDGETS_JSON, null) ?: return emptyList()
            return try {
                val arr = JSONArray(raw)
                val list = mutableListOf<JSONObject>()
                for (i in 0 until arr.length()) {
                    arr.optJSONObject(i)?.let { list.add(it) }
                }
                list
            } catch (_: Exception) {
                emptyList()
            }
        }

        private fun switchToNextBudget(context: Context) {
            val budgets = getBudgetsList(context)
            if (budgets.size <= 1) return

            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val currentId = prefs.getString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, null)
            val currentIndex = budgets.indexOfFirst { it.optString("id") == currentId }
            val nextIndex = if (currentIndex == -1) 0 else (currentIndex + 1) % budgets.size
            val nextId = budgets[nextIndex].optString("id")

            prefs.edit().putString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, nextId).apply()
        }

        fun updateAppWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int
        ) {
            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val budgets = getBudgetsList(context)
            val selectedId = prefs.getString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, null)
            val activeEntry = budgets.firstOrNull { it.optString("id") == selectedId }
                ?: budgets.firstOrNull()

            val dailyBudget = activeEntry?.optString("dailyBudget")
                ?: prefs.getString(WidgetBridgePlugin.KEY_DAILY_BUDGET, null)
            val remainingToLive = activeEntry?.optString("remainingToLive")
                ?: prefs.getString(WidgetBridgePlugin.KEY_REMAINING_TO_LIVE, null)
            val daysRemaining = activeEntry?.optInt("daysRemaining", 0)
                ?: prefs.getInt(WidgetBridgePlugin.KEY_DAYS_REMAINING, 0)
            val budgetName = activeEntry?.optString("budgetName", "Eparnio")
                ?: (prefs.getString(WidgetBridgePlugin.KEY_BUDGET_NAME, "Eparnio") ?: "Eparnio")
            val isNegative = activeEntry?.optBoolean("isNegative", false)
                ?: prefs.getBoolean(WidgetBridgePlugin.KEY_IS_NEGATIVE, false)

            val views = RemoteViews(context.packageName, R.layout.widget_daily_budget)
            val badgeLabel = if (budgets.size > 1) "$budgetName  ⇄" else budgetName
            views.setTextViewText(R.id.widget_budget_name, badgeLabel)

            if (dailyBudget == null || remainingToLive == null) {
                views.setTextViewText(R.id.widget_daily_amount, "-- € / jour")
                views.setTextViewText(R.id.widget_remaining_info, "Ouvrez Eparnio pour synchroniser")
                views.setTextColor(R.id.widget_daily_amount, Color.parseColor("#0F172A"))
            } else {
                views.setTextViewText(R.id.widget_daily_amount, "$dailyBudget € / jour")
                val dayLabel = if (daysRemaining <= 1) "jour" else "jours"
                views.setTextViewText(
                    R.id.widget_remaining_info,
                    "Reste $remainingToLive € · $daysRemaining $dayLabel"
                )
                views.setTextColor(
                    R.id.widget_daily_amount,
                    Color.parseColor(if (isNegative) "#EF4444" else "#16A34A")
                )
            }

            // Tap sur la carte -> ouvrir Eparnio
            val openAppIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
            if (openAppIntent != null) {
                val openPendingIntent = PendingIntent.getActivity(
                    context,
                    100,
                    openAppIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                views.setOnClickPendingIntent(R.id.widget_daily_root, openPendingIntent)
            }

            // Tap sur le badge du budget -> switcher vers le budget suivant sans ouvrir l'app
            if (budgets.size > 1) {
                val switchIntent = Intent(context, DailyBudgetWidgetProvider::class.java).apply {
                    action = ACTION_SWITCH_BUDGET
                }
                val switchPendingIntent = PendingIntent.getBroadcast(
                    context,
                    102,
                    switchIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                views.setOnClickPendingIntent(R.id.widget_budget_name, switchPendingIntent)
            } else if (openAppIntent != null) {
                val openPendingIntent = PendingIntent.getActivity(
                    context,
                    100,
                    openAppIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                views.setOnClickPendingIntent(R.id.widget_budget_name, openPendingIntent)
            }

            // Tap sur le bouton "+" -> Quick-Add direct
            val quickAddIntent = Intent(Intent.ACTION_VIEW, Uri.parse("eparnio://quick-add")).apply {
                setPackage(context.packageName)
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            val quickAddPendingIntent = PendingIntent.getActivity(
                context,
                101,
                quickAddIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_btn_quick_add, quickAddPendingIntent)

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}

```

---

## `frontend/android-widgets/java/com/eparnio/app/EnvelopesWidgetProvider.kt`

```kotlin
package com.eparnio.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.view.View
import android.widget.RemoteViews
import org.json.JSONArray
import org.json.JSONObject

class EnvelopesWidgetProvider : AppWidgetProvider() {

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == ACTION_SWITCH_ENVELOPES_BUDGET) {
            switchToNextBudget(context)
            val manager = AppWidgetManager.getInstance(context)
            val ids = manager.getAppWidgetIds(ComponentName(context, EnvelopesWidgetProvider::class.java))
            for (appWidgetId in ids) {
                updateAppWidget(context, manager, appWidgetId)
            }
        }
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId)
        }
    }

    companion object {
        const val ACTION_SWITCH_ENVELOPES_BUDGET = "com.eparnio.app.ACTION_SWITCH_ENVELOPES_BUDGET"

        private val ROW_IDS = intArrayOf(
            R.id.widget_env_row_1,
            R.id.widget_env_row_2,
            R.id.widget_env_row_3,
            R.id.widget_env_row_4
        )
        private val LABEL_IDS = intArrayOf(
            R.id.widget_env_label_1,
            R.id.widget_env_label_2,
            R.id.widget_env_label_3,
            R.id.widget_env_label_4
        )
        private val AMOUNT_IDS = intArrayOf(
            R.id.widget_env_amount_1,
            R.id.widget_env_amount_2,
            R.id.widget_env_amount_3,
            R.id.widget_env_amount_4
        )
        private val PROGRESS_IDS = intArrayOf(
            R.id.widget_env_progress_1,
            R.id.widget_env_progress_2,
            R.id.widget_env_progress_3,
            R.id.widget_env_progress_4
        )

        private fun getBudgetsList(context: Context): List<JSONObject> {
            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val raw = prefs.getString(WidgetBridgePlugin.KEY_BUDGETS_JSON, null) ?: return emptyList()
            return try {
                val arr = JSONArray(raw)
                val list = mutableListOf<JSONObject>()
                for (i in 0 until arr.length()) {
                    arr.optJSONObject(i)?.let { list.add(it) }
                }
                list
            } catch (_: Exception) {
                emptyList()
            }
        }

        private fun switchToNextBudget(context: Context) {
            val budgets = getBudgetsList(context)
            if (budgets.size <= 1) return

            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val currentId = prefs.getString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, null)
            val currentIndex = budgets.indexOfFirst { it.optString("id") == currentId }
            val nextIndex = if (currentIndex == -1) 0 else (currentIndex + 1) % budgets.size
            val nextId = budgets[nextIndex].optString("id")

            prefs.edit().putString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, nextId).apply()
        }

        fun updateAppWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int
        ) {
            val prefs = context.getSharedPreferences(WidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
            val budgets = getBudgetsList(context)
            val selectedId = prefs.getString(WidgetBridgePlugin.KEY_SELECTED_BUDGET_ID, null)
            val activeEntry = budgets.firstOrNull { it.optString("id") == selectedId }
                ?: budgets.firstOrNull()

            val budgetId = activeEntry?.optString("id", "") ?: ""
            val budgetName = activeEntry?.optString("budgetName", "Eparnio")
                ?: (prefs.getString(WidgetBridgePlugin.KEY_BUDGET_NAME, "Eparnio") ?: "Eparnio")
            val envelopesArr = activeEntry?.optJSONArray("envelopes") ?: JSONArray()

            val views = RemoteViews(context.packageName, R.layout.widget_envelopes)
            val badgeLabel = if (budgets.size > 1) "$budgetName  ⇄" else budgetName
            views.setTextViewText(R.id.widget_env_budget_name, badgeLabel)

            // Tap sur le fond -> ouvrir Eparnio
            val openAppIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
            if (openAppIntent != null) {
                val openPendingIntent = PendingIntent.getActivity(
                    context,
                    300,
                    openAppIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                views.setOnClickPendingIntent(R.id.widget_envelopes_root, openPendingIntent)
            }

            // Tap sur le badge -> switcher de budget sans ouvrir l'app
            if (budgets.size > 1) {
                val switchIntent = Intent(context, EnvelopesWidgetProvider::class.java).apply {
                    action = ACTION_SWITCH_ENVELOPES_BUDGET
                }
                val switchPendingIntent = PendingIntent.getBroadcast(
                    context,
                    301,
                    switchIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                )
                views.setOnClickPendingIntent(R.id.widget_env_budget_name, switchPendingIntent)
            }

            val count = minOf(envelopesArr.length(), 4)
            if (count == 0) {
                views.setViewVisibility(R.id.widget_env_empty, View.VISIBLE)
                views.setTextViewText(R.id.widget_env_total, "")
                for (i in 0 until 4) {
                    views.setViewVisibility(ROW_IDS[i], View.GONE)
                }
            } else {
                views.setViewVisibility(R.id.widget_env_empty, View.GONE)
                var totalRemaining = 0.0
                for (i in 0 until 4) {
                    if (i < count) {
                        val env = envelopesArr.optJSONObject(i)
                        if (env != null) {
                            val envId = env.optString("id", "")
                            val icon = env.optString("icon", "💳")
                            val name = env.optString("name", "Enveloppe")
                            val remaining = env.optDouble("remaining", 0.0)
                            val percentUsed = env.optInt("percentUsed", 0).coerceIn(0, 100)
                            totalRemaining += remaining

                            val formattedRem = String.format(java.util.Locale.FRANCE, "%.0f €", remaining)
                            views.setViewVisibility(ROW_IDS[i], View.VISIBLE)
                            views.setTextViewText(LABEL_IDS[i], "$icon $name")
                            views.setTextViewText(AMOUNT_IDS[i], formattedRem)
                            views.setProgressBar(PROGRESS_IDS[i], 100, percentUsed, false)

                            val amountColor = when {
                                remaining < 0.0 || percentUsed >= 100 -> "#EF4444"
                                percentUsed >= 80 -> "#D97706"
                                else -> "#16A34A"
                            }
                            views.setTextColor(AMOUNT_IDS[i], Color.parseColor(amountColor))

                            // Tap sur la ligne -> ajout rapide pré-affecté à cette enveloppe
                            val uriBuilder = Uri.parse("eparnio://quick-add").buildUpon()
                            if (envId.isNotBlank()) uriBuilder.appendQueryParameter("envelopeId", envId)
                            if (budgetId.isNotBlank()) uriBuilder.appendQueryParameter("budgetId", budgetId)
                            val envIntent = Intent(Intent.ACTION_VIEW, uriBuilder.build()).apply {
                                setPackage(context.packageName)
                                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
                            }
                            val envPendingIntent = PendingIntent.getActivity(
                                context,
                                310 + i,
                                envIntent,
                                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                            )
                            views.setOnClickPendingIntent(ROW_IDS[i], envPendingIntent)
                        }
                    } else {
                        views.setViewVisibility(ROW_IDS[i], View.GONE)
                    }
                }
                val formattedTotal = String.format(java.util.Locale.FRANCE, "Reste %.0f €", totalRemaining)
                views.setTextViewText(R.id.widget_env_total, formattedTotal)
            }

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}

```

---

## `frontend/android-widgets/java/com/eparnio/app/QuickActionsWidgetProvider.kt`

```kotlin
package com.eparnio.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.RemoteViews

class QuickActionsWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            val views = RemoteViews(context.packageName, R.layout.widget_quick_actions)

            views.setOnClickPendingIntent(
                R.id.widget_action_add,
                buildDeepLinkPendingIntent(context, 201, "eparnio://quick-add")
            )
            views.setOnClickPendingIntent(
                R.id.widget_action_voice,
                buildDeepLinkPendingIntent(context, 202, "eparnio://quick-add?mode=voice")
            )
            views.setOnClickPendingIntent(
                R.id.widget_action_ocr,
                buildDeepLinkPendingIntent(context, 203, "eparnio://quick-add?mode=ocr")
            )

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }

    private fun buildDeepLinkPendingIntent(
        context: Context,
        requestCode: Int,
        uriString: String
    ): PendingIntent {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(uriString)).apply {
            setPackage(context.packageName)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }
}

```

---

## `frontend/android-widgets/java/com/eparnio/app/WidgetBridgePlugin.kt`

```kotlin
package com.eparnio.app

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import org.json.JSONArray
import org.json.JSONObject

@CapacitorPlugin(name = "WidgetBridge")
class WidgetBridgePlugin : Plugin() {

    companion object {
        const val PREFS_NAME = "eparnio_widget_prefs"
        const val KEY_DAILY_BUDGET = "dailyBudget"
        const val KEY_REMAINING_TO_LIVE = "remainingToLive"
        const val KEY_DAYS_REMAINING = "daysRemaining"
        const val KEY_BUDGET_NAME = "budgetName"
        const val KEY_IS_NEGATIVE = "isNegative"
        const val KEY_BUDGETS_JSON = "budgetsJson"
        const val KEY_SELECTED_BUDGET_ID = "selectedBudgetId"
    }

    @PluginMethod
    fun updateWidgetData(call: PluginCall) {
        val budgetId = call.getString("budgetId")
        val dailyBudget = call.getDouble("dailyBudget") ?: 0.0
        val remainingToLive = call.getDouble("remainingToLive") ?: 0.0
        val daysRemaining = call.getInt("daysRemaining") ?: 0
        val budgetName = call.getString("budgetName") ?: "Eparnio"
        val isNegative = call.getBoolean("isNegative") ?: (remainingToLive < 0.0)
        val envelopesArray = call.getArray("envelopes") ?: JSONArray()

        val formattedDaily = String.format(java.util.Locale.FRANCE, "%.2f", dailyBudget)
        val formattedRemaining = String.format(java.util.Locale.FRANCE, "%.2f", remainingToLive)
        val entryId = if (!budgetId.isNullOrBlank()) budgetId else budgetName

        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existingJson = prefs.getString(KEY_BUDGETS_JSON, "[]") ?: "[]"
        val budgetsArray = try {
            JSONArray(existingJson)
        } catch (_: Exception) {
            JSONArray()
        }

        val entry = JSONObject().apply {
            put("id", entryId)
            put("budgetName", budgetName)
            put("dailyBudget", formattedDaily)
            put("remainingToLive", formattedRemaining)
            put("daysRemaining", daysRemaining)
            put("isNegative", isNegative)
            put("envelopes", envelopesArray)
        }

        var replaced = false
        for (i in 0 until budgetsArray.length()) {
            val item = budgetsArray.optJSONObject(i)
            if (item != null && item.optString("id") == entryId) {
                budgetsArray.put(i, entry)
                replaced = true
                break
            }
        }
        if (!replaced) {
            budgetsArray.put(entry)
        }

        prefs.edit()
            .putString(KEY_DAILY_BUDGET, formattedDaily)
            .putString(KEY_REMAINING_TO_LIVE, formattedRemaining)
            .putInt(KEY_DAYS_REMAINING, daysRemaining)
            .putString(KEY_BUDGET_NAME, budgetName)
            .putBoolean(KEY_IS_NEGATIVE, isNegative)
            .putString(KEY_BUDGETS_JSON, budgetsArray.toString())
            .putString(KEY_SELECTED_BUDGET_ID, entryId)
            .apply()

        val manager = AppWidgetManager.getInstance(context)
        val dailyIds = manager.getAppWidgetIds(ComponentName(context, DailyBudgetWidgetProvider::class.java))
        if (dailyIds.isNotEmpty()) {
            val intent = Intent(context, DailyBudgetWidgetProvider::class.java).apply {
                action = AppWidgetManager.ACTION_APPWIDGET_UPDATE
                putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, dailyIds)
            }
            context.sendBroadcast(intent)
        }

        val envelopeIds = manager.getAppWidgetIds(ComponentName(context, EnvelopesWidgetProvider::class.java))
        if (envelopeIds.isNotEmpty()) {
            val intent = Intent(context, EnvelopesWidgetProvider::class.java).apply {
                action = AppWidgetManager.ACTION_APPWIDGET_UPDATE
                putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, envelopeIds)
            }
            context.sendBroadcast(intent)
        }

        call.resolve()
    }
}

```

---

## `frontend/android-widgets/res/drawable/widget_badge_purple.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="14dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_bg_card.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:angle="315"
        android:startColor="#FFFFFF"
        android:endColor="#F5F3FF"
        android:type="linear" />
    <corners android:radius="26dp" />
    <stroke android:width="1dp" android:color="#E9D5FF" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_btn_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_btn_pill_blue.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#EFF6FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#BFDBFE" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_btn_primary.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <gradient
        android:angle="315"
        android:startColor="#7C3AED"
        android:endColor="#1D7DFA"
        android:type="linear" />
    <corners android:radius="26dp" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_info_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FFFFFF" />
    <corners android:radius="12dp" />
    <stroke android:width="1dp" android:color="#E2E8F0" />
</shape>

```

---

## `frontend/android-widgets/res/drawable/widget_progress_amber.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:id="@android:id/background">
        <shape android:shape="rectangle">
            <solid android:color="#E2E8F0" />
            <corners android:radius="4dp" />
        </shape>
    </item>
    <item android:id="@android:id/progress">
        <clip>
            <shape android:shape="rectangle">
                <solid android:color="#F59E0B" />
                <corners android:radius="4dp" />
            </shape>
        </clip>
    </item>
</layer-list>

```

---

## `frontend/android-widgets/res/drawable/widget_progress_green.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:id="@android:id/background">
        <shape android:shape="rectangle">
            <solid android:color="#E2E8F0" />
            <corners android:radius="4dp" />
        </shape>
    </item>
    <item android:id="@android:id/progress">
        <clip>
            <shape android:shape="rectangle">
                <solid android:color="#22C55E" />
                <corners android:radius="4dp" />
            </shape>
        </clip>
    </item>
</layer-list>

```

---

## `frontend/android-widgets/res/drawable/widget_progress_red.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:id="@android:id/background">
        <shape android:shape="rectangle">
            <solid android:color="#E2E8F0" />
            <corners android:radius="4dp" />
        </shape>
    </item>
    <item android:id="@android:id/progress">
        <clip>
            <shape android:shape="rectangle">
                <solid android:color="#EF4444" />
                <corners android:radius="4dp" />
            </shape>
        </clip>
    </item>
</layer-list>

```

---

## `frontend/android-widgets/res/layout/widget_daily_budget.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_daily_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/widget_bg_card"
    android:gravity="center_vertical"
    android:orientation="horizontal"
    android:paddingStart="18dp"
    android:paddingTop="14dp"
    android:paddingEnd="16dp"
    android:paddingBottom="14dp">

    <LinearLayout
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_weight="1"
        android:orientation="vertical">

        <LinearLayout
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="18dp"
                android:layout_height="18dp"
                android:contentDescription="Eparnio"
                android:src="@mipmap/ic_launcher" />

            <TextView
                android:id="@+id/widget_budget_name"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="6dp"
                android:background="@drawable/widget_badge_purple"
                android:ellipsize="end"
                android:maxLines="1"
                android:paddingStart="10dp"
                android:paddingTop="4dp"
                android:paddingEnd="10dp"
                android:paddingBottom="4dp"
                android:text="Eparnio"
                android:textColor="#6D28D9"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <TextView
            android:id="@+id/widget_daily_amount"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="6dp"
            android:fontFamily="sans-serif-medium"
            android:text="-- € / jour"
            android:textColor="#16A34A"
            android:textSize="25sp"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/widget_remaining_info"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="6dp"
            android:background="@drawable/widget_info_pill"
            android:ellipsize="end"
            android:maxLines="1"
            android:paddingStart="10dp"
            android:paddingTop="4dp"
            android:paddingEnd="10dp"
            android:paddingBottom="4dp"
            android:text="Ouvrez Eparnio pour synchroniser"
            android:textColor="#475569"
            android:textSize="11sp"
            android:textStyle="bold" />
    </LinearLayout>

    <TextView
        android:id="@+id/widget_btn_quick_add"
        android:layout_width="52dp"
        android:layout_height="52dp"
        android:layout_marginStart="12dp"
        android:background="@drawable/widget_btn_primary"
        android:contentDescription="Ajouter une dépense"
        android:gravity="center"
        android:text="+"
        android:textColor="#FFFFFF"
        android:textSize="26sp"
        android:textStyle="bold" />
</LinearLayout>

```

---

## `frontend/android-widgets/res/layout/widget_envelopes.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_envelopes_root"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/widget_bg_card"
    android:orientation="vertical"
    android:paddingStart="16dp"
    android:paddingTop="12dp"
    android:paddingEnd="16dp"
    android:paddingBottom="12dp">

    <!-- En-tête : icône Eparnio + badge switcher budget + total restant -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:gravity="center_vertical"
        android:orientation="horizontal">

        <ImageView
            android:layout_width="18dp"
            android:layout_height="18dp"
            android:contentDescription="Eparnio"
            android:src="@mipmap/ic_launcher" />

        <TextView
            android:id="@+id/widget_env_budget_name"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginStart="6dp"
            android:background="@drawable/widget_badge_purple"
            android:ellipsize="end"
            android:maxLines="1"
            android:paddingStart="10dp"
            android:paddingTop="3dp"
            android:paddingEnd="10dp"
            android:paddingBottom="3dp"
            android:text="Eparnio"
            android:textColor="#6D28D9"
            android:textSize="11sp"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/widget_env_total"
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_weight="1"
            android:ellipsize="end"
            android:gravity="end"
            android:maxLines="1"
            android:text=""
            android:textColor="#64748B"
            android:textSize="11sp"
            android:textStyle="bold" />
    </LinearLayout>

    <!-- État vide -->
    <TextView
        android:id="@+id/widget_env_empty"
        android:layout_width="match_parent"
        android:layout_height="0dp"
        android:layout_weight="1"
        android:gravity="center"
        android:text="Ouvrez Eparnio pour synchroniser vos enveloppes"
        android:textColor="#64748B"
        android:textSize="12sp"
        android:visibility="visible" />

    <!-- Ligne 1 -->
    <LinearLayout
        android:id="@+id/widget_env_row_1"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="8dp"
        android:orientation="vertical"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/widget_env_label_1"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:ellipsize="end"
                android:maxLines="1"
                android:textColor="#0F172A"
                android:textSize="12sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/widget_env_amount_1"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:textColor="#16A34A"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <ProgressBar
            android:id="@+id/widget_env_progress_1"
            style="?android:attr/progressBarStyleHorizontal"
            android:layout_width="match_parent"
            android:layout_height="5dp"
            android:layout_marginTop="3dp"
            android:max="100"
            android:progress="0"
            android:progressDrawable="@drawable/widget_progress_green" />
    </LinearLayout>

    <!-- Ligne 2 -->
    <LinearLayout
        android:id="@+id/widget_env_row_2"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="7dp"
        android:orientation="vertical"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/widget_env_label_2"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:ellipsize="end"
                android:maxLines="1"
                android:textColor="#0F172A"
                android:textSize="12sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/widget_env_amount_2"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:textColor="#16A34A"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <ProgressBar
            android:id="@+id/widget_env_progress_2"
            style="?android:attr/progressBarStyleHorizontal"
            android:layout_width="match_parent"
            android:layout_height="5dp"
            android:layout_marginTop="3dp"
            android:max="100"
            android:progress="0"
            android:progressDrawable="@drawable/widget_progress_green" />
    </LinearLayout>

    <!-- Ligne 3 -->
    <LinearLayout
        android:id="@+id/widget_env_row_3"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="7dp"
        android:orientation="vertical"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/widget_env_label_3"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:ellipsize="end"
                android:maxLines="1"
                android:textColor="#0F172A"
                android:textSize="12sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/widget_env_amount_3"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:textColor="#16A34A"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <ProgressBar
            android:id="@+id/widget_env_progress_3"
            style="?android:attr/progressBarStyleHorizontal"
            android:layout_width="match_parent"
            android:layout_height="5dp"
            android:layout_marginTop="3dp"
            android:max="100"
            android:progress="0"
            android:progressDrawable="@drawable/widget_progress_green" />
    </LinearLayout>

    <!-- Ligne 4 -->
    <LinearLayout
        android:id="@+id/widget_env_row_4"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="7dp"
        android:orientation="vertical"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/widget_env_label_4"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:ellipsize="end"
                android:maxLines="1"
                android:textColor="#0F172A"
                android:textSize="12sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/widget_env_amount_4"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:textColor="#16A34A"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <ProgressBar
            android:id="@+id/widget_env_progress_4"
            style="?android:attr/progressBarStyleHorizontal"
            android:layout_width="match_parent"
            android:layout_height="5dp"
            android:layout_marginTop="3dp"
            android:max="100"
            android:progress="0"
            android:progressDrawable="@drawable/widget_progress_green" />
    </LinearLayout>
</LinearLayout>

```

---

## `frontend/android-widgets/res/layout/widget_quick_actions.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/widget_bg_card"
    android:gravity="center_vertical"
    android:orientation="horizontal"
    android:paddingStart="12dp"
    android:paddingTop="10dp"
    android:paddingEnd="12dp"
    android:paddingBottom="10dp">

    <TextView
        android:id="@+id/widget_action_add"
        android:layout_width="0dp"
        android:layout_height="46dp"
        android:layout_weight="1.15"
        android:background="@drawable/widget_btn_primary"
        android:gravity="center"
        android:text="+ Dépense"
        android:textColor="#FFFFFF"
        android:textSize="13sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/widget_action_voice"
        android:layout_width="0dp"
        android:layout_height="46dp"
        android:layout_marginStart="8dp"
        android:layout_weight="1"
        android:background="@drawable/widget_btn_pill"
        android:gravity="center"
        android:text="🎤 Voix"
        android:textColor="#6D28D9"
        android:textSize="13sp"
        android:textStyle="bold" />

    <TextView
        android:id="@+id/widget_action_ocr"
        android:layout_width="0dp"
        android:layout_height="46dp"
        android:layout_marginStart="8dp"
        android:layout_weight="1"
        android:background="@drawable/widget_btn_pill_blue"
        android:gravity="center"
        android:text="📷 Ticket"
        android:textColor="#1D4ED8"
        android:textSize="13sp"
        android:textStyle="bold" />
</LinearLayout>

```

---

## `frontend/android-widgets/res/xml/widget_daily_budget_info.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:initialLayout="@layout/widget_daily_budget"
    android:minWidth="250dp"
    android:minHeight="110dp"
    android:resizeMode="horizontal|vertical"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:widgetCategory="home_screen" />

```

---

## `frontend/android-widgets/res/xml/widget_envelopes_info.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:description="@string/app_name"
    android:initialLayout="@layout/widget_envelopes"
    android:minWidth="250dp"
    android:minHeight="130dp"
    android:resizeMode="horizontal|vertical"
    android:targetCellWidth="4"
    android:targetCellHeight="2"
    android:updatePeriodMillis="1800000"
    android:widgetCategory="home_screen" />

```

---

## `frontend/android-widgets/res/xml/widget_quick_actions_info.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:initialLayout="@layout/widget_quick_actions"
    android:minWidth="250dp"
    android:minHeight="56dp"
    android:resizeMode="horizontal"
    android:targetCellWidth="4"
    android:targetCellHeight="1"
    android:updatePeriodMillis="0"
    android:widgetCategory="home_screen" />

```

---

## `frontend/capacitor.config.ts`

```ts
import fs from 'node:fs';
import path from 'node:path';

/**
 * Configuration Capacitor Android (Mode Hybride).
 * L'APK charge l'application déployée sur Vercel (`VITE_CAPACITOR_SERVER_URL`) afin que
 * chaque mise à jour React soit disponible instantanément sans renvoyer un nouvel APK,
 * tout en conservant le pont natif vers les widgets d'écran d'accueil Android.
 */
function readEnvValue(key: string): string | undefined {
  const fromProcess = process.env[key]?.trim();
  if (fromProcess) return fromProcess;

  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return undefined;

  const content = fs.readFileSync(envPath, 'utf-8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    if (trimmed.slice(0, eqIndex).trim() === key) {
      return trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    }
  }
  return undefined;
}

const serverUrl = readEnvValue('VITE_CAPACITOR_SERVER_URL');

const config = {
  appId: 'com.eparnio.app',
  appName: 'Eparnio',
  webDir: 'dist',
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: false
        }
      }
    : {}),
  android: {
    allowMixedContent: false
  }
};

export default config;

```

---

## `frontend/index.html`

```html
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#7C3AED" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#020617" media="(prefers-color-scheme: dark)" />
    <meta
      name="description"
      content="Eparnio — Application Mobile-First de gestion budgétaire Base Zéro personnelle et partagée."
    />
    <link rel="icon" type="image/svg+xml" href="/icon.svg" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <title>Eparnio — Budget Base Zéro</title>
  </head>
  <body class="bg-eparnio-bg text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

---

## `frontend/package.json`

```json
{
  "name": "eparnio-frontend",
  "version": "0.24.2",
  "private": true,
  "type": "module",
  "description": "Interface Mobile-First / PWA React + TypeScript + Tailwind CSS pour Eparnio",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview --port 5173",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:coverage": "vitest run --coverage",
    "android:sync": "npm run build && npx cap sync android",
    "android:open": "npx cap open android"
  },
  "dependencies": {
    "@capacitor/android": "^6.2.0",
    "@capacitor/app": "^6.0.2",
    "@capacitor/core": "^6.2.0",
    "@fontsource/inter": "^5.1.1",
    "@fontsource/plus-jakarta-sans": "^5.1.0",
    "@simplewebauthn/browser": "^14.0.0",
    "@tanstack/react-query": "^5.108.9",
    "axios": "^1.22.0",
    "lucide-react": "^0.473.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "recharts": "^2.15.0",
    "tesseract.js": "^7.0.0",
    "zustand": "^5.0.3"
  },
  "devDependencies": {
    "@capacitor/cli": "^6.2.0",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.0",
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "@vitest/coverage-v8": "^2.1.8",
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.5.1",
    "tailwindcss": "^3.4.17",
    "typescript": "^7.1.2",
    "vite": "^6.0.7",
    "vite-plugin-pwa": "^0.21.1",
    "vitest": "^2.1.8"
  }
}
```

---

## `frontend/postcss.config.js`

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

```

---

## `frontend/public/icon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7C3AED" />
      <stop offset="100%" stop-color="#1D7DFA" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#0F172A" flood-opacity="0.18" />
    </filter>
  </defs>

  <!-- Fond dégradé -->
  <rect width="512" height="512" rx="112" fill="url(#bg)" />

  <!-- Enveloppe blanche -->
  <g filter="url(#shadow)">
    <rect x="96" y="156" width="320" height="220" rx="36" fill="#FFFFFF" />
    <path
      d="M114 176L256 278L398 176"
      stroke="#CBD5E1"
      stroke-width="18"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </g>

  <!-- Badge vert émeraude avec coche -->
  <g filter="url(#shadow)">
    <circle cx="384" cy="156" r="54" fill="#22C55E" stroke="#FFFFFF" stroke-width="10" />
    <path
      d="M360 156L376 172L408 140"
      stroke="#FFFFFF"
      stroke-width="14"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </g>
</svg>

```

---

## `frontend/public/push-sw.js`

```js
self.addEventListener('push', (event) => {
  if (!event.data) return;
  try {
    const data = event.data.json();
    event.waitUntil(
      self.registration.showNotification(data.title || 'Eparnio', {
        body: data.body || '',
        tag: data.tag || 'eparnio-notification',
        icon: '/icon.svg',
        badge: '/icon.svg',
        data: { url: data.url || '/' }
      })
    );
  } catch {
    const fallbackText = event.data.text ? event.data.text() : '';
    if (fallbackText) {
      event.waitUntil(
        self.registration.showNotification('Eparnio', {
          body: fallbackText,
          icon: '/icon.svg',
          badge: '/icon.svg',
          data: { url: '/' }
        })
      );
    }
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          void client.focus();
          if ('navigate' in client) {
            return client.navigate(targetUrl);
          }
          return client;
        }
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});

```

---

## `frontend/scripts/setup-android-widgets.sh`

```bash
#!/usr/bin/env bash
set -euo pipefail

# Installe les 2 widgets Android Eparnio + le plugin WidgetBridge dans frontend/android/
# À exécuter sur Mac après `npx cap add android`.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
ANDROID_MAIN="$FRONTEND_DIR/android/app/src/main"
WIDGETS_SRC="$FRONTEND_DIR/android-widgets"

if [ ! -d "$ANDROID_MAIN" ]; then
  echo "❌ Dossier $ANDROID_MAIN introuvable. Lancez d'abord : cd frontend && npx cap add android"
  exit 1
fi

echo "📦 Copie des fichiers Kotlin et ressources XML des widgets..."
mkdir -p "$ANDROID_MAIN/java/com/eparnio/app"
mkdir -p "$ANDROID_MAIN/res/layout" "$ANDROID_MAIN/res/xml" "$ANDROID_MAIN/res/drawable"

cp "$WIDGETS_SRC/java/com/eparnio/app/"*.kt "$ANDROID_MAIN/java/com/eparnio/app/"
cp "$WIDGETS_SRC/res/layout/"*.xml "$ANDROID_MAIN/res/layout/"
cp "$WIDGETS_SRC/res/xml/"*.xml "$ANDROID_MAIN/res/xml/"
cp "$WIDGETS_SRC/res/drawable/"*.xml "$ANDROID_MAIN/res/drawable/"

echo "✅ Fichiers widgets copiés dans $ANDROID_MAIN"
echo ""
echo "ℹ️  Vérifiez ensuite 2 points dans Android Studio (une seule fois) :"
echo "   1. MainActivity.java / MainActivity.kt : enregistrez registerPlugin(WidgetBridgePlugin.class) dans onCreate()."
echo "   2. AndroidManifest.xml : ajoutez l'<intent-filter> eparnio://quick-add et les 3 <receiver> DailyBudgetWidgetProvider, QuickActionsWidgetProvider & EnvelopesWidgetProvider."

```

---

## `frontend/src/App.tsx`

```tsx
import { ArrowLeftRight, Camera, Mic } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { MobileShell } from './components/layout/MobileShell';
import type { QuickAddRadialAction } from './components/layout/QuickAddButton';
import { AppModalsProvider } from './contexts/AppModalsContext';
import { BudgetActionsProvider } from './contexts/BudgetActionsContext';
import { AppModalsHost } from './features/app/AppModalsHost';
import { AppStatusBanner } from './features/app/AppStatusBanner';
import { AppTabContent } from './features/app/AppTabContent';
import { AuthSplashFallback } from './features/app/AuthSplashFallback';
import { EnvelopeDetailContainer } from './features/app/EnvelopeDetailContainer';
import { EnvelopeSavingsTransferHost } from './features/app/EnvelopeSavingsTransferHost';
import { useAppShellController } from './features/app/useAppShellController';
import { useTranslation } from './i18n';
import { runViewTransition } from './utils/viewTransition';

const AuthScreen = lazy(() =>
  import('./features/auth/AuthScreen').then((m) => ({ default: m.AuthScreen }))
);
const OnboardingWizard = lazy(() =>
  import('./features/auth/OnboardingWizard').then((m) => ({ default: m.OnboardingWizard }))
);

function AppContent() {
  const { t: tCommon } = useTranslation('common');
  const ctrl = useAppShellController();

  if (ctrl.isRestoringSession || ctrl.needsSessionRestore) {
    return <AuthSplashFallback />;
  }

  if (!ctrl.isAuthenticated || !ctrl.user || (!ctrl.token && !ctrl.isOfflineCachedSession)) {
    return (
      <Suspense fallback={<AuthSplashFallback />}>
        <AuthScreen />
      </Suspense>
    );
  }

  if (!ctrl.user.hasCompletedOnboarding) {
    return (
      <Suspense fallback={<AuthSplashFallback />}>
        <OnboardingWizard />
      </Suspense>
    );
  }

  const { queries, modals, actions, mutations, activity } = ctrl;
  const canTransferSavings = queries.goals.length > 0 && !queries.activePeriod?.closedAt;
  const fabRadialActions: QuickAddRadialAction[] | undefined = queries.activePeriod?.closedAt
    ? undefined
    : [
        {
          id: 'voice',
          label: tCommon('quickAdd.voice'),
          icon: <Mic className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-eparnio-violet text-white',
          onClick: () => {
            modals.setQuickAddCaptureMode('voice');
            modals.setIsQuickAddExpenseOpen(true);
          }
        },
        {
          id: 'scan',
          label: tCommon('quickAdd.scan'),
          icon: <Camera className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-sky-500 text-white',
          onClick: () => {
            modals.setQuickAddCaptureMode('scan');
            modals.setIsQuickAddExpenseOpen(true);
          }
        },
        {
          id: 'transfer',
          label: tCommon('quickAdd.transfer'),
          icon: <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />,
          accentClass: 'bg-emerald-500 text-white',
          onClick: () => {
            if (canTransferSavings) {
              ctrl.openTransferSheet({
                direction: 'envelope_to_savings',
                envelopeId: queries.variableEnvelopes[0]?.id ?? null
              });
              return;
            }
            ctrl.setActiveTab('epargne');
          }
        }
      ];

  return (
    <BudgetActionsProvider value={ctrl.budgetActionsContextValue}>
      {queries.selectedEnvelope ? (
        <EnvelopeDetailContainer
          selectedEnvelope={queries.selectedEnvelope}
          variableEnvelopes={queries.variableEnvelopes}
          envelopeTransactions={queries.envelopeTransactions}
          activeBudget={queries.activeBudget}
          activePeriod={queries.activePeriod}
          currentUserId={ctrl.user.id}
          isLoadingTransactions={queries.envelopeTransactionsQuery.isLoading}
          isMutating={actions.isMutating}
          onBack={() => {
            modals.setSelectedEnvelopeId(null);
            modals.setExpenseEditorState({ isOpen: false, transaction: null });
          }}
          onAddExpense={() => modals.setExpenseEditorState({ isOpen: true, transaction: null })}
          onEditExpense={(tx) => modals.setExpenseEditorState({ isOpen: true, transaction: tx })}
          onDuplicateExpense={
            queries.activePeriod && !queries.activePeriod.closedAt
              ? async (tx) => {
                  const period = queries.activePeriod;
                  if (!period) return;
                  const now = new Date();
                  const startMs = new Date(period.startDate).getTime();
                  const endMs = new Date(period.endDate).getTime();
                  const clampedMs = Math.min(Math.max(now.getTime(), startMs), endMs);
                  await mutations.createTransactionMutation.mutateAsync({
                    periodId: period.id,
                    payload: {
                      envelopeId: tx.envelopeId,
                      amount: tx.amount,
                      label: tx.label,
                      date: new Date(clampedMs).toISOString(),
                      type: tx.type === 'income' ? 'income' : 'expense',
                      paidByUserId: ctrl.user?.id,
                      notes: tx.notes,
                      tags: tx.tags,
                      reimbursementStatus: 'none'
                    }
                  });
                }
              : undefined
          }
          onDeleteExpense={actions.handleDeleteExpense}
          onEditEnvelope={(envelope) =>
            modals.setEditorState({ isOpen: true, pillar: 'variable_envelope', item: envelope })
          }
          onUpdateEnvelope={(params) => mutations.updateEnvelopeMutation.mutateAsync(params)}
          onDeleteEnvelopeById={actions.handleDeleteById}
          onEnvelopeDeleted={() => modals.setSelectedEnvelopeId(null)}
          onTransferToSavings={
            canTransferSavings
              ? (envelope) =>
                  ctrl.openTransferSheet({
                    direction: 'envelope_to_savings',
                    envelopeId: envelope.id
                  })
              : undefined
          }
          onCoverFromSavings={
            canTransferSavings
              ? (envelope, deficit) =>
                  ctrl.openTransferSheet({
                    direction: 'savings_to_envelope',
                    envelopeId: envelope.id,
                    amount: deficit
                  })
              : undefined
          }
          showToastMessage={ctrl.showToastMessage}
          activeTab={ctrl.activeTab}
          onTabChange={(nextTab) => {
            modals.setSelectedEnvelopeId(null);
            modals.setExpenseEditorState({ isOpen: false, transaction: null });
            runViewTransition(() => ctrl.setActiveTab(nextTab));
          }}
          navBadges={ctrl.navBadges}
          fabRadialActions={fabRadialActions}
        />
      ) : (
        <MobileShell
          firstName={ctrl.user.displayName}
          avatarEmoji={ctrl.user.avatarEmoji}
          activeBudgetName={queries.activeBudget?.name ?? tCommon('defaultPersonalBudget')}
          periodLabel={ctrl.periodLabel}
          periodYear={ctrl.referenceDate.getFullYear()}
          periodMonth={ctrl.referenceDate.getMonth() + 1}
          isPeriodClosed={Boolean(queries.activePeriod?.closedAt)}
          isPeriodLoading={queries.periodQuery.isFetching}
          activeTab={ctrl.activeTab}
          sectionTitle={ctrl.currentConfig.title}
          sectionDescription={ctrl.currentConfig.description}
          onTabChange={(nextTab) => runViewTransition(() => ctrl.setActiveTab(nextTab))}
          onPreviousPeriod={ctrl.handlePreviousPeriod}
          onNextPeriod={ctrl.handleNextPeriod}
          onSelectPeriod={ctrl.handleSelectPeriod}
          onQuickAdd={queries.activePeriod?.closedAt ? undefined : ctrl.handleQuickAdd}
          quickAddLabel={
            queries.activePeriod?.closedAt
              ? undefined
              : ctrl.activeTab === 'budget'
                ? tCommon('quickAdd.addExpense')
                : ctrl.activeTab === 'epargne' && ctrl.savingsSubView === 'patrimoine'
                  ? tCommon('quickAdd.addAccount')
                  : ctrl.currentConfig.addTitle || undefined
          }
          fabRadialActions={fabRadialActions}
          onProfileClick={() => modals.setIsProfileOpen(true)}
          onSearchClick={() => modals.setIsSearchOpen(true)}
          isPrivacyMode={ctrl.isPrivacyMode}
          onTogglePrivacyMode={ctrl.togglePrivacyMode}
          onActivityClick={activity.isSharedBudgetActive ? activity.handleOpenActivity : undefined}
          hasUnreadActivity={activity.hasUnreadActivity}
          onBudgetSwitcherClick={() => modals.setIsSwitcherOpen(true)}
          navBadges={ctrl.navBadges}
          onRefresh={ctrl.handlePullRefresh}
        >
          <AppStatusBanner
            isOnline={ctrl.isOnline}
            pendingCount={ctrl.pendingCount}
            conflictCount={ctrl.conflictCount}
            activeBudget={queries.activeBudget}
            activePeriod={queries.activePeriod}
            isPeriodLoading={queries.periodQuery.isLoading}
            activeTab={ctrl.activeTab}
            isMiniBarDismissed={ctrl.isMiniBarDismissed}
            onDismissMiniBar={() => ctrl.setIsMiniBarDismissed(true)}
            gettingStartedChecklist={ctrl.gettingStartedChecklist}
            onNavigateToTab={ctrl.setActiveTab}
          />
          <AppTabContent
            activeTab={ctrl.activeTab}
            setActiveTab={ctrl.setActiveTab}
            budgetSubView={ctrl.budgetSubView}
            setBudgetSubView={ctrl.setBudgetSubView}
            savingsSubView={ctrl.savingsSubView}
            setSavingsSubView={ctrl.setSavingsSubView}
            patrimoineAddTrigger={ctrl.patrimoineAddTrigger}
            periodLabel={ctrl.periodLabel}
            user={ctrl.user}
            queries={queries}
            zeroBasedActions={ctrl.zeroBasedActions}
          />
        </MobileShell>
      )}

      <AppModalsHost {...ctrl.modalsHostProps} />

      <EnvelopeSavingsTransferHost
        isOpen={ctrl.transferSheetState.isOpen}
        direction={ctrl.transferSheetState.direction}
        envelopeId={ctrl.transferSheetState.envelopeId}
        amount={ctrl.transferSheetState.amount}
        activePeriod={queries.activePeriod}
        envelopes={queries.variableEnvelopes}
        goals={queries.goals}
        onClose={ctrl.closeTransferSheet}
        showToastMessage={ctrl.showToastMessage}
      />
    </BudgetActionsProvider>
  );
}

export function App() {
  return (
    <AppModalsProvider>
      <AppContent />
    </AppModalsProvider>
  );
}

```

---

## `frontend/src/contexts/AppModalsContext.tsx`

```tsx
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useAppModals } from '../hooks/useAppModals';
import type { EnvelopeSavingsTransferDirection } from '../services/envelopeSavingsTransfer.service';
import type { EnvelopeItem } from '../types/budget.types';

export interface TransferSheetState {
  isOpen: boolean;
  direction: EnvelopeSavingsTransferDirection;
  envelopeId: string | null;
  amount: number | null;
}

export interface AppModalsContextValue {
  modals: ReturnType<typeof useAppModals>;
  coverTargetEnvelope: EnvelopeItem | null;
  setCoverTargetEnvelope: (envelope: EnvelopeItem | null) => void;
  transferSheetState: TransferSheetState;
  openTransferSheet: (params: {
    direction: EnvelopeSavingsTransferDirection;
    envelopeId: string | null;
    amount?: number | null;
  }) => void;
  closeTransferSheet: () => void;
}

const AppModalsContext = createContext<AppModalsContextValue | null>(null);

/**
 * Contexte léger centralisant l'état des modales/tiroirs globaux (évite le prop-drilling depuis App.tsx).
 */
export function AppModalsProvider({ children }: { children: ReactNode }) {
  const modals = useAppModals();
  const [coverTargetEnvelope, setCoverTargetEnvelope] = useState<EnvelopeItem | null>(null);
  const [transferSheetState, setTransferSheetState] = useState<TransferSheetState>({
    isOpen: false,
    direction: 'envelope_to_savings',
    envelopeId: null,
    amount: null
  });

  const openTransferSheet: AppModalsContextValue['openTransferSheet'] = ({
    direction,
    envelopeId,
    amount = null
  }) => {
    setTransferSheetState({ isOpen: true, direction, envelopeId, amount });
  };

  const closeTransferSheet = () => {
    setTransferSheetState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <AppModalsContext.Provider
      value={{
        modals,
        coverTargetEnvelope,
        setCoverTargetEnvelope,
        transferSheetState,
        openTransferSheet,
        closeTransferSheet
      }}
    >
      {children}
    </AppModalsContext.Provider>
  );
}

export function useAppModalsContext(): AppModalsContextValue {
  const ctx = useContext(AppModalsContext);
  if (!ctx) {
    throw new Error('useAppModalsContext must be used within AppModalsProvider');
  }
  return ctx;
}

```

---

## `frontend/src/contexts/BudgetActionsContext.tsx`

```tsx
import { createContext, useContext, type ReactNode } from 'react';
import type { useAppExportHandlers } from '../hooks/useAppExportHandlers';
import type { useAppModals } from '../hooks/useAppModals';
import type { useBudgetActions } from '../hooks/useBudgetActions';
import type { useBudgetMutations } from '../hooks/useBudgetMutations';
import type { EnvelopeItem } from '../types/budget.types';

export interface BudgetActionsContextValue {
  actions: ReturnType<typeof useBudgetActions>;
  mutations: ReturnType<typeof useBudgetMutations>;
  modals: ReturnType<typeof useAppModals>;
  exportHandlers: ReturnType<typeof useAppExportHandlers>;
  showToastMessage: (message: string) => void;
  onCoverOverspend: (envelope: EnvelopeItem) => void;
}

const BudgetActionsContext = createContext<BudgetActionsContextValue | null>(null);

export interface BudgetActionsProviderProps {
  value: BudgetActionsContextValue;
  children: ReactNode;
}

/**
 * Fournit les actions, mutations et contrôleurs de modales globaux sans prop-drilling depuis `App.tsx`.
 */
export function BudgetActionsProvider({ value, children }: BudgetActionsProviderProps) {
  return <BudgetActionsContext.Provider value={value}>{children}</BudgetActionsContext.Provider>;
}

export function useOptionalBudgetActionsContext(): BudgetActionsContextValue | null {
  return useContext(BudgetActionsContext);
}

export function useBudgetActionsContext(): BudgetActionsContextValue {
  const ctx = useContext(BudgetActionsContext);
  if (!ctx) {
    throw new Error('useBudgetActionsContext must be used inside BudgetActionsProvider');
  }
  return ctx;
}

```

---

## `frontend/src/i18n/enResources.ts`

```ts
import { analyticsDomainEn } from '../locales/domains/analyticsDomain';
import { authDomainEn } from '../locales/domains/authDomain';
import { budgetToolsDomainEn } from '../locales/domains/budgetToolsDomain';
import { savingsSharedDomainEn } from '../locales/domains/savingsSharedDomain';
import { transactionsDomainEn } from '../locales/domains/transactionsDomain';
import { en } from '../locales/en';
import type { TranslationSchema } from '../locales/fr';

export const enResources: Record<string, unknown> = {
  ...(en as unknown as TranslationSchema),
  authDomain: authDomainEn,
  transactionsDomain: transactionsDomainEn,
  savingsSharedDomain: savingsSharedDomainEn,
  analyticsDomain: analyticsDomainEn,
  budgetToolsDomain: budgetToolsDomainEn
};

```

---

## `frontend/src/i18n/index.ts`

```ts
import { useSyncExternalStore } from 'react';
import { analyticsDomainFr } from '../locales/domains/analyticsDomain';
import { authDomainFr } from '../locales/domains/authDomain';
import { budgetToolsDomainFr } from '../locales/domains/budgetToolsDomain';
import { savingsSharedDomainFr } from '../locales/domains/savingsSharedDomain';
import { transactionsDomainFr } from '../locales/domains/transactionsDomain';
import { fr, type TranslationSchema } from '../locales/fr';
import type { LanguageCode } from '../types/budget.types';

export const LANGUAGE_STORAGE_KEY = 'eparnio_language';

const frResources: Record<string, unknown> = {
  ...fr,
  authDomain: authDomainFr,
  transactionsDomain: transactionsDomainFr,
  savingsSharedDomain: savingsSharedDomainFr,
  analyticsDomain: analyticsDomainFr,
  budgetToolsDomain: budgetToolsDomainFr
};

export const resources: Record<LanguageCode, Record<string, unknown>> = {
  fr: frResources,
  en: {}
};

export type TranslationNamespace =
  | keyof TranslationSchema
  | 'authDomain'
  | 'transactionsDomain'
  | 'savingsSharedDomain'
  | 'analyticsDomain'
  | 'budgetToolsDomain';

type Listener = () => void;
const listeners = new Set<Listener>();

let enLoaded = false;
let enLoadPromise: Promise<void> | null = null;
let snapshotVersion = 0;

function notifyListeners(): void {
  snapshotVersion += 1;
  listeners.forEach((listener) => listener());
}

export function isLanguageLoaded(lang: LanguageCode): boolean {
  if (lang === 'fr') return true;
  return enLoaded;
}

export async function loadLanguageResources(lang: LanguageCode): Promise<void> {
  if (lang === 'fr' || enLoaded) return;
  if (!enLoadPromise) {
    enLoadPromise = import('./enResources')
      .then((mod) => {
        resources.en = mod.enResources;
        enLoaded = true;
        notifyListeners();
      })
      .finally(() => {
        enLoadPromise = null;
      });
  }
  return enLoadPromise;
}

function detectInitialLanguage(): LanguageCode {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === 'fr' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignorer les erreurs de stockage privé.
    }
  }
  return 'fr';
}

let currentLanguage: LanguageCode = detectInitialLanguage();

function applyDocumentLang(lang: LanguageCode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

applyDocumentLang(currentLanguage);
if (currentLanguage === 'en') {
  void loadLanguageResources('en');
}

export function getLanguage(): LanguageCode {
  return currentLanguage;
}

function getSnapshot(): string {
  return `${currentLanguage}:${snapshotVersion}`;
}

export function getIntlLocale(lang: LanguageCode = currentLanguage): string {
  return lang === 'en' ? 'en-US' : 'fr-FR';
}

export function changeLanguage(lang: LanguageCode): void {
  if (lang !== 'fr' && lang !== 'en') return;
  if (lang === 'en' && !enLoaded) {
    void loadLanguageResources('en');
  }
  if (currentLanguage === lang) {
    applyDocumentLang(lang);
    return;
  }
  currentLanguage = lang;
  applyDocumentLang(lang);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignorer les erreurs de stockage privé.
    }
  }
  notifyListeners();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function lookupPath(obj: unknown, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function translate(
  key: string,
  params?: Record<string, string | number>,
  lang: LanguageCode = currentLanguage
): string {
  const dict = resources[lang] ?? resources.fr;
  let template = lookupPath(dict, key) ?? lookupPath(resources.fr, key) ?? key;

  if (params) {
    for (const [paramKey, paramValue] of Object.entries(params)) {
      template = template.replace(new RegExp(`\\{\\{${paramKey}\\}\\}`, 'g'), String(paramValue));
    }
  }

  return template;
}

export function useTranslation(namespace?: TranslationNamespace) {
  useSyncExternalStore(subscribe, getSnapshot, () => 'fr:0');
  const language = currentLanguage;

  const t = (key: string, params?: Record<string, string | number>): string => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return translate(fullKey, params, language);
  };

  return {
    t,
    language,
    changeLanguage
  };
}

```

---

## `frontend/src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
  --eparnio-bg: #f6f7fb;
  --eparnio-text: #0f172a;
  --eparnio-sheet-bg: #ffffff;
  --eparnio-sheet-backdrop: rgba(15, 23, 42, 0.5);
}

:root.dark {
  color-scheme: dark;
  --eparnio-bg: #020617;
  --eparnio-text: #f8fafc;
  --eparnio-sheet-bg: #0f172a;
  --eparnio-sheet-backdrop: rgba(2, 6, 23, 0.72);
}

@layer base {
  html,
  body {
    font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    background-color: var(--eparnio-bg);
    color: var(--eparnio-text);
    -webkit-tap-highlight-color: transparent;
  }

  h1,
  h2 {
    font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
  }
}

.pt-safe {
  padding-top: env(safe-area-inset-top);
}

.pb-safe {
  padding-bottom: env(safe-area-inset-bottom);
}

/* Tokens de hiérarchie typographique & surfaces unifiées (Étape 139) */
.eparnio-section-title {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

dialog.eparnio-sheet {
  margin: auto auto 0 auto !important;
  padding: 0;
  border: none;
  width: 100%;
  max-width: 28rem;
  max-height: 90dvh;
  overflow: hidden;
  overscroll-behavior: contain;
  touch-action: pan-y;
  border-radius: 1.5rem 1.5rem 0 0;
  background-color: var(--eparnio-sheet-bg);
  color: var(--eparnio-text);
  box-shadow: 0 -10px 35px -5px rgba(15, 23, 42, 0.18);
  opacity: 0;
  transform: translateY(100%);
  will-change: transform, opacity;
  transition:
    opacity 240ms cubic-bezier(0.32, 0.72, 0, 1),
    transform 300ms cubic-bezier(0.32, 0.72, 0, 1),
    overlay 300ms allow-discrete,
    display 300ms allow-discrete;
}

dialog.eparnio-sheet.eparnio-sheet-full {
  height: 94dvh;
  max-height: 94dvh;
}

dialog.eparnio-sheet[open] {
  opacity: 1;
  transform: translateY(0);
}

dialog.eparnio-sheet[open].eparnio-sheet-closing {
  opacity: 0;
  transform: translateY(100%);
  pointer-events: none;
}

dialog.eparnio-sheet[open].eparnio-sheet-closing::backdrop {
  background-color: transparent;
  backdrop-filter: blur(0px);
}

dialog.eparnio-sheet.eparnio-sheet-dragging {
  transition: none;
}

@starting-style {
  dialog.eparnio-sheet[open] {
    opacity: 0;
    transform: translateY(100%);
  }
}

html:has(dialog[open]),
html:has([role="dialog"][aria-modal="true"]),
html:has(.fixed.inset-0.z-50),
html:has(.fixed.inset-0.z-\[60\]),
body:has(dialog[open]),
body:has([role="dialog"][aria-modal="true"]),
body:has(.fixed.inset-0.z-50),
body:has(.fixed.inset-0.z-\[60\]) {
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: none;
}

[role="dialog"][aria-modal="true"] {
  overscroll-behavior: contain;
}

[role="dialog"][aria-modal="true"] > div {
  overscroll-behavior: contain;
  touch-action: pan-y;
}

dialog.eparnio-sheet::backdrop {
  background-color: transparent;
  backdrop-filter: blur(0px);
  transition:
    background-color 260ms ease,
    backdrop-filter 260ms ease,
    overlay 300ms allow-discrete,
    display 300ms allow-discrete;
}

dialog.eparnio-sheet[open]::backdrop {
  background-color: var(--eparnio-sheet-backdrop);
  backdrop-filter: blur(2px);
}

@starting-style {
  dialog.eparnio-sheet[open]::backdrop {
    background-color: transparent;
    backdrop-filter: blur(0px);
  }
}

:root.dark input[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(1);
  cursor: pointer;
}

/* Mode Discret / Confidentialité (Étape 81) : floutage instantané des montants sans décalage (CLS = 0) */
:root.privacy-mode .tabular-nums,
:root.privacy-mode [data-sensitive-amount='true'] {
  filter: blur(6px);
  user-select: none;
  transition: filter 150ms ease;
}

:root.privacy-mode input,
:root.privacy-mode textarea,
:root.privacy-mode [data-privacy-exempt='true'],
:root.privacy-mode [data-privacy-exempt='true'] .tabular-nums {
  filter: none;
  user-select: auto;
}

/* Micro-transition fluide entre onglets et sous-vues (Étape 86) */
@keyframes eparnio-fade-in {
  from {
    opacity: 0;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-eparnio-fade-in {
  animation: eparnio-fade-in 150ms ease-out;
}

/* Micro-rebond tactile sur la pastille de pointage ✓ */
@keyframes eparnio-check-pop {
  0% {
    transform: scale(0.82);
  }
  55% {
    transform: scale(1.18);
  }
  100% {
    transform: scale(1);
  }
}

.animate-eparnio-check-pop {
  animation: eparnio-check-pop 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

@media (prefers-reduced-motion: reduce) {
  .animate-eparnio-check-pop {
    animation: none;
  }
}

/* Transitions spring légères pour tiroirs, vues détail et overlays (Étape 105) */
@keyframes eparnio-sheet-up {
  from {
    opacity: 0;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes eparnio-sheet-down {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(100%);
  }
}

@keyframes eparnio-page-push {
  from {
    opacity: 0;
    transform: translateX(18px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes eparnio-overlay-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-eparnio-sheet-up {
  animation: eparnio-sheet-up 300ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.animate-eparnio-sheet-down {
  animation: eparnio-sheet-down 280ms cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.animate-eparnio-page-push {
  animation: eparnio-page-push 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.animate-eparnio-overlay-in {
  animation: eparnio-overlay-in 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* Micro-animations « peek » one-shot pour la découvrabilité du swipe-to-action */
@keyframes eparnio-peek-left {
  0%,
  100% {
    transform: translateX(0);
  }
  40% {
    transform: translateX(-28px);
  }
  65% {
    transform: translateX(-22px);
  }
}

@keyframes eparnio-peek-right {
  0%,
  100% {
    transform: translateX(0);
  }
  40% {
    transform: translateX(28px);
  }
  65% {
    transform: translateX(22px);
  }
}

.animate-eparnio-peek-left {
  animation: eparnio-peek-left 900ms cubic-bezier(0.22, 1, 0.36, 1);
}

.animate-eparnio-peek-right {
  animation: eparnio-peek-right 900ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .animate-eparnio-peek-left,
  .animate-eparnio-peek-right {
    animation: none;
  }
}

/* Célébration subtile Base Zéro (0 €) & objectif d'épargne atteint (Étape 133) */
@keyframes eparnio-celebrate {
  0% {
    transform: scale(0.97);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.35);
  }
  50% {
    transform: scale(1.015);
    box-shadow: 0 0 0 8px rgba(16, 185, 129, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
  }
}

.animate-eparnio-celebrate {
  animation: eparnio-celebrate 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* Écran de chargement enrichi (Étape 166) */
@keyframes eparnio-splash-indeterminate {
  0% {
    transform: translateX(-100%);
  }
  50% {
    transform: translateX(65%);
  }
  100% {
    transform: translateX(220%);
  }
}

@keyframes eparnio-splash-badge-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

.animate-eparnio-splash-bar {
  animation: eparnio-splash-indeterminate 1.6s ease-in-out infinite;
}

.animate-eparnio-splash-badge {
  transform-box: fill-box;
  transform-origin: center;
  animation: eparnio-splash-badge-pulse 2.2s ease-in-out infinite;
}

/* Micro-célébration Zéro Parfait (Étape 177) */
@keyframes eparnio-shimmer {
  0% {
    transform: translateX(-120%) skewX(-18deg);
  }
  100% {
    transform: translateX(220%) skewX(-18deg);
  }
}

@keyframes eparnio-confetti-pop {
  0% {
    opacity: 0;
    transform: translate(0, 0) scale(0.4);
  }
  25% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(var(--confetti-x, 0px), var(--confetti-y, -18px)) scale(1);
  }
}

.animate-eparnio-shimmer {
  animation: eparnio-shimmer 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.animate-eparnio-confetti {
  animation: eparnio-confetti-pop 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto !important;
  }

  .animate-eparnio-fade-in,
  .animate-eparnio-sheet-up,
  .animate-eparnio-sheet-down,
  .animate-eparnio-page-push,
  .animate-eparnio-overlay-in,
  .animate-eparnio-celebrate,
  .animate-eparnio-splash-bar,
  .animate-eparnio-splash-badge,
  .animate-eparnio-shimmer,
  .animate-eparnio-confetti {
    animation: none;
  }

  dialog.eparnio-sheet,
  dialog.eparnio-sheet::backdrop {
    transition: none;
  }
}

```

---

## `frontend/src/lib/queryCachePersister.ts`

```ts
import type { QueryClient, QueryKey } from '@tanstack/react-query';

const DB_NAME = 'eparnio-query-cache';
const STORE_NAME = 'cache';
const CACHE_RECORD_KEY = 'react-query-v1';
const CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours
const PERSIST_DEBOUNCE_MS = 500;

interface PersistedQueryEntry {
  queryKey: QueryKey;
  data: unknown;
  updatedAt: number;
}

interface PersistedCachePayload {
  savedAt: number;
  entries: PersistedQueryEntry[];
}

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openCacheDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB open failed'));
  });
}

async function readCachePayload(): Promise<PersistedCachePayload | null> {
  if (!isIndexedDbAvailable()) return null;
  try {
    const db = await openCacheDb();
    return await new Promise<PersistedCachePayload | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(CACHE_RECORD_KEY);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as PersistedCachePayload | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

async function writeCachePayload(payload: PersistedCachePayload): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openCacheDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload, CACHE_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignorer les erreurs de quota ou de navigation privée.
  }
}

/**
 * Supprime le cache React Query persisté dans IndexedDB (à appeler lors de la déconnexion).
 */
export async function clearPersistedQueryCache(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = await openCacheDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(CACHE_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignorer silencieusement.
  }
}

/**
 * Hydrate le `QueryClient` au démarrage depuis IndexedDB pour permettre la lecture hors-ligne.
 */
export async function hydrateQueryCache(queryClient: QueryClient): Promise<void> {
  const payload = await readCachePayload();
  if (!payload || !Array.isArray(payload.entries)) return;

  const now = Date.now();
  if (now - payload.savedAt > CACHE_MAX_AGE_MS) {
    await clearPersistedQueryCache();
    return;
  }

  for (const entry of payload.entries) {
    if (!entry || !Array.isArray(entry.queryKey) || entry.data === undefined) continue;
    if (now - entry.updatedAt > CACHE_MAX_AGE_MS) continue;
    // Ne pas écraser des données plus fraîches déjà chargées en mémoire
    const existing = queryClient.getQueryState(entry.queryKey);
    if (existing && existing.dataUpdatedAt >= entry.updatedAt) continue;
    queryClient.setQueryData(entry.queryKey, entry.data, { updatedAt: entry.updatedAt });
  }
}

/**
 * Persiste automatiquement les requêtes React Query réussies dans IndexedDB (avec debounce).
 */
export function attachQueryCachePersister(queryClient: QueryClient): () => void {
  if (!isIndexedDbAvailable()) {
    return () => {};
  }

  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const schedulePersist = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      timeoutId = null;
      const entries: PersistedQueryEntry[] = [];
      for (const query of queryClient.getQueryCache().getAll()) {
        if (query.state.status !== 'success' || query.state.data === undefined) continue;
        entries.push({
          queryKey: query.queryKey,
          data: query.state.data,
          updatedAt: query.state.dataUpdatedAt || Date.now()
        });
      }
      void writeCachePayload({
        savedAt: Date.now(),
        entries
      });
    }, PERSIST_DEBOUNCE_MS);
  };

  const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
    if (event.type === 'updated' || event.type === 'added' || event.type === 'removed') {
      schedulePersist();
    }
  });

  return () => {
    if (timeoutId !== null) clearTimeout(timeoutId);
    unsubscribe();
  };
}

```

---

## `frontend/src/locales/domains/analyticsDomain.ts`

```ts
export const analyticsDomainFr = {
  // MonthlyInsights
  subTabEssentiel: 'Essentiel',
  subTabPilotage: 'Pilotage',
  subTabTendances: 'Tendances',
  subTabFoyer: 'Foyer',
  budgetSectionsAria: 'Sections du budget',
  calculatorBtn: 'Calculateur 50/50 & Prorata',
  monthClosedTitle: 'Mois clôturé',
  reopenMonthBtn: 'Rouvrir le mois',
  monthClosedAt: 'Clôture enregistrée le {{date}}.',
  monthClosedFallback: 'Ce cycle a été clôturé et reconduit vers le mois suivant.',
  monthClosingTitle: 'Clôture de fin de mois',
  monthClosingDesc: 'Faites le bilan, répartissez vos surplus et préparez le mois suivant.',
  closeMonthBtn: 'Clôturer le mois',
  manualBankTracking: 'Suivi bancaire manuel',
  importCsvBtn: 'Importer un relevé CSV',
  reconcileBalanceBtn: 'Réconcilier mon solde bancaire',
  multiMonthTitle: 'Évolution multi-mois',
  multiMonthEmpty:
    'Vos tendances apparaîtront dès que plusieurs mois budgétaires seront enregistrés.',

  // SerenityScoreCard & SerenityDetailSheet
  serenityOpenDetailAria: "Ouvrir le détail de l'indice de sérénité budgétaire",
  serenityTitle: 'Indice de sérénité',
  serenityDeltaVsLastMonth: '{{sign}}{{delta}} pts vs mois dernier',
  serenityFixed: 'Fixes',
  serenityVariable: 'Variables',
  serenitySavings: 'Épargne',
  serenityPillarsTitle: 'Détail des 5 piliers',
  serenityActualVsTarget: 'Réel vs Ma cible ({{fixed}}/{{variable}}/{{savings}})',
  serenityCustomize: 'Personnaliser',
  serenityTargetPct: '(cible {{pct}} %)',
  serenityToleranceNote:
    "Repère indicatif avec tolérance douce (±5 pts) — l'essentiel reste un budget équilibré à 0 €.",
  serenityHistoryTitle: 'Évolution sur {{count}} mois',
  serenityNextStepsTitle: 'Prochaines étapes',

  // AllocationTargetSheet
  allocPresetClassic: 'Classique',
  allocPresetTight: 'Loyer élevé',
  allocPresetSaver: 'Épargne forte',
  allocSaveError: 'Impossible d’enregistrer votre répartition cible pour le moment.',
  allocFixedLabel: 'Dépenses fixes',
  allocVariableLabel: 'Enveloppes variables',
  allocSavingsLabel: 'Épargne',
  allocSheetTitle: 'Ma répartition cible',
  allocSheetDesc:
    'Choisissez un repère adapté à votre situation ou ajustez librement vos pourcentages.',
  allocCustomLabel: 'Personnalisé',
  allocAutoBalanced: 'Répartition équilibrée automatiquement',
  allocTotalPct: 'Total : {{pct}} %',
  allocUnlockAria: 'Déverrouiller {{label}}',
  allocLockAria: 'Verrouiller {{label}}',
  allocDecreaseAria: 'Diminuer {{label}} de 5 %',
  allocRangeAria: 'Pourcentage cible pour {{label}}',
  allocIncreaseAria: 'Augmenter {{label}} de 5 %',
  allocSaving: 'Enregistrement…',
  allocSaveBtn: 'Enregistrer ma cible',

  // AnomalousExpensesCard
  anomaliesTitle: 'Dépenses atypiques du mois',
  anomaliesNormalBtn: "C'est normal",

  // EnvelopeComparisonCard
  envCompTitle: 'Comparaison par enveloppe',
  envCompModeAria: 'Mode de comparaison des enveloppes',
  envCompAvg3m: 'Moy. 3 mois',
  envCompPrevMonth: 'Mois préc.',
  envCompVs: '{{current}} vs {{ref}}',

  // EnvelopeRecalibrationCard
  recalibTitle: 'Recalibrage intelligent',
  recalibSubtitle: 'Basé sur vos dépenses réelles des derniers mois',
  recalibAvgPrefix: '(moy. ',
  recalibAvgSuffix: '/mois)',
  recalibApplied: 'Appliqué',
  recalibApply: 'Appliquer',

  // EnvelopesAtRiskCard
  envAtRiskTitle: 'Enveloppes en tension',

  // MonthVsEnvelopesCard
  monthVsEnvTitle: 'Avancement du mois vs Enveloppes',
  monthVsEnvHighPace: 'Rythme élevé',
  monthVsEnvControlled: 'Maîtrisé',
  monthVsEnvMonthElapsed: 'Mois écoulé',
  monthVsEnvConsumed: 'Enveloppes consommées',

  // PaceProjectionCard
  paceTitle: 'Projection de fin de mois',
  paceNoData: 'Pas encore assez de dépenses pour estimer ton rythme.',
  paceAlreadyNegPrefix: 'Ton reste à vivre est déjà dépassé de ',
  paceAlreadyNegSuffix: ' sur ce cycle.',
  paceWarningPrefix: "À l'allure actuelle (",
  pacePerDay: '{{amount}}/jour',
  paceWarningMid: '), tu passeras en négatif à partir du ',
  paceWarningIn: '(dans ',
  paceDaySingular: 'jour',
  paceDayPlural: 'jours',
  paceHealthyPrefix: 'À ce rythme (',
  paceHealthyMid: '), tu termineras le cycle avec ',
  paceHealthySuffix: " d'avance.",

  // SavingsHealthCard
  savingsHealthTitle: "Santé de l'épargne",
  savingsRateLabel: "Taux d'épargne",
  savingsRateExcellent: 'Excellent (≥ 20%)',
  savingsRateGood: 'Bon (10–20%)',
  savingsRateWeak: 'À renforcer (< 10%)',
  emergencyFundLabel: "Matelas d'urgence",
  emergencyMonthsValue: '{{months}} mois',
  emergencyFixedWithLiquid: 'de charges fixes (incl. liquidités)',
  emergencyFixedOnly: 'de charges fixes',
  emergencyAddPrompt: 'Ajoutez une épargne ou liquidité',
  ageOfMoneyLabel: "Âge de l'argent",
  ageOfMoneyInfoAria: "En savoir plus sur l'âge de l'argent",
  ageOfMoneyInfoPrefix:
    "Mesure en moyenne depuis combien de jours l'argent que tu dépenses aujourd'hui est arrivé sur ton compte (méthode FIFO sur les 10 dernières sorties). Objectif : atteindre ",
  ageOfMoneyInfoTarget: '30 jours',
  ageOfMoneyInfoSuffix: ' pour vivre sur les revenus du mois dernier.',
  ageOfMoneyNoInflows: 'Pointez au moins un revenu perçu pour démarrer le calcul.',
  ageOfMoneyNeedMoreOne: "Encore {{count}} dépense pour calculer l'âge de ton argent.",
  ageOfMoneyNeedMoreMany: "Encore {{count}} dépenses pour calculer l'âge de ton argent.",
  ageOfMoneyTargetReached: 'Objectif atteint (≥ 30 j)',
  ageOfMoneyGrowing: 'En progression (15–29 j)',
  ageOfMoneyTight: 'Flux tendu (< 15 j)',
  ageOfMoneyDayShort: '{{days}} j',
  ageOfMoneyDeltaPos: '+{{days}} j',
  ageOfMoneyProgressAria: "Progression vers l'objectif des 30 jours",
  ageOfMoneyZeroDays: '0 j',
  ageOfMoneyTargetLabel: 'Objectif : 30 j',

  // MemberBreakdownCard
  memberBreakdownTitle: 'Bilan par membre',
  memberSharedBadge: 'Budget partagé',
  memberSettled: 'Équilibre réglé pour ce mois',
  memberOwes: ' doit ',
  memberTo: ' à ',
  memberMarkSettled: 'Marquer comme réglé',
  memberSelfBadge: 'Moi',
  memberIncomeShare: 'Part apports : ',
  memberExpensesShare: 'Part paiements : ',
  memberContributions: 'Apports versés',
  memberExpensesPaid: 'Dépenses réglées',

  // SharedActivityCard
  sharedActivityTitle: 'Activité récente du foyer',

  // TagAnalyticsCard & TagDetailModal
  tagAnalyticsTitle: 'Suivi par tags',
  tagSingular: 'tag',
  tagPlural: 'tags',
  tagDetailAria: 'Détails du tag #{{tag}}',
  tagDetailCloseAria: 'Fermer le détail du tag',
  tagOperationSingular: 'opération',
  tagOperationPlural: 'opérations',
  tagLoading: 'Chargement des statistiques...',
  tagByEnvelopeTitle: 'Répartition par enveloppe',
  tagByMonthTitle: 'Évolution mois par mois',
  tagAssociatedTxTitle: 'Opérations associées',

  // WeeklyDigestCard & WeeklyDigestSheet
  weeklyDigestTitle: 'Point du dimanche',
  weeklyRhythmSerene: 'Rythme serein',
  weeklyRhythmWatch: 'À surveiller',
  weeklyRhythmAdjust: 'Ajustement conseillé',
  weeklyFixedCountOne: '{{count}} charge fixe cette semaine',
  weeklyFixedCountMany: '{{count}} charges fixes cette semaine',
  weeklyNoFixedCharges: 'Aucune charge fixe cette semaine',
  weeklyCapTitle: 'Ton cap de la semaine',
  weeklyBudgetPerDay: 'Budget / jour',
  weeklyRemainingToLive: 'Reste à vivre ({{days}} j)',
  weeklyFixedNext7Title: 'Charges fixes (7 prochains jours)',
  weeklyFixedNext7Empty: 'Aucune charge fixe à venir dans les 7 prochains jours.',
  weeklyMarkPaidAria: 'Pointer {{name}} comme payée',
  weeklyEnvelopesWatchTitle: 'Enveloppes à surveiller',
  weeklyEnvelopesWatchEmpty:
    'Toutes tes enveloppes suivent un rythme équilibré par rapport au mois.',
  weeklyRemainingPrefix: 'Restant : ',
  weeklyConsumedPct: '({{pct}} % consommé)',
  weeklyCloseBtn: 'C’est noté, bonne semaine !',

  // HabitMilestonesCard
  milestonesTitle: 'Mes jalons de régularité',
  milestonesSubtitle: 'Progresse à ton rythme, sans remise à zéro',
  milestonesNext: 'Prochain palier : {{title}}',
  milestonesAllUnlocked: 'Bravo ! Tous les jalons de régularité sont atteints.',

  // BudgetKpiStrip & CollapsibleSection (Étape 103)
  kpiStripAria: 'Indicateurs clés du mois',
  kpiRemainingToLive: 'Reste à vivre',
  kpiDailyBudget: 'Budget / jour',
  kpiOneDayLeft: '1 jour restant',
  kpiDaysLeft: '{{days}} j restants',
  kpiZeroBased: 'Base Zéro',
  kpiBalancedOk: '0 € ✓',
  kpiSerenity: 'Sérénité',
  kpiCheckingBalance: 'Solde estimé',
  sectionEssentialTitle: "L'essentiel du mois",
  sectionEssentialSummary: 'Restant : {{amount}}',
  sectionHealthTitle: 'Santé & Enveloppes',
  sectionHealthSummary: 'Répartition, enveloppes et sérénité',
  sectionHealthAlertSingle: '1 alerte',
  sectionHealthAlertPlural: '{{count}} alertes',
  sectionTrendsTitle: 'Tendances & Habitudes',
  sectionTrendsSummary: 'Projections, historique et tags',
  sectionToolsTitle: 'Outils & Actions',
  sectionToolsSummary: 'Simulateur, Bilan annuel, Exports',
  whatIfQuickBtn: 'Simuler un achat',
  wrappedQuickBtn: 'Bilan annuel'
} as const;

export const analyticsDomainEn: Record<keyof typeof analyticsDomainFr, string> = {
  // MonthlyInsights
  subTabEssentiel: 'Essential',
  subTabPilotage: 'Control',
  subTabTendances: 'Trends',
  subTabFoyer: 'Household',
  budgetSectionsAria: 'Budget sections',
  calculatorBtn: '50/50 & Prorata Calculator',
  monthClosedTitle: 'Month closed',
  reopenMonthBtn: 'Reopen month',
  monthClosedAt: 'Closing recorded on {{date}}.',
  monthClosedFallback: 'This cycle has been closed and carried over to the next month.',
  monthClosingTitle: 'End-of-month closing',
  monthClosingDesc: 'Review your month, allocate surpluses, and prepare for next month.',
  closeMonthBtn: 'Close month',
  manualBankTracking: 'Manual bank tracking',
  importCsvBtn: 'Import a CSV statement',
  reconcileBalanceBtn: 'Reconcile my bank balance',
  multiMonthTitle: 'Multi-month trends',
  multiMonthEmpty: 'Your trends will appear as soon as multiple budget months are recorded.',

  // SerenityScoreCard & SerenityDetailSheet
  serenityOpenDetailAria: 'Open budget serenity index details',
  serenityTitle: 'Serenity index',
  serenityDeltaVsLastMonth: '{{sign}}{{delta}} pts vs last month',
  serenityFixed: 'Fixed',
  serenityVariable: 'Variable',
  serenitySavings: 'Savings',
  serenityPillarsTitle: '5 pillars breakdown',
  serenityActualVsTarget: 'Actual vs My target ({{fixed}}/{{variable}}/{{savings}})',
  serenityCustomize: 'Customize',
  serenityTargetPct: '(target {{pct}}%)',
  serenityToleranceNote:
    'Indicative benchmark with soft tolerance (±5 pts) — what matters most is a zero-based budget.',
  serenityHistoryTitle: 'Trend over {{count}} months',
  serenityNextStepsTitle: 'Next steps',

  // AllocationTargetSheet
  allocPresetClassic: 'Classic',
  allocPresetTight: 'High rent',
  allocPresetSaver: 'High savings',
  allocSaveError: 'Unable to save your target allocation right now.',
  allocFixedLabel: 'Fixed expenses',
  allocVariableLabel: 'Variable envelopes',
  allocSavingsLabel: 'Savings',
  allocSheetTitle: 'My target allocation',
  allocSheetDesc: 'Choose a benchmark that fits your situation or freely adjust your percentages.',
  allocCustomLabel: 'Custom',
  allocAutoBalanced: 'Automatically balanced allocation',
  allocTotalPct: 'Total: {{pct}}%',
  allocUnlockAria: 'Unlock {{label}}',
  allocLockAria: 'Lock {{label}}',
  allocDecreaseAria: 'Decrease {{label}} by 5%',
  allocRangeAria: 'Target percentage for {{label}}',
  allocIncreaseAria: 'Increase {{label}} by 5%',
  allocSaving: 'Saving…',
  allocSaveBtn: 'Save my target',

  // AnomalousExpensesCard
  anomaliesTitle: 'Unusual expenses this month',
  anomaliesNormalBtn: 'Looks normal',

  // EnvelopeComparisonCard
  envCompTitle: 'Comparison by envelope',
  envCompModeAria: 'Envelope comparison mode',
  envCompAvg3m: '3-mo avg',
  envCompPrevMonth: 'Prev. month',
  envCompVs: '{{current}} vs {{ref}}',

  // EnvelopeRecalibrationCard
  recalibTitle: 'Smart recalibration',
  recalibSubtitle: 'Based on your actual spending over recent months',
  recalibAvgPrefix: '(avg. ',
  recalibAvgSuffix: '/mo)',
  recalibApplied: 'Applied',
  recalibApply: 'Apply',

  // EnvelopesAtRiskCard
  envAtRiskTitle: 'Envelopes at risk',

  // MonthVsEnvelopesCard
  monthVsEnvTitle: 'Month progress vs Envelopes',
  monthVsEnvHighPace: 'High pace',
  monthVsEnvControlled: 'On track',
  monthVsEnvMonthElapsed: 'Month elapsed',
  monthVsEnvConsumed: 'Envelopes spent',

  // PaceProjectionCard
  paceTitle: 'End-of-month projection',
  paceNoData: 'Not enough expenses yet to estimate your pace.',
  paceAlreadyNegPrefix: 'Your remaining budget is already exceeded by ',
  paceAlreadyNegSuffix: ' this cycle.',
  paceWarningPrefix: 'At your current pace (',
  pacePerDay: '{{amount}}/day',
  paceWarningMid: '), you will go negative starting ',
  paceWarningIn: '(in ',
  paceDaySingular: 'day',
  paceDayPlural: 'days',
  paceHealthyPrefix: 'At this pace (',
  paceHealthyMid: '), you will end the cycle with ',
  paceHealthySuffix: ' to spare.',

  // SavingsHealthCard
  savingsHealthTitle: 'Savings health',
  savingsRateLabel: 'Savings rate',
  savingsRateExcellent: 'Excellent (≥ 20%)',
  savingsRateGood: 'Good (10–20%)',
  savingsRateWeak: 'To strengthen (< 10%)',
  emergencyFundLabel: 'Emergency fund',
  emergencyMonthsValue: '{{months}} mo',
  emergencyFixedWithLiquid: 'of fixed charges (incl. cash)',
  emergencyFixedOnly: 'of fixed charges',
  emergencyAddPrompt: 'Add savings or liquid cash',
  ageOfMoneyLabel: 'Age of money',
  ageOfMoneyInfoAria: 'Learn more about age of money',
  ageOfMoneyInfoPrefix:
    'Measures on average how many days ago the money you spend today arrived in your account (FIFO method over the last 10 outflows). Goal: reach ',
  ageOfMoneyInfoTarget: '30 days',
  ageOfMoneyInfoSuffix: ' to live on last month’s income.',
  ageOfMoneyNoInflows: 'Mark at least one income as received to start calculating.',
  ageOfMoneyNeedMoreOne: '{{count}} more expense needed to calculate your age of money.',
  ageOfMoneyNeedMoreMany: '{{count}} more expenses needed to calculate your age of money.',
  ageOfMoneyTargetReached: 'Goal reached (≥ 30d)',
  ageOfMoneyGrowing: 'Growing (15–29d)',
  ageOfMoneyTight: 'Tight flow (< 15d)',
  ageOfMoneyDayShort: '{{days}}d',
  ageOfMoneyDeltaPos: '+{{days}}d',
  ageOfMoneyProgressAria: 'Progress toward the 30-day goal',
  ageOfMoneyZeroDays: '0d',
  ageOfMoneyTargetLabel: 'Goal: 30d',

  // MemberBreakdownCard
  memberBreakdownTitle: 'Breakdown by member',
  memberSharedBadge: 'Shared budget',
  memberSettled: 'Balance settled for this month',
  memberOwes: ' owes ',
  memberTo: ' to ',
  memberMarkSettled: 'Mark as settled',
  memberSelfBadge: 'Me',
  memberIncomeShare: 'Income share: ',
  memberExpensesShare: 'Spending share: ',
  memberContributions: 'Contributions',
  memberExpensesPaid: 'Expenses paid',

  // SharedActivityCard
  sharedActivityTitle: 'Recent household activity',

  // TagAnalyticsCard & TagDetailModal
  tagAnalyticsTitle: 'Tag tracking',
  tagSingular: 'tag',
  tagPlural: 'tags',
  tagDetailAria: 'Details for tag #{{tag}}',
  tagDetailCloseAria: 'Close tag details',
  tagOperationSingular: 'transaction',
  tagOperationPlural: 'transactions',
  tagLoading: 'Loading statistics...',
  tagByEnvelopeTitle: 'Breakdown by envelope',
  tagByMonthTitle: 'Month-by-month trend',
  tagAssociatedTxTitle: 'Associated transactions',

  // WeeklyDigestCard & WeeklyDigestSheet
  weeklyDigestTitle: 'Sunday check-in',
  weeklyRhythmSerene: 'Steady pace',
  weeklyRhythmWatch: 'Keep an eye on',
  weeklyRhythmAdjust: 'Adjustment advised',
  weeklyFixedCountOne: '{{count}} fixed charge this week',
  weeklyFixedCountMany: '{{count}} fixed charges this week',
  weeklyNoFixedCharges: 'No fixed charges this week',
  weeklyCapTitle: 'Your weekly outlook',
  weeklyBudgetPerDay: 'Budget / day',
  weeklyRemainingToLive: 'Remaining to live ({{days}}d)',
  weeklyFixedNext7Title: 'Fixed charges (next 7 days)',
  weeklyFixedNext7Empty: 'No upcoming fixed charges in the next 7 days.',
  weeklyMarkPaidAria: 'Mark {{name}} as paid',
  weeklyEnvelopesWatchTitle: 'Envelopes to watch',
  weeklyEnvelopesWatchEmpty: 'All your envelopes are on a balanced pace for the month.',
  weeklyRemainingPrefix: 'Remaining: ',
  weeklyConsumedPct: '({{pct}}% spent)',
  weeklyCloseBtn: 'Got it, have a great week!',

  // HabitMilestonesCard
  milestonesTitle: 'My consistency milestones',
  milestonesSubtitle: 'Progress at your own pace, never reset',
  milestonesNext: 'Next milestone: {{title}}',
  milestonesAllUnlocked: 'Well done! All consistency milestones are unlocked.',

  // BudgetKpiStrip & CollapsibleSection (Étape 103)
  kpiStripAria: 'Key monthly indicators',
  kpiRemainingToLive: 'Left to live',
  kpiDailyBudget: 'Daily budget',
  kpiOneDayLeft: '1 day left',
  kpiDaysLeft: '{{days}} days left',
  kpiZeroBased: 'Zero-Based',
  kpiBalancedOk: '€0 ✓',
  kpiSerenity: 'Serenity',
  kpiCheckingBalance: 'Est. balance',
  sectionEssentialTitle: 'Monthly essentials',
  sectionEssentialSummary: 'Remaining: {{amount}}',
  sectionHealthTitle: 'Health & Envelopes',
  sectionHealthSummary: 'Breakdown, envelopes & serenity',
  sectionHealthAlertSingle: '1 alert',
  sectionHealthAlertPlural: '{{count}} alerts',
  sectionTrendsTitle: 'Trends & Habits',
  sectionTrendsSummary: 'Projections, history & tags',
  sectionToolsTitle: 'Tools & Actions',
  sectionToolsSummary: 'Simulator, Annual Wrapped, Exports',
  whatIfQuickBtn: 'Simulate a purchase',
  wrappedQuickBtn: 'Annual Wrapped'
};

```

---

## `frontend/src/locales/domains/authDomain.ts`

```ts
export const authDomainFr = {
  // AuthScreen
  authDisplayNameRequired: 'Veuillez saisir votre prénom ou pseudo.',
  authEmailRequired: 'L’adresse e-mail est requise.',
  authEmailInvalid: 'Veuillez saisir une adresse e-mail valide.',
  authRecoveryKeyRequired:
    'Veuillez saisir votre clé (EPAR-XXXX-XXXX), votre code e-mail à 6 chiffres ou votre mot de passe actuel.',
  authPasswordRequired: 'Le mot de passe est requis.',
  authPasswordUpdatedSuccess:
    'Mot de passe mis à jour avec succès. Vous pouvez vous connecter.',
  authSubmitErrorFallback: 'Impossible de valider votre demande.',
  authEmailCodeErrorFallback: 'Impossible d’envoyer le code par e-mail pour le moment.',
  authTagline: 'Reprenez le contrôle de chaque euro avec le Budget Base Zéro',
  authTablistAriaLabel: 'Choix d’authentification',
  authTabLogin: 'Connexion',
  authTabRegister: 'Créer un compte',
  authResetPasswordHeading: 'Mettre à jour le mot de passe',
  authBackButton: 'Retour',
  authYourAvatar: 'Votre avatar',
  authAvatarAriaLabel: 'Avatar',
  authAvatarEmojiAriaLabel: 'Avatar {{emoji}}',
  authDisplayNameLabel: 'Prénom ou pseudo',
  authDisplayNamePlaceholder: 'Ex. Camille',
  authEmailLabel: 'Adresse e-mail',
  authEmailPlaceholder: 'camille@exemple.fr',
  authInviteCodeLabel: 'Code d’accès d’inscription',
  authInviteCodePlaceholder: 'Code fourni par l’administrateur',
  authRecoveryKeyLabel: 'Clé de récupération ou mot de passe actuel',
  authRecoveryKeyPlaceholder: 'Ex. EPAR-XXXX-XXXX ou 123456',
  authRecoveryKeyHint:
    'Saisissez votre clé (EPAR-XXXX-XXXX), un code reçu par e-mail (6 chiffres) ou votre mot de passe actuel.',
  authSendingEmailCode: 'Envoi du code par e-mail...',
  authRequestEmailCode: 'Recevoir un code par e-mail (gratuit)',
  authNewPasswordLabel: 'Nouveau mot de passe',
  authPasswordLabel: 'Mot de passe',
  authHidePasswordAriaLabel: 'Masquer le mot de passe',
  authShowPasswordAriaLabel: 'Afficher le mot de passe',
  authPasswordConstraints:
    '8 caractères minimum, avec au moins 1 majuscule, 1 minuscule et 1 chiffre.',
  authRememberMe: 'Se souvenir de moi',
  authForgotPasswordLink: 'Mot de passe oublié / Mettre à jour',
  authSubmitting: 'Validation en cours...',
  authSubmitLogin: 'Se connecter',
  authSubmitRegister: 'Créer mon compte',
  authSubmitResetPassword: 'Mettre à jour mon mot de passe',
  authBiometricsEmailRequired: 'Saisissez votre e-mail pour la biométrie',
  authBiometricsErrorFallback: 'Connexion biométrique annulée ou échouée',
  authBiometricsLoginButton: 'Se connecter avec Face ID / Empreinte',
  authFooterTagline: '100 % gratuit, sans connexion bancaire obligatoire',

  // OnboardingWizard
  onboardingInvalidDayError: 'Veuillez choisir un jour compris entre 1 et 31.',
  onboardingSaveCycleError: 'Impossible d’enregistrer votre cycle budgétaire.',
  onboardingWelcomeTitle: 'Bienvenue {{name}} !',
  onboardingSubtitle: 'Configurons votre Budget Base Zéro en 3 étapes',
  onboardingProgressAriaLabel: "Progression de l'onboarding",
  onboardingStep1Label: 'Base Zéro',
  onboardingStep2Label: '4 Piliers',
  onboardingStep3Label: 'Jour de paie',
  onboardingStep4Label: '1er mois',
  onboardingRecoveryKeyConfirm: 'J’ai bien sauvegardé ma clé de récupération',
  onboardingRecoveryKeyReminder:
    'Copie ou télécharge ta clé (ou coche la case ci-dessus) avant de continuer.',
  onboardingStep1Title: 'Le principe du Budget Base Zéro',
  onboardingStep1DescBefore:
    'Donnez un rôle précis à chaque euro gagné avant même de le dépenser. L’objectif : atteindre ',
  onboardingStep1DescAfter: ' restant à répartir.',
  onboardingFormulaPrefix: 'Revenus − Dépenses fixes − Enveloppes variables − Épargne =',
  onboardingRecoveryKeyTitle: 'Clé de récupération personnelle',
  onboardingRecoveryKeyCopied: 'Clé copiée',
  onboardingRecoveryKeyCopy: 'Copier la clé',
  onboardingRecoveryKeyDownloaded: 'Fichier téléchargé',
  onboardingRecoveryKeyDownload: 'Télécharger (.txt)',
  onboardingRecoveryKeyNote:
    'Notez cette clé en lieu sûr : elle vous permettra de réinitialiser votre mot de passe gratuitement sans e-mail externe (vous pourrez aussi en générer une nouvelle dans votre profil).',
  onboardingNextToPillars: 'Suivant : découvrir les 4 piliers',
  onboardingStep2Title: '4 piliers clairs et saisie au pouce',
  onboardingPillar1Title: 'Revenus & Dépenses fixes :',
  onboardingPillar1Desc: 'pointez en un tap ce qui est perçu ou payé.',
  onboardingPillar2Title: 'Enveloppes variables :',
  onboardingPillar2Desc: 'courses, sorties et loisirs dans des tuiles pastel dédiées.',
  onboardingPillar3Title: 'Épargne & Budget Commun :',
  onboardingPillar3Desc: 'suivez vos projets ou partagez un espace avec vos proches.',
  onboardingPrevious: 'Précédent',
  onboardingNext: 'Suivant',
  onboardingStep3Title: 'Quel jour commence votre mois ?',
  onboardingStep3Desc:
    'Indiquez votre jour de paie habituel (ex. le 1er ou le 28) pour caler vos cycles budgétaires dessus.',
  onboardingPaydayPresetsAriaLabel: 'Raccourcis jour de paie',
  onboardingPaydayPreset: 'Le {{day}}',
  onboardingCustomDayLabel: 'Jour personnalisé (1 à 31)',
  onboardingSimulateFirstMonth: 'Simuler mon 1er mois →',
  onboardingSaving: 'Enregistrement...',
  onboardingConfigureLater: 'Configurer plus tard',
  onboardingCelebrateTitle: 'Bravo ! Ton premier Budget Base Zéro est prêt',
  onboardingCelebrateDescBefore: 'Chaque euro a un rôle précis (Restant à répartir : ',
  onboardingCelebrateDescAfter: '). Tu peux maintenant piloter ton mois sereinement.',
  onboardingOpening: 'Ouverture...',
  onboardingDiscoverBudget: 'Découvrir mon budget',
  onboardingCreateWithAmounts: 'Créer mon premier mois avec ces montants',
  onboardingCreatingBudget: 'Création de votre premier mois...',
  onboardingStartEmptyBudget: 'Partir d’un budget vide',
  onboardingStep4Title: 'Atteins 0 € à répartir en 1 minute',
  onboardingStep4Desc: 'Ajuste tes grands postes pour équilibrer ton 1er mois.',
  onboardingRemainingToAllocate: 'Restant à répartir',
  onboardingFieldIncome: 'Revenus (€)',
  onboardingFieldFixed: 'Charges fixes (€)',
  onboardingFieldGroceries: 'Courses (€)',
  onboardingFieldLeisure: 'Sorties / Loisirs (€)',
  onboardingFieldSavings: 'Épargne (€)',
  onboardingPutRemainingInSavings: 'Mettre les {{amount}} € restants en Épargne',
  onboardingOverBudgetTitle: 'Budget dépassé',
  onboardingOverBudgetMessage: 'Tu dépasses tes revenus de {{amount}} €',
  onboardingAutoAdjustOverBudget: 'Ajuster automatiquement (-{{amount}} €)',
  onboardingCustomEnvelopesTitle: 'Enveloppes variables',
  onboardingAddEnvelopeButton: 'Ajouter une enveloppe',
  onboardingCustomEnvelopePlaceholder: 'Ex. Transport, Santé…',
  onboardingRemoveEnvelopeAria: 'Supprimer l’enveloppe',
  onboardingRenameEnvelopeAria: 'Nom de l’enveloppe',
  onboardingSavingsGoalLabel: 'Premier objectif d’épargne',
  onboardingGoalEmergency: 'Fonds d’urgence',
  onboardingGoalVacation: 'Vacances',
  onboardingGoalProject: 'Projet perso',
  onboardingGoalHome: 'Logement / Apport',
  onboardingDefaultGroceriesName: 'Courses',
  onboardingDefaultLeisureName: 'Loisirs',
  onboardingProfileTitle: 'Choisis ton profil de démarrage',
  onboardingProfileSolo: 'Solo',
  onboardingProfileCouple: 'Couple / Coloc',
  onboardingProfileStudent: 'Étudiant',
  onboardingProfileFamily: 'Famille',
  onboardingCoupleCreateSharedLabel: 'Créer un budget commun & copier le lien d’invitation',
  onboardingCoupleSharedBudgetName: 'Budget commun',
  onboardingCoupleInviteCopied: 'Lien d’invitation copié !',
  onboardingValidateZero: 'Valider mon 0 €',
  profileReplayOnboardingButton: 'Revoir le guide de démarrage',

  // ProfileSheet
  profileDisplayNameRequired: 'Le prénom ou pseudo est requis.',
  profileStartDayInvalid: 'Le jour de début de cycle doit être compris entre 1 et 31.',
  profileSaved: 'Profil enregistré.',
  profileUpdateError: 'Impossible de mettre à jour le profil.',
  profileCurrentPasswordRequired: 'Veuillez saisir votre mot de passe actuel.',
  profilePasswordUpdateError: 'Impossible de modifier le mot de passe.',
  profileRecoveryKeyError: 'Impossible de générer une nouvelle clé de récupération.',
  profileSheetTitle: 'Mon profil & préférences',
  profileSectionsAriaLabel: 'Sections du profil',
  profileTabProfile: 'Profil',
  profileTabPreferences: 'Préférences',
  profileTabSecurity: 'Sécurité',
  profileTabAlerts: 'Alertes',
  profilePrivacyModeTitle: 'Mode discret',
  profilePrivacyModeDesc: 'Masquer les montants à l’écran',
  profileCyclePerSpaceNote:
    'Le jour de début de cycle se règle individuellement dans les paramètres de chaque espace budget.',
  profilePreferencesSaveButton: 'Enregistrer les préférences',
  profileDangerZoneSectionTitle: 'Zone de danger',
  profileAvatarHeading: 'Avatar',
  profileAvatarRadiogroupAriaLabel: 'Choisir un avatar',
  profileStartDayLabel: 'Jour de paie (1-31)',
  profileThemeLabel: 'Thème',
  profileThemeLight: 'Clair',
  profileThemeDark: 'Sombre',
  profileLanguageLabel: 'Langue',
  profileDefaultTabLabel: "Onglet d'ouverture par défaut",
  profileTabOptionDepenses: 'Dépenses fixes',
  profileTabOptionEnveloppes: 'Enveloppes',
  profileTabOptionRevenus: 'Revenus',
  profileTabOptionEpargne: 'Épargne',
  profileTabOptionBudget: 'Budget',
  profileViewModeLabel: 'Mode d’affichage',
  profileViewModeEssential: 'Mode essentiel',
  profileViewModeAdvanced: 'Mode détaillé',
  profileViewModeEssentialDesc:
    'Affiche l’essentiel (piliers, synthèse, calendrier, patrimoine, tags, scan et vocal).',
  profileViewModeAdvancedDesc:
    'Débloque les outils experts : pilotage, tendances, simulateur, import CSV, scénarios, règles, fractionnement et rollover.',
  profileSaveButton: 'Enregistrer le profil',
  profileLogoutButton: 'Se déconnecter',
  profileChangePasswordHeading: 'Changer de mot de passe',
  profileHidePasswords: 'Masquer',
  profileShowPasswords: 'Afficher',
  profileCurrentPasswordLabel: 'Mot de passe actuel',
  profileNewPasswordLabel: 'Nouveau mot de passe (8 caractères min.)',
  profileNewPasswordHint: 'Au moins 8 caractères, 1 majuscule, 1 minuscule et 1 chiffre.',
  profileUpdatingPassword: 'Mise à jour...',
  profileUpdatePasswordButton: 'Mettre à jour le mot de passe',
  profileRecoveryKeyHeading: 'Clé de récupération',
  profileRecoveryKeyNone: 'Aucune clé active',
  profileRecoveryKeyDesc:
    'Permet de réinitialiser votre mot de passe gratuitement sans service e-mail tiers.',
  profileRecoveryKeyGenerated: 'Nouvelle clé générée (à noter) :',
  profileCopyShort: 'Copier',
  profileGeneratingKey: 'Génération...',
  profileRegenerateKeyButton: 'Générer une nouvelle clé de secours',
  profileBiometricsHeading: 'Connexion biométrique',
  profileBiometricsEnabledDesc: 'Face ID / Empreinte activée sur cet appareil.',
  profileBiometricsDisabledDesc:
    'Connectez-vous rapidement avec Face ID ou votre empreinte digitale.',
  profileBiometricsActivatedStatus: 'Connexion biométrique activée.',
  profileBiometricsDeactivatedStatus: 'Connexion biométrique désactivée.',
  profileBiometricsConfigError: 'Impossible de configurer la biométrie',
  profileBiometricsDisableButton: 'Désactiver la biométrie',
  profileBiometricsEnableButton: 'Activer Face ID / Empreinte',
  profileLocalRemindersHeading: 'Rappels locaux',
  profileLocalRemindersActiveDesc: 'Rappel local actif ({{frequency}}).',
  profileLocalRemindersFrequencyDaily: 'quotidien',
  profileLocalRemindersFrequencyWeekly: 'hebdomadaire',
  profileLocalRemindersInactiveDesc:
    'Recevez un rappel local pour penser à saisir vos dépenses.',
  profileLocalRemindersDisabledStatus: 'Rappels désactivés.',
  profileLocalRemindersEnabledStatus: 'Rappels activés.',
  profileLocalRemindersDeniedError:
    'Permission de notification refusée par le navigateur.',
  profileLocalRemindersDisableButton: 'Désactiver les rappels',
  profileLocalRemindersEnableButton: 'Activer les rappels',
  profileLocalRemindersFrequencyAriaLabel: 'Fréquence des rappels',
  profileLocalRemindersOptionDaily: 'Quotidien',
  profileLocalRemindersOptionWeekly: 'Hebdomadaire',

  // NotificationsSettingsSection
  notifPermissionDeniedOrUnsupported: 'Permission notifications refusée ou non supportée.',
  notifSavePrefsError: 'Impossible de sauvegarder vos préférences.',
  notifSaveHourError: 'Impossible de sauvegarder l’heure.',
  notifSaveWeeklyHourError: 'Impossible de sauvegarder l’heure du Point du dimanche.',
  notifSubscribeError:
    'Impossible d’abonner ce navigateur (vérifiez que le Service Worker PWA est actif).',
  notifTestSent: 'Notification test envoyée !',
  notifNoSubscribedDevice: 'Aucun appareil abonné (ou VAPID non configuré).',
  notifTestSendError: 'Erreur lors de l’envoi de la notification test.',
  notifPermissionGranted: 'Accordée',
  notifPermissionDenied: 'Refusée',
  notifPermissionUnsupported: 'Non supportée',
  notifPermissionDefault: 'À autoriser',
  notifHeading: 'Notifications & Rappels Push',
  notifDailyReminderLabel: 'Rappel quotidien de saisie',
  notifDailyReminderHourAriaLabel: 'Heure du rappel quotidien',
  notifWeeklyDigestLabel: 'Point du dimanche (résumé hebdo)',
  notifWeeklyDigestHourAriaLabel: 'Heure du Point du dimanche',
  notifDueAlertLabel: 'Alerte échéances fixes à J-2',
  notifThresholdAlertLabel: 'Alerte seuil d’enveloppe (≥ {{percent}} %)',
  notifThresholdLabel: 'Seuil d’alerte',
  notifSendingTest: 'Envoi...',
  notifSendTestButton: 'Envoyer une notification test',

  // ProfileDangerZone
  dangerZoneHeading: 'Supprimer mon compte',
  dangerZoneDesc:
    'Suppression définitive (RGPD) de votre compte et de vos budgets personnels. Les budgets partagés avec d’autres membres leur sont automatiquement transférés.',
  dangerZoneOpenButton: 'Supprimer définitivement mon compte',
  dangerZonePasswordLabel: 'Mot de passe actuel pour supprimer',
  dangerZoneConfirmLabel: 'Tapez SUPPRIMER pour confirmer',
  dangerZoneCancel: 'Annuler',
  dangerZoneDeleteError: 'Impossible de supprimer votre compte.',
  dangerZoneDeleting: 'Suppression…',
  dangerZoneConfirmButton: 'Confirmer la suppression définitive',
} as const;

export const authDomainEn: Record<keyof typeof authDomainFr, string> = {
  // AuthScreen
  authDisplayNameRequired: 'Please enter your first name or nickname.',
  authEmailRequired: 'Email address is required.',
  authEmailInvalid: 'Please enter a valid email address.',
  authRecoveryKeyRequired:
    'Please enter your recovery key (EPAR-XXXX-XXXX), your 6-digit email code, or your current password.',
  authPasswordRequired: 'Password is required.',
  authPasswordUpdatedSuccess: 'Password updated successfully. You can now sign in.',
  authSubmitErrorFallback: 'Unable to process your request.',
  authEmailCodeErrorFallback: 'Unable to send the email code right now.',
  authTagline: 'Take back control of every euro with Zero-Based Budgeting',
  authTablistAriaLabel: 'Authentication options',
  authTabLogin: 'Sign in',
  authTabRegister: 'Create account',
  authResetPasswordHeading: 'Update password',
  authBackButton: 'Back',
  authYourAvatar: 'Your avatar',
  authAvatarAriaLabel: 'Avatar',
  authAvatarEmojiAriaLabel: 'Avatar {{emoji}}',
  authDisplayNameLabel: 'First name or nickname',
  authDisplayNamePlaceholder: 'e.g. Camille',
  authEmailLabel: 'Email address',
  authEmailPlaceholder: 'camille@example.com',
  authInviteCodeLabel: 'Registration access code',
  authInviteCodePlaceholder: 'Code provided by the administrator',
  authRecoveryKeyLabel: 'Recovery key or current password',
  authRecoveryKeyPlaceholder: 'e.g. EPAR-XXXX-XXXX or 123456',
  authRecoveryKeyHint:
    'Enter your recovery key (EPAR-XXXX-XXXX), a 6-digit code received by email, or your current password.',
  authSendingEmailCode: 'Sending email code...',
  authRequestEmailCode: 'Receive a code by email (free)',
  authNewPasswordLabel: 'New password',
  authPasswordLabel: 'Password',
  authHidePasswordAriaLabel: 'Hide password',
  authShowPasswordAriaLabel: 'Show password',
  authPasswordConstraints:
    'Minimum 8 characters, including at least 1 uppercase letter, 1 lowercase letter, and 1 digit.',
  authRememberMe: 'Remember me',
  authForgotPasswordLink: 'Forgot password / Update',
  authSubmitting: 'Submitting...',
  authSubmitLogin: 'Sign in',
  authSubmitRegister: 'Create my account',
  authSubmitResetPassword: 'Update my password',
  authBiometricsEmailRequired: 'Enter your email for biometrics',
  authBiometricsErrorFallback: 'Biometric sign-in cancelled or failed',
  authBiometricsLoginButton: 'Sign in with Face ID / Fingerprint',
  authFooterTagline: '100% free, no bank connection required',

  // OnboardingWizard
  onboardingInvalidDayError: 'Please choose a day between 1 and 31.',
  onboardingSaveCycleError: 'Unable to save your budget cycle.',
  onboardingWelcomeTitle: 'Welcome {{name}}!',
  onboardingSubtitle: 'Let’s set up your Zero-Based Budget in 3 steps',
  onboardingProgressAriaLabel: 'Onboarding progress',
  onboardingStep1Label: 'Zero-Based',
  onboardingStep2Label: '4 Pillars',
  onboardingStep3Label: 'Payday',
  onboardingStep4Label: '1st month',
  onboardingRecoveryKeyConfirm: 'I have saved my recovery key',
  onboardingRecoveryKeyReminder:
    'Copy or download your key (or check the box above) before continuing.',
  onboardingStep1Title: 'The Zero-Based Budget principle',
  onboardingStep1DescBefore:
    'Give every euro earned a specific job before you spend it. The goal: reach ',
  onboardingStep1DescAfter: ' left to allocate.',
  onboardingFormulaPrefix: 'Income − Fixed expenses − Variable envelopes − Savings =',
  onboardingRecoveryKeyTitle: 'Personal recovery key',
  onboardingRecoveryKeyCopied: 'Key copied',
  onboardingRecoveryKeyCopy: 'Copy key',
  onboardingRecoveryKeyDownloaded: 'File downloaded',
  onboardingRecoveryKeyDownload: 'Download (.txt)',
  onboardingRecoveryKeyNote:
    'Keep this key in a safe place: it lets you reset your password for free without external email (you can also generate a new one in your profile).',
  onboardingNextToPillars: 'Next: discover the 4 pillars',
  onboardingStep2Title: '4 clear pillars & thumb-friendly entry',
  onboardingPillar1Title: 'Income & Fixed expenses:',
  onboardingPillar1Desc: 'check off what is received or paid in one tap.',
  onboardingPillar2Title: 'Variable envelopes:',
  onboardingPillar2Desc: 'groceries, outings, and leisure in dedicated pastel tiles.',
  onboardingPillar3Title: 'Savings & Shared Budget:',
  onboardingPillar3Desc: 'track your goals or share a budget space with loved ones.',
  onboardingPrevious: 'Previous',
  onboardingNext: 'Next',
  onboardingStep3Title: 'What day does your month start?',
  onboardingStep3Desc:
    'Enter your usual payday (e.g. the 1st or 28th) to align your budget cycles.',
  onboardingPaydayPresetsAriaLabel: 'Payday shortcuts',
  onboardingPaydayPreset: 'Day {{day}}',
  onboardingCustomDayLabel: 'Custom day (1 to 31)',
  onboardingSimulateFirstMonth: 'Simulate my 1st month →',
  onboardingSaving: 'Saving...',
  onboardingConfigureLater: 'Configure later',
  onboardingCelebrateTitle: 'Congrats! Your first Zero-Based Budget is ready',
  onboardingCelebrateDescBefore: 'Every euro has a clear role (Left to allocate: ',
  onboardingCelebrateDescAfter: '). You can now manage your month with peace of mind.',
  onboardingOpening: 'Opening...',
  onboardingDiscoverBudget: 'Discover my budget',
  onboardingCreateWithAmounts: 'Create my first month with these amounts',
  onboardingCreatingBudget: 'Creating your first month...',
  onboardingStartEmptyBudget: 'Start with an empty budget',
  onboardingStep4Title: 'Reach €0 left to allocate in 1 minute',
  onboardingStep4Desc: 'Adjust your main categories to balance your 1st month.',
  onboardingRemainingToAllocate: 'Left to allocate',
  onboardingFieldIncome: 'Income (€)',
  onboardingFieldFixed: 'Fixed expenses (€)',
  onboardingFieldGroceries: 'Groceries (€)',
  onboardingFieldLeisure: 'Outings / Leisure (€)',
  onboardingFieldSavings: 'Savings (€)',
  onboardingPutRemainingInSavings: 'Put the remaining {{amount}} € into Savings',
  onboardingOverBudgetTitle: 'Over budget',
  onboardingOverBudgetMessage: 'You exceed your income by {{amount}} €',
  onboardingAutoAdjustOverBudget: 'Auto-adjust (-{{amount}} €)',
  onboardingCustomEnvelopesTitle: 'Variable envelopes',
  onboardingAddEnvelopeButton: 'Add an envelope',
  onboardingCustomEnvelopePlaceholder: 'e.g. Transport, Health…',
  onboardingRemoveEnvelopeAria: 'Remove envelope',
  onboardingRenameEnvelopeAria: 'Envelope name',
  onboardingSavingsGoalLabel: 'First savings goal',
  onboardingGoalEmergency: 'Emergency fund',
  onboardingGoalVacation: 'Vacation',
  onboardingGoalProject: 'Personal project',
  onboardingGoalHome: 'Home / Down payment',
  onboardingDefaultGroceriesName: 'Groceries',
  onboardingDefaultLeisureName: 'Leisure',
  onboardingProfileTitle: 'Choose your starter profile',
  onboardingProfileSolo: 'Solo',
  onboardingProfileCouple: 'Couple / Roommates',
  onboardingProfileStudent: 'Student',
  onboardingProfileFamily: 'Family',
  onboardingCoupleCreateSharedLabel: 'Create a shared budget & copy the invite link',
  onboardingCoupleSharedBudgetName: 'Shared budget',
  onboardingCoupleInviteCopied: 'Invite link copied!',
  onboardingValidateZero: 'Confirm my €0',
  profileReplayOnboardingButton: 'Replay getting started guide',

  // ProfileSheet
  profileDisplayNameRequired: 'First name or nickname is required.',
  profileStartDayInvalid: 'Cycle start day must be between 1 and 31.',
  profileSaved: 'Profile saved.',
  profileUpdateError: 'Unable to update profile.',
  profileCurrentPasswordRequired: 'Please enter your current password.',
  profilePasswordUpdateError: 'Unable to update password.',
  profileRecoveryKeyError: 'Unable to generate a new recovery key.',
  profileSheetTitle: 'My profile & preferences',
  profileSectionsAriaLabel: 'Profile sections',
  profileTabProfile: 'Profile',
  profileTabPreferences: 'Preferences',
  profileTabSecurity: 'Security',
  profileTabAlerts: 'Alerts',
  profilePrivacyModeTitle: 'Privacy mode',
  profilePrivacyModeDesc: 'Blur amounts on screen',
  profileCyclePerSpaceNote:
    'The cycle start day is configured individually in each budget space settings.',
  profilePreferencesSaveButton: 'Save preferences',
  profileDangerZoneSectionTitle: 'Danger zone',
  profileAvatarHeading: 'Avatar',
  profileAvatarRadiogroupAriaLabel: 'Choose an avatar',
  profileStartDayLabel: 'Payday (1-31)',
  profileThemeLabel: 'Theme',
  profileThemeLight: 'Light',
  profileThemeDark: 'Dark',
  profileLanguageLabel: 'Language',
  profileDefaultTabLabel: 'Default opening tab',
  profileTabOptionDepenses: 'Fixed expenses',
  profileTabOptionEnveloppes: 'Envelopes',
  profileTabOptionRevenus: 'Income',
  profileTabOptionEpargne: 'Savings',
  profileTabOptionBudget: 'Budget',
  profileViewModeLabel: 'Display mode',
  profileViewModeEssential: 'Essential mode',
  profileViewModeAdvanced: 'Detailed mode',
  profileViewModeEssentialDesc:
    'Shows the essentials (pillars, summary, calendar, net worth, tags, scan, and voice).',
  profileViewModeAdvancedDesc:
    'Unlocks expert tools: steering, trends, simulator, CSV import, scenarios, rules, splitting, and rollover.',
  profileSaveButton: 'Save profile',
  profileLogoutButton: 'Sign out',
  profileChangePasswordHeading: 'Change password',
  profileHidePasswords: 'Hide',
  profileShowPasswords: 'Show',
  profileCurrentPasswordLabel: 'Current password',
  profileNewPasswordLabel: 'New password (8 chars min.)',
  profileNewPasswordHint: 'At least 8 characters, 1 uppercase, 1 lowercase, and 1 digit.',
  profileUpdatingPassword: 'Updating...',
  profileUpdatePasswordButton: 'Update password',
  profileRecoveryKeyHeading: 'Recovery key',
  profileRecoveryKeyNone: 'No active key',
  profileRecoveryKeyDesc:
    'Lets you reset your password for free without a third-party email service.',
  profileRecoveryKeyGenerated: 'New key generated (save it):',
  profileCopyShort: 'Copy',
  profileGeneratingKey: 'Generating...',
  profileRegenerateKeyButton: 'Generate a new recovery key',
  profileBiometricsHeading: 'Biometric sign-in',
  profileBiometricsEnabledDesc: 'Face ID / Fingerprint enabled on this device.',
  profileBiometricsDisabledDesc:
    'Sign in quickly with Face ID or your fingerprint.',
  profileBiometricsActivatedStatus: 'Biometric sign-in enabled.',
  profileBiometricsDeactivatedStatus: 'Biometric sign-in disabled.',
  profileBiometricsConfigError: 'Unable to configure biometrics',
  profileBiometricsDisableButton: 'Disable biometrics',
  profileBiometricsEnableButton: 'Enable Face ID / Fingerprint',
  profileLocalRemindersHeading: 'Local reminders',
  profileLocalRemindersActiveDesc: 'Local reminder active ({{frequency}}).',
  profileLocalRemindersFrequencyDaily: 'daily',
  profileLocalRemindersFrequencyWeekly: 'weekly',
  profileLocalRemindersInactiveDesc:
    'Receive a local reminder to log your expenses.',
  profileLocalRemindersDisabledStatus: 'Reminders disabled.',
  profileLocalRemindersEnabledStatus: 'Reminders enabled.',
  profileLocalRemindersDeniedError:
    'Notification permission denied by the browser.',
  profileLocalRemindersDisableButton: 'Disable reminders',
  profileLocalRemindersEnableButton: 'Enable reminders',
  profileLocalRemindersFrequencyAriaLabel: 'Reminder frequency',
  profileLocalRemindersOptionDaily: 'Daily',
  profileLocalRemindersOptionWeekly: 'Weekly',

  // NotificationsSettingsSection
  notifPermissionDeniedOrUnsupported: 'Notification permission denied or unsupported.',
  notifSavePrefsError: 'Unable to save your preferences.',
  notifSaveHourError: 'Unable to save the time.',
  notifSaveWeeklyHourError: 'Unable to save the Sunday summary time.',
  notifSubscribeError:
    'Unable to subscribe this browser (check that the PWA Service Worker is active).',
  notifTestSent: 'Test notification sent!',
  notifNoSubscribedDevice: 'No subscribed device (or VAPID not configured).',
  notifTestSendError: 'Error sending test notification.',
  notifPermissionGranted: 'Granted',
  notifPermissionDenied: 'Denied',
  notifPermissionUnsupported: 'Unsupported',
  notifPermissionDefault: 'Not enabled',
  notifHeading: 'Push Notifications & Reminders',
  notifDailyReminderLabel: 'Daily entry reminder',
  notifDailyReminderHourAriaLabel: 'Daily reminder time',
  notifWeeklyDigestLabel: 'Sunday check-in (weekly summary)',
  notifWeeklyDigestHourAriaLabel: 'Sunday check-in time',
  notifDueAlertLabel: 'Fixed due date alert (2 days before)',
  notifThresholdAlertLabel: 'Envelope threshold alert (≥ {{percent}}%)',
  notifThresholdLabel: 'Alert threshold',
  notifSendingTest: 'Sending...',
  notifSendTestButton: 'Send a test notification',

  // ProfileDangerZone
  dangerZoneHeading: 'Delete my account',
  dangerZoneDesc:
    'Permanent deletion (GDPR) of your account and personal budgets. Shared budgets with other members are automatically transferred to them.',
  dangerZoneOpenButton: 'Permanently delete my account',
  dangerZonePasswordLabel: 'Current password to delete',
  dangerZoneConfirmLabel: 'Type SUPPRIMER to confirm',
  dangerZoneCancel: 'Cancel',
  dangerZoneDeleteError: 'Unable to delete your account.',
  dangerZoneDeleting: 'Deleting…',
  dangerZoneConfirmButton: 'Confirm permanent deletion',
};

```

---

## `frontend/src/locales/domains/budgetTools/automationAndRules.ts`

```ts
export const budgetToolsAutomationAndRulesFr = {
  // BudgetTemplatesSheet
  templatesDefaultItemName: 'Courses',
  templatesNameRequiredError: 'Veuillez saisir un nom pour ce scénario.',
  templatesSnapshotSuccess: 'Scénario « {{name}} » enregistré depuis ce mois.',
  templatesCreateError: 'Impossible de créer ce scénario.',
  templatesSaveError: 'Impossible d’enregistrer ce scénario.',
  templatesDeleteError: 'Impossible de supprimer ce scénario.',
  templatesNoActivePeriodError: 'Aucune période active pour appliquer ce scénario.',
  templatesPreviewError: 'Impossible de calculer l’aperçu du scénario.',
  templatesApplySuccess: 'Scénario « {{name}} » appliqué avec succès.',
  templatesApplyError: 'Impossible d’appliquer ce scénario.',
  templatesTitleList: 'Scénarios de budget',
  templatesTitleSnapshot: 'Enregistrer ce mois en scénario',
  templatesTitleEdit: 'Modifier le scénario',
  templatesTitleNew: 'Nouveau scénario',
  templatesTitlePreview: 'Aperçu · {{name}}',
  templatesListIntro:
    'Préparez des modèles (Mois Normal, Mois Serré, Vacances) pour adapter vos enveloppes variables et votre épargne mensuelle en 1 tap.',
  templatesSaveMonthButton: 'Enregistrer ce mois comme scénario',
  templatesCreateFromScratchButton: 'Créer un scénario de zéro',
  templatesLoading: 'Chargement des scénarios…',
  templatesEmptyTitle: 'Aucun scénario enregistré',
  templatesEmptyDesc: 'Capturez votre mois actuel en 1 tap pour créer votre premier modèle.',
  templatesItemsSummary: '{{count}} poste(s) · {{amount}}',
  templatesEditAria: 'Modifier {{name}}',
  templatesDeleteAria: 'Supprimer {{name}}',
  templatesApplyButton: 'Appliquer',
  templatesApplyOnPeriodButton: 'Appliquer sur {{period}}',
  templatesSnapshotIntro:
    'Toutes vos enveloppes variables et allocations d’épargne du mois actif seront capturées dans ce scénario.',
  templatesNameLabel: 'Nom du scénario',
  templatesSnapshotPlaceholder: 'Ex. Mois Normal, Mois Serré, Vacances',
  templatesBackButton: 'Retour',
  templatesSavingButton: 'Enregistrement…',
  templatesSaveButton: 'Enregistrer',
  templatesEditPlaceholder: 'Ex. Mois Serré',
  templatesItemsCount: 'Postes ({{count}})',
  templatesAddItemButton: '+ Ajouter un poste',
  templatesPickFromMonthLabel: 'Choisir parmi vos enveloppes & épargnes du mois :',
  templatesItemNameAria: 'Nom du poste {{index}}',
  templatesItemNamePlaceholder: 'Nom d’enveloppe ou épargne',
  templatesItemAmountAria: 'Montant du poste {{index}}',
  templatesRemoveItemAria: 'Retirer le poste {{index}}',
  templatesCancelButton: 'Annuler',
  templatesRemainingToAllocate: 'Reste à répartir',
  templatesRemainingToLive: 'Reste à vivre',
  templatesWarningsTitle: 'Points d’attention',
  templatesStatusCreated: 'Nouvelle enveloppe',
  templatesStatusResetToZero: 'Mise à 0 € · conservée',
  templatesStatusUpdated: 'Montant ajusté',
  templatesStatusUnchanged: 'Inchangé',
  templatesApplyingButton: 'Application…',
  templatesConfirmApplyButton: 'Appliquer ce scénario',

  // PayeeRulesSheet
  payeeRulesPatternRequiredError: 'Veuillez saisir le texte à rechercher (ex. CARREFOUR).',
  payeeRulesCreateError: 'Impossible de créer cette règle.',
  payeeRulesUpdateError: 'Impossible de mettre à jour cette règle.',
  payeeRulesDeleteError: 'Impossible de supprimer cette règle.',
  payeeRulesReorderError: 'Impossible de réordonner les règles.',
  payeeRulesTitle: 'Règles d’auto-catégorisation',
  payeeRulesIntro:
    'Triez automatiquement vos imports CSV et accélérez votre saisie : la première règle active correspondante s’applique.',
  payeeRulesNewRuleButton: 'Nouvelle règle',
  payeeRulesCreateHeading: 'Créer une règle (SI … ALORS …)',
  payeeRulesPatternAria: 'Texte à rechercher',
  payeeRulesPatternPlaceholder: 'SI le libellé contient… (ex. CARREFOUR)',
  payeeRulesMatchContains: 'Contient',
  payeeRulesMatchStartsWith: 'Commence par',
  payeeRulesMatchExact: 'Exact',
  payeeRulesTargetEnvelopeAria: 'Enveloppe cible',
  payeeRulesTargetEnvelopePlaceholder: 'ALORS enveloppe (ex. Courses)',
  payeeRulesRenameLabelAria: 'Renommer le libellé en',
  payeeRulesRenameLabelPlaceholder: 'Renommer en (optionnel, ex. Carrefour)',
  payeeRulesTagsAria: 'Tags à ajouter',
  payeeRulesTagsPlaceholder: 'Tags (optionnel, ex. alimentation, promo)',
  payeeRulesAutoExcludeLabel: 'Exclure automatiquement lors de l’import CSV',
  payeeRulesCancelButton: 'Annuler',
  payeeRulesSaveButton: 'Enregistrer',
  payeeRulesTesterLabel: 'Tester un libellé en direct',
  payeeRulesTesterPlaceholder: 'Ex. CB CARREFOUR MARKET 14/11',
  payeeRulesTesterExcluded: '🚫 Exclue à l’import (règle « {{pattern}} »)',
  payeeRulesTesterMatchPrefix: '⚡ Match :',
  payeeRulesTesterNoMatch: 'Aucune règle active ne correspond à ce libellé.',
  payeeRulesEmpty: 'Aucune règle configurée pour le moment.',
  payeeRulesExcludedBadge: '🚫 Exclure à l’import CSV',
  payeeRulesRenameSummary: 'Renommer : {{label}}',
  payeeRulesMoveUpAria: 'Monter {{pattern}}',
  payeeRulesMoveDownAria: 'Descendre {{pattern}}',
  payeeRulesToggleAria: 'Basculer {{pattern}}',
  payeeRulesActive: 'Actif',
  payeeRulesInactive: 'Inactif',
  payeeRulesDeleteAria: 'Supprimer {{pattern}}',

  // AutoBalanceSheet
  autoBalanceTitle: 'Équilibrer en 1 tap',
  autoBalanceCloseAria: 'Fermer',
  autoBalanceCalculating: 'Calcul de la meilleure répartition...',
  autoBalanceAlreadyBalanced: 'Votre budget est déjà équilibré à 0,00 € !',
  autoBalanceCurrentGap: 'Écart actuel à attribuer :',
  autoBalanceAddDelta: 'Ajouter +{{amount}} € à {{icon}} {{name}}',
  autoBalanceReduceDelta: 'Réduire {{icon}} {{name}} de {{amount}} €',
  autoBalanceChooseOtherTarget: 'Choisir une autre enveloppe cible :',
  autoBalanceApplying: 'Application...',
  autoBalanceConfirmButton: 'Confirmer l’équilibrage',

  // CoverOverspendSheet
  coverTransferError: 'Impossible d’effectuer le transfert pour le moment.',
  coverTitle: 'Combler le dépassement',
  coverCurrentOverspend: 'Dépassement actuel : -{{amount}}',
  coverAfterTransfer: 'Après transfert',
  coverNoSurplusEnvelopes:
    'Aucune autre enveloppe variable ne dispose d’un excédent disponible ce mois-ci.',
  coverAutoSuggestion: 'Suggestion automatique',
  coverResetSuggestion: 'Revenir à la suggestion',
  coverRemainingParen: '(reste {{amount}})',
  coverChooseOtherSource: 'Ou choisir une autre enveloppe source',
  coverBufferBadge: 'Tampon',
  coverAvailableSuffix: '{{amount}} dispo',
  coverTransferring: 'Transfert en cours...',
  coverConfirmButton: 'Combler (+{{amount}})',
};

export const budgetToolsAutomationAndRulesEn: Record<keyof typeof budgetToolsAutomationAndRulesFr, string> = {
  // BudgetTemplatesSheet
  templatesDefaultItemName: 'Groceries',
  templatesNameRequiredError: 'Please enter a name for this scenario.',
  templatesSnapshotSuccess: 'Scenario "{{name}}" saved from this month.',
  templatesCreateError: 'Unable to create this scenario.',
  templatesSaveError: 'Unable to save this scenario.',
  templatesDeleteError: 'Unable to delete this scenario.',
  templatesNoActivePeriodError: 'No active period to apply this scenario.',
  templatesPreviewError: 'Unable to compute the scenario preview.',
  templatesApplySuccess: 'Scenario "{{name}}" applied successfully.',
  templatesApplyError: 'Unable to apply this scenario.',
  templatesTitleList: 'Budget scenarios',
  templatesTitleSnapshot: 'Save this month as scenario',
  templatesTitleEdit: 'Edit scenario',
  templatesTitleNew: 'New scenario',
  templatesTitlePreview: 'Preview · {{name}}',
  templatesListIntro:
    'Prepare templates (Normal Month, Tight Month, Holidays) to adapt your variable envelopes and monthly savings in 1 tap.',
  templatesSaveMonthButton: 'Save this month as scenario',
  templatesCreateFromScratchButton: 'Create a scenario from scratch',
  templatesLoading: 'Loading scenarios…',
  templatesEmptyTitle: 'No scenarios saved',
  templatesEmptyDesc: 'Capture your current month in 1 tap to create your first template.',
  templatesItemsSummary: '{{count}} item(s) · {{amount}}',
  templatesEditAria: 'Edit {{name}}',
  templatesDeleteAria: 'Delete {{name}}',
  templatesApplyButton: 'Apply',
  templatesApplyOnPeriodButton: 'Apply to {{period}}',
  templatesSnapshotIntro:
    'All your variable envelopes and savings allocations from the active month will be captured in this scenario.',
  templatesNameLabel: 'Scenario name',
  templatesSnapshotPlaceholder: 'E.g. Normal Month, Tight Month, Holidays',
  templatesBackButton: 'Back',
  templatesSavingButton: 'Saving…',
  templatesSaveButton: 'Save',
  templatesEditPlaceholder: 'E.g. Tight Month',
  templatesItemsCount: 'Items ({{count}})',
  templatesAddItemButton: '+ Add item',
  templatesPickFromMonthLabel: 'Pick from this month’s envelopes & savings:',
  templatesItemNameAria: 'Item {{index}} name',
  templatesItemNamePlaceholder: 'Envelope or savings name',
  templatesItemAmountAria: 'Item {{index}} amount',
  templatesRemoveItemAria: 'Remove item {{index}}',
  templatesCancelButton: 'Cancel',
  templatesRemainingToAllocate: 'Remaining to assign',
  templatesRemainingToLive: 'Remaining to live',
  templatesWarningsTitle: 'Attention points',
  templatesStatusCreated: 'New envelope',
  templatesStatusResetToZero: 'Set to 0 € · kept',
  templatesStatusUpdated: 'Amount adjusted',
  templatesStatusUnchanged: 'Unchanged',
  templatesApplyingButton: 'Applying…',
  templatesConfirmApplyButton: 'Apply this scenario',

  // PayeeRulesSheet
  payeeRulesPatternRequiredError: 'Please enter the text to match (e.g. CARREFOUR).',
  payeeRulesCreateError: 'Unable to create this rule.',
  payeeRulesUpdateError: 'Unable to update this rule.',
  payeeRulesDeleteError: 'Unable to delete this rule.',
  payeeRulesReorderError: 'Unable to reorder rules.',
  payeeRulesTitle: 'Auto-categorization rules',
  payeeRulesIntro:
    'Automatically sort your CSV imports and speed up entry: the first matching active rule applies.',
  payeeRulesNewRuleButton: 'New rule',
  payeeRulesCreateHeading: 'Create a rule (IF … THEN …)',
  payeeRulesPatternAria: 'Text to match',
  payeeRulesPatternPlaceholder: 'IF label contains… (e.g. CARREFOUR)',
  payeeRulesMatchContains: 'Contains',
  payeeRulesMatchStartsWith: 'Starts with',
  payeeRulesMatchExact: 'Exact',
  payeeRulesTargetEnvelopeAria: 'Target envelope',
  payeeRulesTargetEnvelopePlaceholder: 'THEN envelope (e.g. Groceries)',
  payeeRulesRenameLabelAria: 'Rename label to',
  payeeRulesRenameLabelPlaceholder: 'Rename to (optional, e.g. Carrefour)',
  payeeRulesTagsAria: 'Tags to add',
  payeeRulesTagsPlaceholder: 'Tags (optional, e.g. food, promo)',
  payeeRulesAutoExcludeLabel: 'Automatically exclude on CSV import',
  payeeRulesCancelButton: 'Cancel',
  payeeRulesSaveButton: 'Save',
  payeeRulesTesterLabel: 'Test a label live',
  payeeRulesTesterPlaceholder: 'E.g. CB CARREFOUR MARKET 14/11',
  payeeRulesTesterExcluded: '🚫 Excluded on import (rule "{{pattern}}")',
  payeeRulesTesterMatchPrefix: '⚡ Match:',
  payeeRulesTesterNoMatch: 'No active rule matches this label.',
  payeeRulesEmpty: 'No rules configured yet.',
  payeeRulesExcludedBadge: '🚫 Exclude on CSV import',
  payeeRulesRenameSummary: 'Rename: {{label}}',
  payeeRulesMoveUpAria: 'Move {{pattern}} up',
  payeeRulesMoveDownAria: 'Move {{pattern}} down',
  payeeRulesToggleAria: 'Toggle {{pattern}}',
  payeeRulesActive: 'Active',
  payeeRulesInactive: 'Inactive',
  payeeRulesDeleteAria: 'Delete {{pattern}}',

  // AutoBalanceSheet
  autoBalanceTitle: 'Balance in 1 tap',
  autoBalanceCloseAria: 'Close',
  autoBalanceCalculating: 'Calculating the best allocation...',
  autoBalanceAlreadyBalanced: 'Your budget is already balanced at 0.00 €!',
  autoBalanceCurrentGap: 'Current gap to assign:',
  autoBalanceAddDelta: 'Add +{{amount}} € to {{icon}} {{name}}',
  autoBalanceReduceDelta: 'Reduce {{icon}} {{name}} by {{amount}} €',
  autoBalanceChooseOtherTarget: 'Choose another target envelope:',
  autoBalanceApplying: 'Applying...',
  autoBalanceConfirmButton: 'Confirm balancing',

  // CoverOverspendSheet
  coverTransferError: 'Unable to complete the transfer right now.',
  coverTitle: 'Cover overspending',
  coverCurrentOverspend: 'Current overspend: -{{amount}}',
  coverAfterTransfer: 'After transfer',
  coverNoSurplusEnvelopes:
    'No other variable envelope has an available surplus this month.',
  coverAutoSuggestion: 'Automatic suggestion',
  coverResetSuggestion: 'Back to suggestion',
  coverRemainingParen: '({{amount}} left)',
  coverChooseOtherSource: 'Or choose another source envelope',
  coverBufferBadge: 'Buffer',
  coverAvailableSuffix: '{{amount}} avail.',
  coverTransferring: 'Transferring...',
  coverConfirmButton: 'Cover (+{{amount}})',
};

```

---

## `frontend/src/locales/domains/budgetTools/calendarAndPatrimoine.ts`

```ts
export const budgetToolsCalendarAndPatrimoineFr = {
  // BudgetCalendarView
  calendarPillarAll: 'Tout',
  calendarPillarIncome: 'Revenus',
  calendarPillarFixed: 'Fixes',
  calendarPillarVariable: 'Variables',
  calendarPillarSavings: 'Épargne',
  calendarPillarAsset: 'Patrimoine',
  calendarLoadError: 'Impossible de charger la vue calendrier pour cette période.',
  calendarFilterLabel: 'Filtrer le calendrier',
  calendarOverdueBadge: '⚠️ {{count}} en retard ({{amount}} €)',
  calendarUpcomingBadge: '⏳ {{count}} à venir ({{amount}} €)',
  calendarToday: 'Aujourd’hui',
  calendarUpcomingPeriodicTitle: 'Prochaines échéances périodiques',
  calendarScheduledOn: 'Prévu le {{date}}',

  // BudgetPatrimoineView
  patrimoineCategoryCash: 'Liquidités',
  patrimoineCategoryInvestment: 'Placements',
  patrimoineCategoryRealEstate: 'Immobilier',
  patrimoineCategoryCrypto: 'Crypto',
  patrimoineCategoryLiability: 'Crédit / Passif',
  patrimoineDefaultAccountName: 'Compte',
  patrimoineTitle: 'Patrimoine Net',
  patrimoineAddAccount: 'Ajouter un compte',
  patrimoineAssets: 'Actifs',
  patrimoineLiabilities: 'Passifs / Crédits',
  patrimoineEvolutionTitle: 'Évolution du patrimoine',
  patrimoineNetWorthSeries: 'Patrimoine net',
  patrimoineFilterCategoryLabel: 'Filtrer par catégorie',
  patrimoineAllCategories: 'Toutes les catégories',
  patrimoineEmptyTitle: 'Aucun compte patrimonial',
  patrimoineEmptyDesc:
    'Ajoutez votre Livret A, PEA, bien immobilier ou crédit pour suivre votre Patrimoine Net.',
  patrimoineAddFirstAccount: 'Ajouter mon premier compte',
  patrimoineEditAccountAria: 'Modifier {{name}}',
  patrimoineLinkedGoals: '• Projets : {{goals}}',
  patrimoineNewAccountTitle: 'Nouveau compte patrimonial',
  patrimoineViewHistoryAria: 'Voir l\'historique',
  patrimoineAccountSettingsAria: 'Paramètres du compte',
  patrimoineModeAdd: '+ Ajouter',
  patrimoineModeWithdraw: '− Retirer',
  patrimoineModeSet: '= Solde',
  patrimoineNewBalancePrefix: 'Nouveau solde :',
  patrimoineAccountNamePlaceholder: 'Nom du compte',
  patrimoineCategoryLabel: 'Catégorie',
  patrimoineOpLabelPlaceholder: 'Libellé de l\'opération (ex. Virement, Intérêts...)',
  patrimoineSourceLabel: 'Source',
  patrimoineDestinationLabel: 'Destination',
  patrimoineCounterpartyExternal: 'Externe',
  patrimoineCounterpartyAsset: 'Autre compte patrimoine',
  patrimoineCounterpartySavingsGoal: 'Objectif d’épargne',
  patrimoineCounterpartyBudgetRemaining: 'Restant à répartir du mois',
  patrimoineCounterpartyBudgetMonth: 'Budget du mois',
  patrimoineCounterpartyAccountLabel: 'Compte contrepartie',
  patrimoineCounterpartyAccountEmpty: 'Choisir un compte...',
  patrimoineCounterpartyGoalLabel: 'Objectif contrepartie',
  patrimoineCounterpartyGoalEmpty: 'Choisir un objectif...',
  patrimoineNewAccountPlaceholder: 'Nom du compte (ex. Livret A, PEA...)',
  patrimoineSave: 'Enregistrer',
  patrimoineDeleting: 'Suppression...',
  patrimoineDeleteAccount: 'Supprimer ce compte',
  patrimoineBackAria: 'Retour au patrimoine',
  patrimoineBalanceDisplay: 'Solde : {{amount}} €',
  patrimoineHistorySearchPlaceholder: 'Rechercher un libellé ou une contrepartie...',
  patrimoineDeleteOpAria: 'Supprimer l\'opération {{label}}',

  // CheckingAccountCard
  checkingInvalidAmountError: 'Veuillez saisir un montant valide (ex. 1240,50).',
  checkingUpdateError: 'Impossible de mettre à jour le solde du compte courant.',
  checkingBalanceWithBudget: 'Solde · {{budgetName}}',
  checkingTitle: 'Compte courant',
  checkingNotSet: 'Non renseigné',
  checkingUpdatedAt: 'Mis à jour le {{date}}',
  checkingUpdateButton: 'Mettre à jour',
  checkingSheetTitleInput: 'Mettre à jour le compte courant',
  checkingSheetTitleConfirm: 'Confirmer la mise à jour',
  checkingCurrentBalanceLabel: 'Solde actuel enregistré',
  checkingNewBalanceLabel: 'Nouveau solde de votre compte courant (€)',
  checkingNewBalancePlaceholder: 'Ex. 1240,50',
  checkingContinueButton: 'Continuer',
  checkingConfirmQuestion: 'Confirmez-vous la mise à jour du solde ?',
  checkingEditButton: 'Modifier',
  checkingSavingButton: 'Enregistrement…',
  checkingConfirmButton: 'Confirmer la mise à jour',
  checkingLiveAligned: 'Solde aligné avec votre suivi Eparnio (0,00 € d’écart)',
  checkingLiveDelta: 'Écart détecté : {{delta}}',
  checkingLiveHint:
    'En validant, votre solde de compte courant sera mis à jour sur ce montant réel.',
  periodClosedBanner: '🔒 Mois clôturé (lecture seule)',
  periodReopenBtn: 'Rouvrir',
  forecastTitleCycle: 'Trésorerie projetée sur le cycle',
  forecastTitleMulti: 'Projection de solde sur {{months}} mois',
  forecastEndCycleLabel: 'Solde fin de mois estimé : ',
  forecastEndMultiLabel: 'Solde estimé à {{months}} mois : ',
  forecastDipBadge: 'Creux < 0 €',
  forecastHorizonAria: 'Horizon de projection',
  forecastHorizonCycle: 'Cycle',
  forecastHorizonMonths: '{{months}} mois',
  forecastAccountLabel: 'Compte de départ',
  forecastAllAccounts: 'Tous les comptes courants',
  forecastOverdraftTitle: 'Risque de découvert détecté : point bas à {{amount}} le {{date}}',
  forecastOverdraftDays:
    '{{count}} jour(s) estimé(s) en négatif sur les {{months}} prochains mois.',
  forecastIncludeDailyPace: 'Inclure le budget quotidien moyen ({{pace}} €/j)',
  forecastIncludeVariables: 'Inclure les enveloppes variables ({{amount}}/mois)',
  forecastEstimatedIncomeLabel: 'Revenus estimés : ',
  forecastEstimatedIncomeAvg: '(moy. {{count}} mois)',
  forecastEstimatedIncomeCustom: '(personnalisé)',
  forecastEditBtn: 'Modifier',
  forecastIncomeInputAria: 'Revenu mensuel estimé',
  forecastApplyBtn: 'Appliquer',
  forecastResetBtn: 'Réinitialiser',
  forecastLoadError: 'Impossible de charger la projection multi-mois.',
  forecastRealizedSeries: 'Réalisé',
  forecastProjectedSeries: 'Projeté',
  forecastMajorEventsTitle: 'Échéances majeures à venir',
  forecastRecurrenceEndPrefix: 'Fin : {{label}}',
  forecastWhatIfToggle: 'Simuler un impact (« Et si… ? »)',
  forecastWhatIfOneOff: 'Achat ponctuel',
  forecastWhatIfRecurringExpense: 'Crédit / Abo /mois',
  forecastWhatIfRecurringIncome: 'Revenu /mois',
  forecastWhatIfAmountPlaceholder: 'Montant (€)',
  forecastWhatIfAmountAria: 'Montant de la simulation',
  forecastWhatIfClearBtn: 'Effacer',
  forecastEndBalanceLabel: 'Solde prévu',
  forecastWhatIfSeries: 'Avec simulation',
  forecastWhatIfOverdraftVerdict:
    'Cette simulation fait passer votre solde à {{amount}} le {{date}}',
  forecastWhatIfSafeVerdict:
    'Solde toujours positif avec cette simulation (fin d’horizon : {{amount}})',
  todayForecastOverdraftTitle: 'Risque de découvert : {{amount}} le {{date}}',
  todayForecastMajorEventTitle: 'Échéance à venir : {{label}} ({{amount}}) le {{date}}',
  todayForecastViewCurveBtn: 'Voir la courbe →',
};

export const budgetToolsCalendarAndPatrimoineEn: Record<keyof typeof budgetToolsCalendarAndPatrimoineFr, string> = {
  // BudgetCalendarView
  calendarPillarAll: 'All',
  calendarPillarIncome: 'Income',
  calendarPillarFixed: 'Fixed',
  calendarPillarVariable: 'Variable',
  calendarPillarSavings: 'Savings',
  calendarPillarAsset: 'Net Worth',
  calendarLoadError: 'Unable to load the calendar view for this period.',
  calendarFilterLabel: 'Filter calendar',
  calendarOverdueBadge: '⚠️ {{count}} overdue ({{amount}} €)',
  calendarUpcomingBadge: '⏳ {{count}} upcoming ({{amount}} €)',
  calendarToday: 'Today',
  calendarUpcomingPeriodicTitle: 'Upcoming periodic bills',
  calendarScheduledOn: 'Scheduled for {{date}}',

  // BudgetPatrimoineView
  patrimoineCategoryCash: 'Cash',
  patrimoineCategoryInvestment: 'Investments',
  patrimoineCategoryRealEstate: 'Real Estate',
  patrimoineCategoryCrypto: 'Crypto',
  patrimoineCategoryLiability: 'Loan / Liability',
  patrimoineDefaultAccountName: 'Account',
  patrimoineTitle: 'Net Worth',
  patrimoineAddAccount: 'Add account',
  patrimoineAssets: 'Assets',
  patrimoineLiabilities: 'Liabilities / Loans',
  patrimoineEvolutionTitle: 'Net worth evolution',
  patrimoineNetWorthSeries: 'Net worth',
  patrimoineFilterCategoryLabel: 'Filter by category',
  patrimoineAllCategories: 'All categories',
  patrimoineEmptyTitle: 'No asset accounts yet',
  patrimoineEmptyDesc:
    'Add your savings account, investments, real estate, or loans to track your Net Worth.',
  patrimoineAddFirstAccount: 'Add my first account',
  patrimoineEditAccountAria: 'Edit {{name}}',
  patrimoineLinkedGoals: '• Goals: {{goals}}',
  patrimoineNewAccountTitle: 'New asset account',
  patrimoineViewHistoryAria: 'View history',
  patrimoineAccountSettingsAria: 'Account settings',
  patrimoineModeAdd: '+ Add',
  patrimoineModeWithdraw: '− Withdraw',
  patrimoineModeSet: '= Balance',
  patrimoineNewBalancePrefix: 'New balance:',
  patrimoineAccountNamePlaceholder: 'Account name',
  patrimoineCategoryLabel: 'Category',
  patrimoineOpLabelPlaceholder: 'Operation label (e.g. Transfer, Interest...)',
  patrimoineSourceLabel: 'Source',
  patrimoineDestinationLabel: 'Destination',
  patrimoineCounterpartyExternal: 'External',
  patrimoineCounterpartyAsset: 'Other asset account',
  patrimoineCounterpartySavingsGoal: 'Savings goal',
  patrimoineCounterpartyBudgetRemaining: 'Monthly remaining to assign',
  patrimoineCounterpartyBudgetMonth: 'Monthly budget',
  patrimoineCounterpartyAccountLabel: 'Counterparty account',
  patrimoineCounterpartyAccountEmpty: 'Choose an account...',
  patrimoineCounterpartyGoalLabel: 'Counterparty goal',
  patrimoineCounterpartyGoalEmpty: 'Choose a goal...',
  patrimoineNewAccountPlaceholder: 'Account name (e.g. Savings, Brokerage...)',
  patrimoineSave: 'Save',
  patrimoineDeleting: 'Deleting...',
  patrimoineDeleteAccount: 'Delete this account',
  patrimoineBackAria: 'Back to net worth',
  patrimoineBalanceDisplay: 'Balance: {{amount}} €',
  patrimoineHistorySearchPlaceholder: 'Search a label or counterparty...',
  patrimoineDeleteOpAria: 'Delete operation {{label}}',

  // CheckingAccountCard
  checkingInvalidAmountError: 'Please enter a valid amount (e.g. 1240.50).',
  checkingUpdateError: 'Unable to update the checking account balance.',
  checkingBalanceWithBudget: 'Balance · {{budgetName}}',
  checkingTitle: 'Checking account',
  checkingNotSet: 'Not set',
  checkingUpdatedAt: 'Updated on {{date}}',
  checkingUpdateButton: 'Update',
  checkingSheetTitleInput: 'Update checking account',
  checkingSheetTitleConfirm: 'Confirm update',
  checkingCurrentBalanceLabel: 'Current recorded balance',
  checkingNewBalanceLabel: 'New checking account balance (€)',
  checkingNewBalancePlaceholder: 'E.g. 1240.50',
  checkingContinueButton: 'Continue',
  checkingConfirmQuestion: 'Do you confirm updating the balance?',
  checkingEditButton: 'Edit',
  checkingSavingButton: 'Saving…',
  checkingConfirmButton: 'Confirm update',
  checkingLiveAligned: 'Balance matches your Eparnio tracking (€0.00 difference)',
  checkingLiveDelta: 'Difference detected: {{delta}}',
  checkingLiveHint:
    'Confirming will update your checking account balance to this actual amount.',
  periodClosedBanner: '🔒 Closed month (read-only)',
  periodReopenBtn: 'Reopen',
  forecastTitleCycle: 'Projected cash flow for this cycle',
  forecastTitleMulti: '{{months}}-month balance forecast',
  forecastEndCycleLabel: 'Estimated month-end balance: ',
  forecastEndMultiLabel: 'Estimated {{months}}-month balance: ',
  forecastDipBadge: 'Dip < €0',
  forecastHorizonAria: 'Forecast horizon',
  forecastHorizonCycle: 'Cycle',
  forecastHorizonMonths: '{{months}} months',
  forecastAccountLabel: 'Starting account',
  forecastAllAccounts: 'All checking accounts',
  forecastOverdraftTitle: 'Overdraft risk detected: lowest point at {{amount}} on {{date}}',
  forecastOverdraftDays:
    '{{count}} estimated negative day(s) over the next {{months}} months.',
  forecastIncludeDailyPace: 'Include average daily budget (€{{pace}}/day)',
  forecastIncludeVariables: 'Include variable envelopes ({{amount}}/mo)',
  forecastEstimatedIncomeLabel: 'Estimated income: ',
  forecastEstimatedIncomeAvg: '({{count}}-mo avg)',
  forecastEstimatedIncomeCustom: '(custom)',
  forecastEditBtn: 'Edit',
  forecastIncomeInputAria: 'Estimated monthly income',
  forecastApplyBtn: 'Apply',
  forecastResetBtn: 'Reset',
  forecastLoadError: 'Unable to load multi-month forecast.',
  forecastRealizedSeries: 'Actual',
  forecastProjectedSeries: 'Projected',
  forecastMajorEventsTitle: 'Upcoming major events',
  forecastRecurrenceEndPrefix: 'Ends: {{label}}',
  forecastWhatIfToggle: 'Simulate an impact ("What if…?")',
  forecastWhatIfOneOff: 'One-off purchase',
  forecastWhatIfRecurringExpense: 'Loan / Sub /mo',
  forecastWhatIfRecurringIncome: 'Income /mo',
  forecastWhatIfAmountPlaceholder: 'Amount (€)',
  forecastWhatIfAmountAria: 'Simulation amount',
  forecastWhatIfClearBtn: 'Clear',
  forecastEndBalanceLabel: 'Projected balance',
  forecastWhatIfSeries: 'With simulation',
  forecastWhatIfOverdraftVerdict:
    'This simulation drops your balance to {{amount}} on {{date}}',
  forecastWhatIfSafeVerdict:
    'Balance stays positive with this simulation (end of horizon: {{amount}})',
  todayForecastOverdraftTitle: 'Overdraft risk: {{amount}} on {{date}}',
  todayForecastMajorEventTitle: 'Upcoming event: {{label}} ({{amount}}) on {{date}}',
  todayForecastViewCurveBtn: 'View chart →',
};

```

---

## `frontend/src/locales/domains/budgetTools/searchClosingAndExport.ts`

```ts
export const budgetToolsSearchClosingAndExportFr = {
  // GlobalSearchModal
  searchFilterAll: 'Tout',
  searchFilterVariable: 'Dépenses variables',
  searchFilterFixed: 'Dépenses fixes',
  searchFilterIncome: 'Revenus',
  searchFilterNotes: 'Notes',
  searchMonth1: 'Janvier',
  searchMonth2: 'Février',
  searchMonth3: 'Mars',
  searchMonth4: 'Avril',
  searchMonth5: 'Mai',
  searchMonth6: 'Juin',
  searchMonth7: 'Juillet',
  searchMonth8: 'Août',
  searchMonth9: 'Septembre',
  searchMonth10: 'Octobre',
  searchMonth11: 'Novembre',
  searchMonth12: 'Décembre',
  searchMonthFallback: 'Mois {{month}}',
  searchErrorFallback: 'Impossible d’effectuer la recherche pour le moment.',
  searchDialogAria: 'Recherche globale dans le budget',
  searchCloseAria: 'Fermer la recherche',
  searchInputPlaceholder: 'Rechercher un libellé, une note, un montant...',
  searchInputAria: 'Rechercher un libellé, une note ou un montant',
  searchClearAria: 'Effacer la recherche',
  searchFiltersButton: 'Filtres',
  searchPresetMonth: 'Ce mois',
  searchPreset3Months: '3 mois',
  searchPresetYear: 'Cette année',
  searchResetFilters: 'Réinitialiser',
  searchDateFromAria: 'Date de début',
  searchDateToAria: 'Date de fin',
  searchMinAmountPlaceholder: 'Min €',
  searchMinAmountAria: 'Montant minimum',
  searchMaxAmountPlaceholder: 'Max €',
  searchMaxAmountAria: 'Montant maximum',
  searchTagPlaceholder: '#tag',
  searchTagAria: 'Filtrer par tag',
  searchLoading: 'Recherche en cours...',
  searchRecentHeading: 'Recherches récentes',
  searchEmptyPromptTitle: 'Retrouvez n’importe quelle opération sur tous vos mois',
  searchEmptyPromptDesc:
    'Tapez un mot-clé (« garantie », « EDF »), une note ou un montant (« 49,90 »).',
  searchNoResultsTitle: 'Aucun résultat trouvé',
  searchNoResultsDesc: 'Essayez un autre mot-clé ou changez de filtre.',
  searchResultSingular: '{{count}} résultat',
  searchResultPlural: '{{count}} résultats',
  searchTotalLabel: 'Total : {{amount}}',
  searchQuickActionsHeading: 'Actions rapides',
  searchMatchingActionsHeading: 'Actions & Outils',
  searchShortcutHint: '⌘K',
  paletteAddExpenseTitle: 'Ajouter une dépense',
  paletteAddExpenseDesc: 'Saisie rapide au pouce',
  paletteAddIncomeTitle: 'Ajouter un revenu',
  paletteAddIncomeDesc: 'Salaire, prime ou apport du mois',
  paletteAddEnvelopeTitle: 'Ajouter une enveloppe',
  paletteAddEnvelopeDesc: 'Nouvelle catégorie de dépenses variables',
  paletteAddFixedChargeTitle: 'Ajouter une dépense fixe',
  paletteAddFixedChargeDesc: 'Loyer, abonnement ou mensualité',
  paletteAddGoalTitle: 'Créer un objectif d’épargne',
  paletteAddGoalDesc: 'Projet, voyage ou matelas de sécurité',
  paletteTogglePrivacyTitle: 'Activer / Désactiver le mode discret',
  paletteTogglePrivacyDesc: 'Masquer ou afficher les montants à l’écran',
  paletteSwitchBudgetTitle: 'Changer d’espace budget',
  paletteSwitchBudgetDesc: 'Basculer entre Budget Perso et Budget Commun',
  paletteShareBudgetTitle: 'Partager / Gérer cet espace',
  paletteShareBudgetDesc: 'Membres, invitation et réglages du budget',
  paletteActivityFeedTitle: 'Voir le fil d’activité',
  paletteActivityFeedDesc: 'Dernières actions du budget commun',
  paletteExportAnnualPdfTitle: 'Exporter le bilan annuel PDF',
  paletteExportAnnualPdfDesc: 'Rapport complet sur toute l’année',
  paletteExportJsonTitle: 'Sauvegarde complète (JSON)',
  paletteExportJsonDesc: 'Exporter l’intégralité de vos données',
  paletteOpenProfileTitle: 'Mon profil & préférences',
  paletteOpenProfileDesc: 'Thème, langue, jour de paie et sécurité',
  paletteWhatIfTitle: 'Simulateur What-If',
  paletteWhatIfDesc: 'Simuler une dépense ou un changement',
  palettePredictionsTitle: 'Prédictions & Calibrage',
  palettePredictionsDesc: 'Atterrissage fin de mois, calibrage Base Zéro et revenus variables',
  paletteExportPdfTitle: 'Exporter le bilan PDF',
  paletteExportPdfDesc: 'Télécharger le rapport de la période',
  paletteExportCsvTitle: 'Exporter en CSV',
  paletteExportCsvDesc: 'Tableau des transactions du mois',
  paletteImportCsvTitle: 'Importer un relevé CSV',
  paletteImportCsvDesc: 'Importer des opérations bancaires',
  paletteMonthClosingTitle: 'Clôturer le mois',
  paletteMonthClosingDesc: 'Bilan de fin de période et report',
  paletteCalculatorTitle: 'Calculateur 50/50 & Prorata',
  paletteCalculatorDesc: 'Répartir les apports du budget commun',
  paletteWrappedTitle: 'Rétrospective annuelle',
  paletteWrappedDesc: 'Voir votre Wrapped de l’année',
  paletteNavCalendarTitle: 'Voir le calendrier',
  paletteNavCalendarDesc: 'Échéances et dépenses par jour',
  paletteNavPatrimoineTitle: 'Voir le patrimoine',
  paletteNavPatrimoineDesc: 'Comptes, épargne et valeur nette',

  // MonthClosingWizard
  closingSelectGoalError: 'Veuillez sélectionner un objectif d’épargne pour « {{name}} ».',
  closingSelectGoalAllError: 'Veuillez choisir un objectif d’épargne pour chaque transfert.',
  closingInvalidAmountError: 'Montant invalide pour « {{name}} ».',
  closingErrorFallback: 'Impossible de clôturer cette période pour le moment.',
  closingStep1Label: '1. Bilan',
  closingStep2Label: '2. Surplus',
  closingStep3Label: '3. Mois suivant',
  closingTitle: 'Clôturer {{period}}',
  closingNavAria: 'Étapes de clôture du mois',
  closingEnvelopesKept: 'Enveloppes tenues',
  closingNetSavings: 'Économies nettes',
  closingSavingsRate: 'Taux d’épargne',
  closingNoVariableEnvelopes:
    'Aucune enveloppe variable sur cette période. Vous pouvez passer directement aux étapes suivantes.',
  closingEnvelopesSummaryHeading: 'Bilan des enveloppes',
  closingStatusKept: 'Tenue',
  closingStatusExceeded: 'Dépassée',
  closingNextButton: 'Suivant',
  closingNoSurplus: 'Aucun surplus positif à répartir sur ce cycle.',
  closingSurplusRolledOver: 'Reporté',
  closingSurplusSaved: 'Épargné',
  closingSurplusReset: 'Remis à 0',
  closingAssignSurplusLegend: 'Affecter le surplus de {{name}}',
  closingActionRollover: 'Reporter',
  closingActionSave: 'Épargner',
  closingActionReset: 'Remettre à 0',
  closingCreateGoalHint: 'Créez un objectif dans l’onglet Épargne pour activer le transfert.',
  closingTargetGoalLabel: 'Objectif cible pour {{name}}',
  closingPrevButton: 'Précédent',
  closingNextMonthPreview: 'Aperçu {{month}}',
  closingRemainingToAllocate: 'Restant à répartir : {{amount}}',
  closingNextMonthFlows: 'Revenus {{income}} · Dépenses & Enveloppes {{outflows}}',
  closingNoCarryover: 'Aucun poste récurrent ou enveloppe à reconduire automatiquement.',
  closingRolledOverTag: '+ {{amount}} reporté',
  closingRecurringTag: 'Reconduit',
  closingAmountForAria: 'Montant pour {{name}}',
  closingSubmitting: 'Clôture...',
  closingConfirmButton: 'Clôturer et ouvrir {{month}}',

  // WhatIfSimulatorSheet
  whatIfDefaultLabel: 'Achat simulé',
  whatIfNoEnvelopeError: 'Aucune enveloppe variable disponible.',
  whatIfSaveError: 'Erreur lors de l’enregistrement.',
  whatIfFeasibleCompatible: '🟢 Compatible avec votre budget',
  whatIfFeasibleTight: '🟠 Budget serré',
  whatIfFeasibleRisk: '🔴 Risque de dépassement / découvert',
  whatIfTitle: 'Simulateur « Et si… ? »',
  whatIfCloseAria: 'Fermer',
  whatIfInstallmentsSummary: 'Soit {{monthly}} € / mois pendant {{count}} mois',
  whatIfTypeOneTime: 'Ponctuel',
  whatIfTypeRecurring: 'Mensuel',
  whatIfTypeInstallments: 'En Nx',
  whatIfRemainingToLive: 'Reste à vivre',
  whatIfDailyBudget: 'Budget / jour',
  whatIfProjectedEndBalancePrefix: 'Solde fin de cycle projeté après achat :',
  whatIfLabelPlaceholder: 'Nom de l\'achat ou projet...',
  whatIfTargetEnvelopeLabel: 'Enveloppe cible',
  whatIfSaving: 'Enregistrement...',
  whatIfSaveRealButton: 'Enregistrer réellement',
  whatIfScenariosTitle: 'Scénarios rapides (tendances annuelles)',
  whatIfScenarioIncomeDrop: 'Baisse revenus −15 %',
  whatIfScenarioSeasonalPeak: 'Mois saisonnier',
  whatIfScenarioSavingsBoost: 'Boost épargne',

  // WrappedModal
  wrappedTitle: 'Eparnio Wrapped',
  wrappedCloseAria: 'Fermer',
  wrappedLoading: 'Préparation de votre rétrospective {{year}}...',
  wrappedEmptyTitle: 'Aucune donnée pour {{year}}',
  wrappedEmptyDesc:
    'Sélectionnez une autre année ou commencez à saisir vos budgets mensuels.',
  wrappedSlide1Title: '{{year}} en un coup d’œil',
  wrappedIncome: 'Revenus',
  wrappedFixed: 'Fixes',
  wrappedVariable: 'Variables',
  wrappedSavings: 'Épargne',
  wrappedSlide2Title: 'Votre épargne {{year}}',
  wrappedSavingsRatePrefix: 'Soit un taux d’épargne annuel de',
  wrappedCurrentNetWorth: 'Patrimoine Net actuel',
  wrappedSlide3Title: 'Vos enveloppes phares',
  wrappedNoVariableExpenses: 'Aucune dépense variable enregistrée.',
  wrappedSlide4Title: 'Vos records {{year}}',
  wrappedBestMonth: 'Mois le plus économe',
  wrappedZeroBasedScore: 'Score Budget Base Zéro',
  wrappedZeroBasedScoreValue: '{{score}} / {{total}} mois à l’équilibre (0 €)',
  wrappedSlide5Title: 'Bravo pour {{year}} !',
  wrappedTrackedMonths: '{{budgetName}} • {{count}} mois suivis',
  wrappedPrevAria: 'Slide précédent',
  wrappedPrevButton: 'Précédent',
  wrappedNextAria: 'Slide suivant',
  wrappedNextButton: 'Suivant',

  // ExportActionsCard
  exportDefaultTitle: 'Exports & Souveraineté des données',
  exportDefaultSubtitle:
    'Vos données vous appartiennent : exportez-les à tout moment en 1 clic, sans frais ni verrouillage.',
  exportFileDownloaded: 'Fichier téléchargé : {{filename}}',
  exportErrorFallback: 'Impossible de générer cet export pour le moment.',
  exportCsvReady: 'Export CSV prêt.',
  exportCsvBusy: 'Préparation du CSV…',
  exportCsvButton: 'Exporter en CSV (Excel)',
  exportPdfReady: 'Bilan PDF prêt.',
  exportPdfBusy: 'Génération du PDF…',
  exportPdfButton: 'Télécharger le bilan PDF',
  exportAnnualPdfReady: 'Bilan annuel PDF prêt.',
  exportAnnualPdfBusy: 'Génération du bilan annuel…',
  exportAnnualPdfButton: 'Télécharger le bilan annuel PDF',
  exportJsonReady: 'Sauvegarde JSON prête.',
  exportJsonBusy: 'Téléchargement JSON…',
  exportJsonButton: 'Sauvegarde complète (.json)',
  exportImportJsonButton: 'Importer / Restaurer une sauvegarde (.json)',

  // JsonImportSheet
  jsonImportMaxSizeError: 'Le fichier dépasse la taille maximale autorisée (10 Mo).',
  jsonImportInvalidJsonError:
    'Fichier JSON invalide ou corrompu. Vérifiez le fichier sélectionné.',
  jsonImportMissingSchemaError:
    'Ce fichier ne semble pas être une sauvegarde Eparnio valide (champ schemaVersion manquant).',
  jsonImportRestoredSuffix: '{{name}} (Restauré)',
  jsonImportReadError: 'Impossible de lire ou valider cette sauvegarde JSON.',
  jsonImportRestoreError: 'La restauration de la sauvegarde a échoué.',
  jsonImportTitle: 'Restaurer une sauvegarde (.json)',
  jsonImportStep1: 'Étape 1/3 · Sélectionnez votre fichier de sauvegarde',
  jsonImportStep2: 'Étape 2/3 · Vérifiez l’aperçu et choisissez le mode',
  jsonImportStep3: 'Étape 3/3 · Restauration terminée',
  jsonImportAnalyzing: 'Analyse du fichier en cours…',
  jsonImportChooseFile: 'Choisir un fichier .json',
  jsonImportFileHint: 'Sauvegarde Eparnio v1 ou v2 (max 10 Mo)',
  jsonImportFileLabel: 'Fichier : {{fileName}}',
  jsonImportStatMonths: 'Mois',
  jsonImportStatEnvelopes: 'Postes / Enveloppes',
  jsonImportStatTransactions: 'Transactions',
  jsonImportStatSavingsNetWorth: 'Épargne & Patrimoine',
  jsonImportCustomNameLabel: 'Nom de l’espace restauré (optionnel)',
  jsonImportModeAria: 'Mode de restauration',
  jsonImportModeCreateTitle: 'Créer un nouvel espace budgétaire',
  jsonImportRecommendedBadge: 'Recommandé',
  jsonImportModeCreateDesc: 'Sans risque : vos budgets actuels restent intacts.',
  jsonImportModeReplaceTitle: 'Remplacer l’espace actuel ({{name}})',
  jsonImportModeReplaceDesc: 'Écrase toutes les données existantes de cet espace.',
  jsonImportReplaceWarning:
    'Attention : cette action remplace définitivement tous les mois, enveloppes, transactions, objectifs et comptes patrimoniaux de « {{name}} ».',
  jsonImportReplaceConfirmCheckbox: 'Je confirme vouloir remplacer l’espace actuel',
  jsonImportChangeFileButton: 'Changer de fichier',
  jsonImportRestoring: 'Restauration…',
  jsonImportRestoreNowButton: 'Restaurer maintenant',
  jsonImportSuccessTitle: 'Sauvegarde restaurée !',
  jsonImportSuccessDesc:
    'L’espace « {{name}} » est prêt ({{periods}} mois, {{envelopes}} postes, {{transactions}} transactions).',
  jsonImportGoToBudgetButton: 'Accéder au budget'
};

export const budgetToolsSearchClosingAndExportEn: Record<keyof typeof budgetToolsSearchClosingAndExportFr, string> = {
  // GlobalSearchModal
  searchFilterAll: 'All',
  searchFilterVariable: 'Variable expenses',
  searchFilterFixed: 'Fixed expenses',
  searchFilterIncome: 'Income',
  searchFilterNotes: 'Notes',
  searchMonth1: 'January',
  searchMonth2: 'February',
  searchMonth3: 'March',
  searchMonth4: 'April',
  searchMonth5: 'May',
  searchMonth6: 'June',
  searchMonth7: 'July',
  searchMonth8: 'August',
  searchMonth9: 'September',
  searchMonth10: 'October',
  searchMonth11: 'November',
  searchMonth12: 'December',
  searchMonthFallback: 'Month {{month}}',
  searchErrorFallback: 'Unable to perform search right now.',
  searchDialogAria: 'Global budget search',
  searchCloseAria: 'Close search',
  searchInputPlaceholder: 'Search a label, note, or amount...',
  searchInputAria: 'Search a label, note, or amount',
  searchClearAria: 'Clear search',
  searchFiltersButton: 'Filters',
  searchPresetMonth: 'This month',
  searchPreset3Months: '3 months',
  searchPresetYear: 'This year',
  searchResetFilters: 'Reset',
  searchDateFromAria: 'Start date',
  searchDateToAria: 'End date',
  searchMinAmountPlaceholder: 'Min €',
  searchMinAmountAria: 'Minimum amount',
  searchMaxAmountPlaceholder: 'Max €',
  searchMaxAmountAria: 'Maximum amount',
  searchTagPlaceholder: '#tag',
  searchTagAria: 'Filter by tag',
  searchLoading: 'Searching...',
  searchRecentHeading: 'Recent searches',
  searchEmptyPromptTitle: 'Find any transaction across all your months',
  searchEmptyPromptDesc:
    'Type a keyword ("warranty", "EDF"), a note, or an amount ("49.90").',
  searchNoResultsTitle: 'No results found',
  searchNoResultsDesc: 'Try another keyword or change filters.',
  searchResultSingular: '{{count}} result',
  searchResultPlural: '{{count}} results',
  searchTotalLabel: 'Total: {{amount}}',
  searchQuickActionsHeading: 'Quick actions',
  searchMatchingActionsHeading: 'Actions & Tools',
  searchShortcutHint: '⌘K',
  paletteAddExpenseTitle: 'Add an expense',
  paletteAddExpenseDesc: 'Quick thumb entry',
  paletteAddIncomeTitle: 'Add an income',
  paletteAddIncomeDesc: 'Salary, bonus or monthly contribution',
  paletteAddEnvelopeTitle: 'Add an envelope',
  paletteAddEnvelopeDesc: 'New variable spending category',
  paletteAddFixedChargeTitle: 'Add a fixed expense',
  paletteAddFixedChargeDesc: 'Rent, subscription or loan payment',
  paletteAddGoalTitle: 'Create a savings goal',
  paletteAddGoalDesc: 'Project, travel or emergency fund',
  paletteTogglePrivacyTitle: 'Toggle privacy mode',
  paletteTogglePrivacyDesc: 'Hide or show amounts on screen',
  paletteSwitchBudgetTitle: 'Switch budget space',
  paletteSwitchBudgetDesc: 'Switch between Personal and Shared budgets',
  paletteShareBudgetTitle: 'Share / Manage this space',
  paletteShareBudgetDesc: 'Members, invite link and budget settings',
  paletteActivityFeedTitle: 'View activity feed',
  paletteActivityFeedDesc: 'Latest shared budget updates',
  paletteExportAnnualPdfTitle: 'Export annual PDF report',
  paletteExportAnnualPdfDesc: 'Full-year financial summary',
  paletteExportJsonTitle: 'Full backup (JSON)',
  paletteExportJsonDesc: 'Export all your budget data',
  paletteOpenProfileTitle: 'Profile & preferences',
  paletteOpenProfileDesc: 'Theme, language, payday and security',
  paletteWhatIfTitle: 'What-If Simulator',
  paletteWhatIfDesc: 'Simulate an expense or change',
  palettePredictionsTitle: 'Predictions & Calibration',
  palettePredictionsDesc: 'End-of-month landing, Base Zero calibration & variable income',
  paletteExportPdfTitle: 'Export PDF report',
  paletteExportPdfDesc: 'Download the period report',
  paletteExportCsvTitle: 'Export to CSV',
  paletteExportCsvDesc: 'Monthly transactions spreadsheet',
  paletteImportCsvTitle: 'Import CSV statement',
  paletteImportCsvDesc: 'Import bank transactions',
  paletteMonthClosingTitle: 'Close month',
  paletteMonthClosingDesc: 'End-of-period summary & rollover',
  paletteCalculatorTitle: '50/50 & Prorata Calculator',
  paletteCalculatorDesc: 'Split shared budget contributions',
  paletteWrappedTitle: 'Annual Wrapped',
  paletteWrappedDesc: 'View your year in review',
  paletteNavCalendarTitle: 'Open calendar',
  paletteNavCalendarDesc: 'Daily due dates & expenses',
  paletteNavPatrimoineTitle: 'Open net worth',
  paletteNavPatrimoineDesc: 'Accounts, savings & net worth',

  // MonthClosingWizard
  closingSelectGoalError: 'Please select a savings goal for "{{name}}".',
  closingSelectGoalAllError: 'Please choose a savings goal for each transfer.',
  closingInvalidAmountError: 'Invalid amount for "{{name}}".',
  closingErrorFallback: 'Unable to close this period right now.',
  closingStep1Label: '1. Summary',
  closingStep2Label: '2. Surplus',
  closingStep3Label: '3. Next month',
  closingTitle: 'Close {{period}}',
  closingNavAria: 'Month closing steps',
  closingEnvelopesKept: 'Envelopes on track',
  closingNetSavings: 'Net savings',
  closingSavingsRate: 'Savings rate',
  closingNoVariableEnvelopes:
    'No variable envelopes in this period. You can proceed directly to the next steps.',
  closingEnvelopesSummaryHeading: 'Envelopes summary',
  closingStatusKept: 'On track',
  closingStatusExceeded: 'Exceeded',
  closingNextButton: 'Next',
  closingNoSurplus: 'No positive surplus to allocate for this cycle.',
  closingSurplusRolledOver: 'Rolled over',
  closingSurplusSaved: 'Saved',
  closingSurplusReset: 'Reset to 0',
  closingAssignSurplusLegend: 'Assign surplus for {{name}}',
  closingActionRollover: 'Roll over',
  closingActionSave: 'Save',
  closingActionReset: 'Reset to 0',
  closingCreateGoalHint: 'Create a goal in the Savings tab to enable transfers.',
  closingTargetGoalLabel: 'Target goal for {{name}}',
  closingPrevButton: 'Previous',
  closingNextMonthPreview: 'Preview {{month}}',
  closingRemainingToAllocate: 'Remaining to assign: {{amount}}',
  closingNextMonthFlows: 'Income {{income}} · Expenses & Envelopes {{outflows}}',
  closingNoCarryover: 'No recurring items or envelopes to carry over automatically.',
  closingRolledOverTag: '+ {{amount}} rolled over',
  closingRecurringTag: 'Carried over',
  closingAmountForAria: 'Amount for {{name}}',
  closingSubmitting: 'Closing...',
  closingConfirmButton: 'Close and open {{month}}',

  // WhatIfSimulatorSheet
  whatIfDefaultLabel: 'Simulated purchase',
  whatIfNoEnvelopeError: 'No variable envelope available.',
  whatIfSaveError: 'Error while saving.',
  whatIfFeasibleCompatible: '🟢 Compatible with your budget',
  whatIfFeasibleTight: '🟠 Tight budget',
  whatIfFeasibleRisk: '🔴 Risk of overspend / overdraft',
  whatIfTitle: '"What if…?" Simulator',
  whatIfCloseAria: 'Close',
  whatIfInstallmentsSummary: 'That is {{monthly}} € / month for {{count}} months',
  whatIfTypeOneTime: 'One-time',
  whatIfTypeRecurring: 'Monthly',
  whatIfTypeInstallments: 'In Nx',
  whatIfRemainingToLive: 'Remaining to live',
  whatIfDailyBudget: 'Budget / day',
  whatIfProjectedEndBalancePrefix: 'Projected end-of-cycle balance after purchase:',
  whatIfLabelPlaceholder: 'Purchase or project name...',
  whatIfTargetEnvelopeLabel: 'Target envelope',
  whatIfSaving: 'Saving...',
  whatIfSaveRealButton: 'Save for real',
  whatIfScenariosTitle: 'Quick scenarios (annual trends)',
  whatIfScenarioIncomeDrop: 'Income drop −15%',
  whatIfScenarioSeasonalPeak: 'Seasonal month',
  whatIfScenarioSavingsBoost: 'Savings boost',

  // WrappedModal
  wrappedTitle: 'Eparnio Wrapped',
  wrappedCloseAria: 'Close',
  wrappedLoading: 'Preparing your {{year}} recap...',
  wrappedEmptyTitle: 'No data for {{year}}',
  wrappedEmptyDesc: 'Select another year or start tracking your monthly budgets.',
  wrappedSlide1Title: '{{year}} at a glance',
  wrappedIncome: 'Income',
  wrappedFixed: 'Fixed',
  wrappedVariable: 'Variable',
  wrappedSavings: 'Savings',
  wrappedSlide2Title: 'Your {{year}} savings',
  wrappedSavingsRatePrefix: 'An annual savings rate of',
  wrappedCurrentNetWorth: 'Current Net Worth',
  wrappedSlide3Title: 'Your top envelopes',
  wrappedNoVariableExpenses: 'No variable expenses recorded.',
  wrappedSlide4Title: 'Your {{year}} records',
  wrappedBestMonth: 'Most frugal month',
  wrappedZeroBasedScore: 'Zero-Based Budget Score',
  wrappedZeroBasedScoreValue: '{{score}} / {{total}} balanced months (0 €)',
  wrappedSlide5Title: 'Well done for {{year}}!',
  wrappedTrackedMonths: '{{budgetName}} • {{count}} months tracked',
  wrappedPrevAria: 'Previous slide',
  wrappedPrevButton: 'Previous',
  wrappedNextAria: 'Next slide',
  wrappedNextButton: 'Next',

  // ExportActionsCard
  exportDefaultTitle: 'Exports & Data Sovereignty',
  exportDefaultSubtitle:
    'Your data belongs to you: export it anytime in 1 click, free and without lock-in.',
  exportFileDownloaded: 'File downloaded: {{filename}}',
  exportErrorFallback: 'Unable to generate this export right now.',
  exportCsvReady: 'CSV export ready.',
  exportCsvBusy: 'Preparing CSV…',
  exportCsvButton: 'Export as CSV (Excel)',
  exportPdfReady: 'PDF report ready.',
  exportPdfBusy: 'Generating PDF…',
  exportPdfButton: 'Download PDF report',
  exportAnnualPdfReady: 'Annual PDF report ready.',
  exportAnnualPdfBusy: 'Generating annual PDF…',
  exportAnnualPdfButton: 'Download annual PDF report',
  exportJsonReady: 'JSON backup ready.',
  exportJsonBusy: 'Downloading JSON…',
  exportJsonButton: 'Full backup (.json)',
  exportImportJsonButton: 'Import / Restore a backup (.json)',

  // JsonImportSheet
  jsonImportMaxSizeError: 'File exceeds the maximum allowed size (10 MB).',
  jsonImportInvalidJsonError:
    'Invalid or corrupted JSON file. Please check the selected file.',
  jsonImportMissingSchemaError:
    'This file does not appear to be a valid Eparnio backup (missing schemaVersion field).',
  jsonImportRestoredSuffix: '{{name}} (Restored)',
  jsonImportReadError: 'Unable to read or validate this JSON backup.',
  jsonImportRestoreError: 'Restoring the backup failed.',
  jsonImportTitle: 'Restore a backup (.json)',
  jsonImportStep1: 'Step 1/3 · Select your backup file',
  jsonImportStep2: 'Step 2/3 · Review preview and choose mode',
  jsonImportStep3: 'Step 3/3 · Restore complete',
  jsonImportAnalyzing: 'Analyzing file…',
  jsonImportChooseFile: 'Choose a .json file',
  jsonImportFileHint: 'Eparnio v1 or v2 backup (max 10 MB)',
  jsonImportFileLabel: 'File: {{fileName}}',
  jsonImportStatMonths: 'Months',
  jsonImportStatEnvelopes: 'Items / Envelopes',
  jsonImportStatTransactions: 'Transactions',
  jsonImportStatSavingsNetWorth: 'Savings & Net Worth',
  jsonImportCustomNameLabel: 'Restored space name (optional)',
  jsonImportModeAria: 'Restore mode',
  jsonImportModeCreateTitle: 'Create a new budget space',
  jsonImportRecommendedBadge: 'Recommended',
  jsonImportModeCreateDesc: 'Risk-free: your current budgets remain untouched.',
  jsonImportModeReplaceTitle: 'Replace current space ({{name}})',
  jsonImportModeReplaceDesc: 'Overwrites all existing data in this space.',
  jsonImportReplaceWarning:
    'Warning: this action permanently replaces all months, envelopes, transactions, goals, and asset accounts of "{{name}}".',
  jsonImportReplaceConfirmCheckbox: 'I confirm I want to replace the current space',
  jsonImportChangeFileButton: 'Change file',
  jsonImportRestoring: 'Restoring…',
  jsonImportRestoreNowButton: 'Restore now',
  jsonImportSuccessTitle: 'Backup restored!',
  jsonImportSuccessDesc:
    'Space "{{name}}" is ready ({{periods}} months, {{envelopes}} items, {{transactions}} transactions).',
  jsonImportGoToBudgetButton: 'Go to budget',
};

```

---

## `frontend/src/locales/domains/budgetTools/toolsAndReconcile.ts`

```ts
export const budgetToolsToolsAndReconcileFr = {
  // BudgetToolsSheet (Outils & Bilans)
  budgetToolsBtn: 'Outils & Bilans',
  budgetToolsTitle: 'Outils & Bilans',
  budgetToolsSubtitle: 'Simulateurs, bilans de période et import/export de vos données.',
  budgetToolsSectionSimulate: 'Simuler & Comparer',
  budgetToolsSectionReports: 'Bilans & Clôture',
  budgetToolsSectionData: 'Données & Import / Export',
  budgetToolsWhatIfTitle: 'Simulateur « Et si… ? »',
  budgetToolsWhatIfDesc: 'Testez l’impact d’un achat ou d’un crédit sur votre budget',
  budgetToolsComparatorTitle: 'Comparateur de mois',
  budgetToolsComparatorDesc: 'Comparez vos revenus et dépenses entre deux périodes',
  budgetToolsReconcileTitle: 'Vérifier mon solde',
  budgetToolsReconcileDesc: 'Comparez votre solde bancaire réel et pointez les écarts en 1 tap',
  budgetToolsWeeklyTitle: 'Bilan hebdomadaire',
  budgetToolsWeeklyDesc: 'Résumé de votre semaine et tendance de dépenses',
  budgetToolsWrappedTitle: 'Bilan annuel (Wrapped)',
  budgetToolsWrappedDesc: 'Rétrospective interactive de votre année financière',
  budgetToolsClosingTitle: 'Clôture du mois',
  budgetToolsClosingDesc: 'Affectez vos surplus et préparez la période suivante',
  budgetToolsClosingClosedDesc: 'Période clôturée — consultez ou rouvrez le bilan',
  budgetToolsCsvImportTitle: 'Importer un relevé CSV',
  budgetToolsCsvImportDesc: 'Importez rapidement des opérations bancaires',
  budgetToolsExportCsv: 'Exporter CSV',
  budgetToolsExportPdf: 'PDF du mois',
  budgetToolsExportAnnualPdf: 'PDF annuel',
  budgetToolsExportJson: 'Sauvegarde JSON',

  // ReconcileBalanceSheet (Étape 180 — Rapprochement bancaire guidé)
  reconcileGuidedTitle: 'Vérifier mon solde',
  reconcileSubtitle:
    'Saisissez le solde affiché par votre banque pour repérer un oubli, une charge non pointée ou un doublon.',
  reconcileEstimatedLabel: 'Solde estimé Eparnio',
  reconcileLastVerified: 'Dernière vérification : {{date}}',
  reconcileOpeningBalanceToggle: 'Solde de départ du mois (optionnel)',
  reconcileOpeningBalanceLabel: 'Solde en banque au début de la période (€)',
  reconcileActualBalanceLabel: 'Solde réel affiché par votre banque',
  reconcileActualBalancePlaceholder: 'Ex : 1 245,50',
  reconcileAlignedTitle: 'Comptes alignés !',
  reconcileAlignedDesc: 'Votre solde estimé Eparnio correspond exactement à votre banque.',
  reconcileGapNegativeTitle: 'Écart détecté (banque inférieure)',
  reconcileGapNegativeDesc:
    'Il manque {{amount}} en banque par rapport à Eparnio : vérifiez une charge fixe non pointée ou une dépense oubliée.',
  reconcileGapPositiveTitle: 'Écart détecté (banque supérieure)',
  reconcileGapPositiveDesc:
    'Vous avez {{amount}} de plus en banque : vérifiez un revenu non pointé, un paiement carte en attente ou un doublon.',
  reconcileAddMissingExpenseCta: 'Saisir une dépense de {{amount}}',
  reconcileMatchesTitle: 'Pistes probables',
  reconcileMatchRecentTxHint: 'Dépense récente du même montant (doublon ou débit en attente)',
  reconcileMatchUnpaidHint: 'Opération non pointée correspondant exactement à l’écart',
  reconcileCheckOffCta: 'Pointer',
  reconcileUnpaidTitle: 'Opérations non pointées',
  reconcileNoUnpaidItems: 'Tous vos revenus et charges fixes de la période sont déjà pointés.',
  reconcilePillarIncome: 'Revenu à pointer',
  reconcilePillarFixed: 'Charge fixe à pointer',
  reconcileCheckOffAria: 'Pointer {{name}}',
  reconcileSaveBalanceCta: 'Mettre à jour mon solde en compte ({{amount}})',
  reconcileSavingBalance: 'Mise à jour…',
  reconcileSaveBalanceError: 'Impossible de mettre à jour le solde du compte.',

  // BalanceReconcileSheet
  reconcileInvalidBalanceError: 'Veuillez saisir un solde bancaire valide.',
  reconcileErrorFallback: 'Erreur lors de la réconciliation',
  reconcileTitle: 'Réconcilier mon solde bancaire',
  reconcileTheoreticalLabel: 'Solde théorique Eparnio (Reste à vivre)',
  reconcileBankBalanceLabel: 'Solde réel affiché sur votre banque (€)',
  reconcileBankBalancePlaceholder: 'Ex: 1240,50',
  reconcileBankBalanceAria: 'Solde bancaire réel',
  reconcileCalculating: 'Calcul en cours...',
  reconcileCompareButton: 'Comparer les soldes',
  reconcileDifferenceLabel: 'Écart détecté',
  reconcileStatusBalanced:
    'Votre budget Eparnio est parfaitement aligné avec votre compte bancaire.',
  reconcileStatusUnder:
    'Votre solde bancaire est inférieur de {{amount}} au théorique (dépense oubliée probable).',
  reconcileStatusOver:
    'Votre solde bancaire est supérieur de {{amount}} au théorique (revenu non saisi ou charge non débitée).',

  // BudgetSettingsSheet
  settingsNameRequiredError: 'Veuillez saisir un nom pour cet espace budget.',
  settingsStartDayRangeError: 'Le jour de début de cycle doit être compris entre 1 et 31.',
  settingsSaveError: 'Impossible d’enregistrer cet espace budgétaire.',
  settingsDeleteError: 'Impossible de supprimer cet espace budgétaire.',
  settingsInviteError: 'Impossible de générer un lien d’invitation.',
  settingsMemberRoleError: 'Impossible de modifier le rôle du membre.',
  settingsRemoveMemberError: 'Impossible de retirer ce membre de l’espace.',
  settingsTitleCreate: 'Nouvel espace budget',
  settingsTitleEdit: 'Paramètres de l’espace',
  settingsTabsAria: 'Sections des paramètres de l’espace',
  settingsTabGeneral: 'Général',
  settingsTabMembers: 'Membres',
  settingsTabData: 'Données',
  settingsSpaceNameLabel: 'Nom de l’espace',
  settingsSpaceNamePlaceholder: 'Ex. Budget Couple, Vacances...',
  settingsSpaceTypeLegend: 'Type d’espace',
  settingsTypePersonal: 'Personnel',
  settingsTypeShared: 'Partagé',
  settingsStartDayLabel: 'Jour de début du cycle (1 à 31)',
  settingsValidating: 'Validation...',
  settingsCreateSpaceButton: 'Créer l’espace',
  settingsSaveChangesButton: 'Enregistrer les modifications',
  settingsSmartToolsHeading: 'Outils intelligents',
  settingsTemplatesTitle: 'Scénarios de budget',
  settingsTemplatesSubtitle: 'Mois Normal, Mois Serré, Vacances',
  settingsPayeeRulesTitle: 'Règles d’auto-catégorisation',
  settingsPayeeRulesSubtitle: 'Tri automatique des imports CSV & saisie',
  settingsApplePayTitle: 'Apple Pay & Raccourcis',
  settingsApplePaySubtitle: 'Saisie express via Raccourcis iOS / Partage',
  settingsCalculatorTitle: 'Calculateur 50/50 & Prorata',
  settingsCalculatorSubtitle: 'Répartir équitablement les apports',
  settingsCreateNewSpaceButton: 'Créer un nouvel espace budget',
  settingsConfirmDeletePrompt: 'Supprimer définitivement « {{name}} » ?',
  settingsCancel: 'Annuler',
  settingsConfirmDeleteButton: 'Confirmer la suppression',
  settingsDeleteSpaceButton: 'Supprimer cet espace',
  settingsCyclePreview: 'Votre mois budgétaire ira du {{start}} au {{end}}.',
  settingsCyclePreviewFullMonth: 'Votre mois budgétaire suit le mois calendaire (du 1er au dernier jour).',
  settingsCycleBadge: 'Cycle du {{start}} au {{end}}',
  settingsCycleBadgeFullMonth: 'Cycle mensuel (1er)',
  settingsMembersCountOne: '1 membre',
  settingsMembersCountMany: '{{count}} membres',
  settingsDangerZoneHeading: 'Zone de danger',
  settingsDangerZoneHint: 'La suppression efface définitivement cet espace, ses enveloppes et son historique.',
  settingsQuickStartDayFirst: '1er',
  exportReportsHeading: 'Rapports & Exports',
  exportBackupHeading: 'Sauvegarde & Restauration',
};

export const budgetToolsToolsAndReconcileEn: Record<keyof typeof budgetToolsToolsAndReconcileFr, string> = {
  // BudgetToolsSheet (Tools & Reports)
  budgetToolsBtn: 'Tools & Reports',
  budgetToolsTitle: 'Tools & Reports',
  budgetToolsSubtitle: 'Simulators, period reports, and data import/export.',
  budgetToolsSectionSimulate: 'Simulate & Compare',
  budgetToolsSectionReports: 'Reports & Closing',
  budgetToolsSectionData: 'Data & Import / Export',
  budgetToolsWhatIfTitle: '“What if…?” Simulator',
  budgetToolsWhatIfDesc: 'Preview the impact of a purchase or loan on your budget',
  budgetToolsComparatorTitle: 'Month Comparator',
  budgetToolsComparatorDesc: 'Compare income and spending between two periods',
  budgetToolsReconcileTitle: 'Check my balance',
  budgetToolsReconcileDesc: 'Compare your real bank balance and check off gaps in 1 tap',
  budgetToolsWeeklyTitle: 'Weekly Digest',
  budgetToolsWeeklyDesc: 'Summary of your week and spending pace',
  budgetToolsWrappedTitle: 'Annual Wrapped',
  budgetToolsWrappedDesc: 'Interactive recap of your financial year',
  budgetToolsClosingTitle: 'Month Closing',
  budgetToolsClosingDesc: 'Allocate surpluses and roll over to next period',
  budgetToolsClosingClosedDesc: 'Period closed — review or reopen closing summary',
  budgetToolsCsvImportTitle: 'Import CSV Statement',
  budgetToolsCsvImportDesc: 'Quickly import bank transactions from a CSV file',
  budgetToolsExportCsv: 'Export CSV',
  budgetToolsExportPdf: 'Monthly PDF',
  budgetToolsExportAnnualPdf: 'Annual PDF',
  budgetToolsExportJson: 'JSON Backup',

  // ReconcileBalanceSheet (Step 180 — Guided bank reconciliation)
  reconcileGuidedTitle: 'Check my balance',
  reconcileSubtitle:
    'Enter the balance shown by your bank to spot a missing expense, unchecked bill, or duplicate.',
  reconcileEstimatedLabel: 'Eparnio estimated balance',
  reconcileLastVerified: 'Last verified: {{date}}',
  reconcileOpeningBalanceToggle: 'Starting balance for the month (optional)',
  reconcileOpeningBalanceLabel: 'Bank balance at start of period (€)',
  reconcileActualBalanceLabel: 'Actual balance shown by your bank',
  reconcileActualBalancePlaceholder: 'E.g. 1245.50',
  reconcileAlignedTitle: 'Accounts aligned!',
  reconcileAlignedDesc: 'Your Eparnio estimated balance matches your bank account exactly.',
  reconcileGapNegativeTitle: 'Gap detected (bank lower)',
  reconcileGapNegativeDesc:
    'Your bank is {{amount}} lower than Eparnio: check for an unchecked fixed bill or a missing expense.',
  reconcileGapPositiveTitle: 'Gap detected (bank higher)',
  reconcileGapPositiveDesc:
    'Your bank is {{amount}} higher than Eparnio: check for an unchecked income, pending card debit, or duplicate.',
  reconcileAddMissingExpenseCta: 'Add a {{amount}} expense',
  reconcileMatchesTitle: 'Likely matches',
  reconcileMatchRecentTxHint: 'Recent expense with the exact same amount (duplicate or pending debit)',
  reconcileMatchUnpaidHint: 'Unchecked item matching the exact gap',
  reconcileCheckOffCta: 'Check off',
  reconcileUnpaidTitle: 'Unchecked items',
  reconcileNoUnpaidItems: 'All incomes and fixed charges for this period are already checked off.',
  reconcilePillarIncome: 'Unchecked income',
  reconcilePillarFixed: 'Unchecked fixed bill',
  reconcileCheckOffAria: 'Check off {{name}}',
  reconcileSaveBalanceCta: 'Update my account balance ({{amount}})',
  reconcileSavingBalance: 'Updating…',
  reconcileSaveBalanceError: 'Unable to update the account balance.',

  // BalanceReconcileSheet
  reconcileInvalidBalanceError: 'Please enter a valid bank balance.',
  reconcileErrorFallback: 'Error during reconciliation',
  reconcileTitle: 'Reconcile my bank balance',
  reconcileTheoreticalLabel: 'Eparnio theoretical balance (Remaining to live)',
  reconcileBankBalanceLabel: 'Actual balance shown by your bank (€)',
  reconcileBankBalancePlaceholder: 'E.g. 1240.50',
  reconcileBankBalanceAria: 'Actual bank balance',
  reconcileCalculating: 'Calculating...',
  reconcileCompareButton: 'Compare balances',
  reconcileDifferenceLabel: 'Detected difference',
  reconcileStatusBalanced:
    'Your Eparnio budget is perfectly aligned with your bank account.',
  reconcileStatusUnder:
    'Your bank balance is {{amount}} lower than theoretical (likely a missed expense).',
  reconcileStatusOver:
    'Your bank balance is {{amount}} higher than theoretical (unrecorded income or pending charge).',

  // BudgetSettingsSheet
  settingsNameRequiredError: 'Please enter a name for this budget space.',
  settingsStartDayRangeError: 'The cycle start day must be between 1 and 31.',
  settingsSaveError: 'Unable to save this budget space.',
  settingsDeleteError: 'Unable to delete this budget space.',
  settingsInviteError: 'Unable to generate an invite link.',
  settingsMemberRoleError: 'Unable to update the member role.',
  settingsRemoveMemberError: 'Unable to remove this member from the space.',
  settingsTitleCreate: 'New budget space',
  settingsTitleEdit: 'Space settings',
  settingsTabsAria: 'Space settings sections',
  settingsTabGeneral: 'General',
  settingsTabMembers: 'Members',
  settingsTabData: 'Data',
  settingsSpaceNameLabel: 'Space name',
  settingsSpaceNamePlaceholder: 'E.g. Couple Budget, Holidays...',
  settingsSpaceTypeLegend: 'Space type',
  settingsTypePersonal: 'Personal',
  settingsTypeShared: 'Shared',
  settingsStartDayLabel: 'Cycle start day (1 to 31)',
  settingsValidating: 'Saving...',
  settingsCreateSpaceButton: 'Create space',
  settingsSaveChangesButton: 'Save changes',
  settingsSmartToolsHeading: 'Smart tools',
  settingsTemplatesTitle: 'Budget scenarios',
  settingsTemplatesSubtitle: 'Normal Month, Tight Month, Holidays',
  settingsPayeeRulesTitle: 'Auto-categorization rules',
  settingsPayeeRulesSubtitle: 'Automatic sorting for CSV imports & entry',
  settingsApplePayTitle: 'Apple Pay & Shortcuts',
  settingsApplePaySubtitle: 'Express entry via iOS Shortcuts / Share',
  settingsCalculatorTitle: '50/50 & Prorata Calculator',
  settingsCalculatorSubtitle: 'Split contributions fairly',
  settingsCreateNewSpaceButton: 'Create a new budget space',
  settingsConfirmDeletePrompt: 'Permanently delete "{{name}}"?',
  settingsCancel: 'Cancel',
  settingsConfirmDeleteButton: 'Confirm deletion',
  settingsDeleteSpaceButton: 'Delete this space',
  settingsCyclePreview: 'Your budget month will run from day {{start}} to day {{end}}.',
  settingsCyclePreviewFullMonth: 'Your budget month follows the calendar month (1st to last day).',
  settingsCycleBadge: 'Cycle {{start}}–{{end}}',
  settingsCycleBadgeFullMonth: 'Monthly cycle (1st)',
  settingsMembersCountOne: '1 member',
  settingsMembersCountMany: '{{count}} members',
  settingsDangerZoneHeading: 'Danger zone',
  settingsDangerZoneHint: 'Deleting permanently removes this space, its envelopes, and its history.',
  settingsQuickStartDayFirst: '1st',
  exportReportsHeading: 'Reports & Exports',
  exportBackupHeading: 'Backup & Restore',
};

```

---

## `frontend/src/locales/domains/budgetToolsDomain.ts`

```ts
import {
  budgetToolsAutomationAndRulesEn,
  budgetToolsAutomationAndRulesFr
} from './budgetTools/automationAndRules';
import {
  budgetToolsCalendarAndPatrimoineEn,
  budgetToolsCalendarAndPatrimoineFr
} from './budgetTools/calendarAndPatrimoine';
import {
  budgetToolsSearchClosingAndExportEn,
  budgetToolsSearchClosingAndExportFr
} from './budgetTools/searchClosingAndExport';
import {
  budgetToolsToolsAndReconcileEn,
  budgetToolsToolsAndReconcileFr
} from './budgetTools/toolsAndReconcile';

export const budgetToolsDomainFr = {
  ...budgetToolsCalendarAndPatrimoineFr,
  ...budgetToolsToolsAndReconcileFr,
  ...budgetToolsAutomationAndRulesFr,
  ...budgetToolsSearchClosingAndExportFr
};

export const budgetToolsDomainEn: Record<keyof typeof budgetToolsDomainFr, string> = {
  ...budgetToolsCalendarAndPatrimoineEn,
  ...budgetToolsToolsAndReconcileEn,
  ...budgetToolsAutomationAndRulesEn,
  ...budgetToolsSearchClosingAndExportEn
};

```

---

## `frontend/src/locales/domains/savingsSharedDomain.ts`

```ts
export const savingsSharedDomainFr = {
  // Common
  nameLabel: 'Nom',
  saving: 'Enregistrement...',
  save: 'Enregistrer',
  add: 'Ajouter',
  delete: 'Supprimer',
  cancel: 'Annuler',
  confirmDelete: 'Confirmer la suppression',
  close: 'Fermer',
  me: 'Moi',
  memberFallback: 'Membre {{index}}',
  amountMustBePositive: 'Veuillez saisir un montant supérieur à 0 €.',

  // GoalFormSheet
  goalTargetMustBePositive: 'Veuillez saisir un objectif supérieur à 0 €.',
  goalNameRequired: 'Veuillez saisir un nom d’objectif.',
  goalSaveError: 'Impossible d’enregistrer cet objectif pour le moment.',
  goalDeleteError: 'Impossible de supprimer cet objectif pour le moment.',
  goalFormEditTitle: 'Modifier l’objectif',
  goalFormAddTitle: 'Ajouter un objectif d’épargne',
  goalRemainingToReach: 'Objectif restant à atteindre : {{amount}}',
  goalNamePlaceholder: 'Nom du projet (ex. Voyage Bali)',
  goalInitialSavingsLabel: 'Épargne déjà constituée (optionnel)',
  goalBeforeEparnio: 'Avant Eparnio',
  goalDeadlineLabel: 'Échéance (optionnel)',
  goalNoDeadline: 'Aucune échéance',
  goalLinkedAccountLabel: 'Placé sur le compte (optionnel)',
  goalNoLinkedAccount: 'Aucun compte lié',
  goalSuggestedMonthly: 'Mensualité conseillée : {{amount}} / mois',
  goalNextMilestonePrefix: 'Prochain palier : {{percent}} % · encore ',

  // GoalContributionSheet
  contributionDefaultName: 'Versement {{name}}',
  contributionNameRequired: 'Veuillez saisir un libellé de versement.',
  contributionSaveError: 'Impossible d’enregistrer ce versement pour le moment.',
  contributionDeleteError: 'Impossible de supprimer ce versement pour le moment.',
  contributionEditTitle: 'Modifier le versement',
  contributionAddTitle: 'Ajouter un versement · {{name}}',
  remainingToAllocate: 'Restant à répartir : {{amount}}',
  addEveryMonth: 'Ajouter chaque mois',
  automaticContributionFree: 'Versement automatique · Inclus gratuitement',
  contributedBy: 'Versé par',

  // GoalWithdrawalSheet
  withdrawalOverBalance: 'Nouveau solde de la cagnotte : 0,00 € (dépassement de {{amount}})',
  withdrawalProjectedBalance: 'Nouveau solde de la cagnotte : {{amount}}',
  withdrawalLabelRequired: 'Veuillez saisir un libellé de retrait.',
  withdrawalSaveError: 'Impossible d’enregistrer ce retrait pour le moment.',
  withdrawalDeleteError: 'Impossible de supprimer ce retrait pour le moment.',
  withdrawalEditTitle: 'Modifier le retrait',
  withdrawalAddTitle: 'Utiliser / retirer · {{name}}',
  withdrawalNoImpactNote:
    'Ce retrait déduit la cagnotte sans impacter votre Reste à vivre du mois.',
  withdrawalLabelPlaceholder: 'Ex. Billets d’avion, Révision auto…',
  withdrawalNotesLabel: 'Note (optionnel)',
  withdrawalNotesPlaceholder: 'Précision, facture, contexte…',
  withdrawalUsedBy: 'Utilisé par',
  withdrawAction: 'Retirer',

  // GoalForecastSheet
  forecastTitle: 'Simuler · {{name}}',
  forecastRemainingPrefix: 'Restant :',
  forecastEstimatedDate: "Date estimée d'atteinte",
  forecastInMonths: 'Dans {{count}} mois',
  forecastMonthsSaved: 'Vous gagnez {{count}} mois !',
  forecastRequiredMonthlyPrefix: 'Pour tenir votre échéance :',
  forecastPerMonth: '{{amount}}/mois',
  forecastSimulatedMonthly: 'Versement mensuel simulé',
  forecastDecreaseAria: 'Diminuer le versement simulé de 10 €',
  forecastIncreaseAria: 'Augmenter le versement simulé de 10 €',
  forecastApplyNow: 'Faire un versement maintenant',

  // ActivityFeedSheet
  activityGroupToday: 'Aujourd’hui',
  activityGroupYesterday: 'Hier',
  activityGroupThisWeek: 'Cette semaine',
  activityGroupOlder: 'Plus ancien',
  activityTimeJustNow: 'À l’instant',
  activityTimeMinutesAgo: 'il y a {{count}} min',
  activityTimeHoursAgo: 'il y a {{count}} h',
  activityTimeDaysAgo: 'il y a {{count}} j',
  activityFeedTitle: 'Activité du budget commun',
  activityLoadingAria: 'Chargement de l’activité',
  activityEmptyTitle: 'Aucune activité récente sur ce budget commun',
  activityEmptySubtitle:
    'Les ajouts de dépenses, pointages et rééquilibrages des membres apparaîtront ici.',
  activityLoadingMore: 'Chargement…',
  activityLoadMore: 'Charger plus',

  // ContributionCalculatorSheet
  calculatorSaveError: 'Impossible de calculer et enregistrer la répartition.',
  calculatorTitle: 'Calculateur 50/50 & Prorata',
  calculatorIntroStart: 'Répartissez automatiquement les charges et enveloppes communes de',
  calculatorIntroMiddle: 'pour équilibrer votre Budget Base Zéro à',
  calculatorMethodLegend: 'Méthode de répartition',
  calculatorEqualMode: 'Égalitaire (50/50)',
  calculatorProrataMode: 'Prorata des salaires',
  calculatorTargetLabel: 'Total des besoins communs à couvrir (€)',
  calculatorRecommendedContribution: 'Apport conseillé',
  calculatorMemberIncomeLabel: 'Revenu net mensuel de {{name}} (€)',
  calculatorApplyToPeriod: 'Mettre à jour automatiquement les apports du mois dans Revenus',
  calculatorApplyButton: 'Appliquer cette répartition',

  // InvitePartnerSheet
  inviteInvalidCode: 'Veuillez saisir un code d’invitation valide ou coller le lien reçu.',
  inviteJoinError: 'Impossible de rejoindre cet espace avec ce code.',
  inviteSheetTitle: 'Rejoindre un espace partagé',
  inviteHelperText:
    'Collez le lien complet reçu par SMS/WhatsApp ou tapez directement le code d’invitation de votre partenaire ou colocataire.',
  inviteInputLabel: 'Code ou lien d’invitation',
  inviteInputPlaceholder: 'Ex. AB12CD34 ou https://.../?invite=AB12CD34',
  inviteDetectedCode: 'Code détecté : {{code}}',
  inviteJoining: 'Connexion à l’espace...',
  inviteJoinButton: 'Rejoindre cet espace',

  // MembersList
  roleOwner: 'Propriétaire',
  roleEditor: 'Éditeur',
  roleViewer: 'Lecteur',
  membersSectionAria: 'Membres de l’espace budget',
  membersHeading: 'Membres ({{count}})',
  membersCodeBadge: 'Code : {{code}}',
  membersYouTag: '(Vous)',
  membersIncomeLabel: 'Revenu : {{amount}}',
  membersRoleAria: 'Rôle de {{name}}',
  membersRemoveAria: 'Retirer {{name}}',
  membersRemoveButton: 'Retirer',
  membersRegenerateCode: 'Régénérer le code (révoquer l’ancien lien)',
  membersGenerateInviteLink: 'Générer un lien d’invitation',
  membersLeaveSpace: 'Quitter cet espace partagé',

  // QrCodeModal
  qrModalTitle: 'QR Code d’invitation',
  qrModalIntroPrefix:
    'Faites scanner ce QR Code à votre proche ou transmettez le code ci-dessous pour rejoindre',
  qrSvgAria: 'QR Code d’invitation pour {{name}}',
  qrInviteCodeLabel: 'Code d’invitation : ',
  qrUrlCopied: 'URL d’invitation copiée !',
  qrLinkCopied: 'Lien copié',
  qrCopyFullLink: 'Copier le lien complet',
  qrGenerating: 'Génération...',
  qrRegenerateCode: 'Régénérer un nouveau code',

  // BudgetSwitcher
  shareUrlCopiedFeedback: 'URL d’invitation copiée dans le presse-papiers !',
  shareUrlReadyFeedback: 'Lien d’invitation prêt : {{url}}',
  shareSmsBody: 'Rejoins mon espace budget "{{name}}" sur Eparnio : {{url}}',
  shareSmsFeedback: 'Invitation SMS préparée ({{name}}).',
  shareQrFeedback: 'Code espace {{code}} : QR Code disponible au partage.',
  shareRegeneratedFeedback: 'Nouveau code généré : {{code}}. L’ancien lien a été révoqué.',
  shareBudgetAria: 'Partager {{name}}',
  shareModalTitle: 'Partagez votre espace Eparnio avec vos proches !',
  shareModalSubtitle: 'Les transactions et le budget sont synchronisés en temps réel',
  shareModalExpiry: 'Lien et QR Code valables 24 heures',
  shareBySms: 'Envoyer par SMS',
  shareScanQr: 'Scanner le QR Code',
  shareCopyUrl: "Copier l'URL d'invitation",
  shareRegenerating: 'Régénération...',
  shareRegenerate24h: 'Régénérer le code (24h)',
  switcherDialogAria: 'Sélecteur d’espace budget',
  switcherCloseAria: "Fermer le sélecteur d'espace",
  switcherSwipeHint: "Swipez vers la gauche ou vers la droite pour changer d'espace",
  switcherNewSpace: 'Nouvel espace budget',
  switcherJoinSpace: 'Rejoindre un espace',
  switcherPrevAria: 'Espace budget précédent',
  switcherNextAria: 'Espace budget suivant',
  switcherSpaceLabel: 'Espace Budget :',
  switcherTypeShared: 'Budget partagé',
  switcherTypePersonal: 'Budget personnel',
  switcherCycleDay: 'Cycle le {{day}}',
  switcherOptionsAria: 'Options pour {{name}}',
  switcherCurrentSpace: 'Espace actuel',
  switcherAccess: 'Accéder'
} as const;

export const savingsSharedDomainEn: Record<keyof typeof savingsSharedDomainFr, string> = {
  // Common
  nameLabel: 'Name',
  saving: 'Saving...',
  save: 'Save',
  add: 'Add',
  delete: 'Delete',
  cancel: 'Cancel',
  confirmDelete: 'Confirm deletion',
  close: 'Close',
  me: 'Me',
  memberFallback: 'Member {{index}}',
  amountMustBePositive: 'Please enter an amount greater than €0.',

  // GoalFormSheet
  goalTargetMustBePositive: 'Please enter a target greater than €0.',
  goalNameRequired: 'Please enter a goal name.',
  goalSaveError: 'Unable to save this goal right now.',
  goalDeleteError: 'Unable to delete this goal right now.',
  goalFormEditTitle: 'Edit goal',
  goalFormAddTitle: 'Add a savings goal',
  goalRemainingToReach: 'Remaining to reach: {{amount}}',
  goalNamePlaceholder: 'Project name (e.g. Bali trip)',
  goalInitialSavingsLabel: 'Existing savings (optional)',
  goalBeforeEparnio: 'Before Eparnio',
  goalDeadlineLabel: 'Deadline (optional)',
  goalNoDeadline: 'No deadline',
  goalLinkedAccountLabel: 'Held in account (optional)',
  goalNoLinkedAccount: 'No linked account',
  goalSuggestedMonthly: 'Suggested monthly: {{amount}} / month',
  goalNextMilestonePrefix: 'Next milestone: {{percent}}% · ',

  // GoalContributionSheet
  contributionDefaultName: 'Contribution {{name}}',
  contributionNameRequired: 'Please enter a contribution label.',
  contributionSaveError: 'Unable to save this contribution right now.',
  contributionDeleteError: 'Unable to delete this contribution right now.',
  contributionEditTitle: 'Edit contribution',
  contributionAddTitle: 'Add contribution · {{name}}',
  remainingToAllocate: 'Remaining to allocate: {{amount}}',
  addEveryMonth: 'Add every month',
  automaticContributionFree: 'Automatic contribution · Included for free',
  contributedBy: 'Contributed by',

  // GoalWithdrawalSheet
  withdrawalOverBalance: 'New goal balance: €0.00 (exceeded by {{amount}})',
  withdrawalProjectedBalance: 'New goal balance: {{amount}}',
  withdrawalLabelRequired: 'Please enter a withdrawal label.',
  withdrawalSaveError: 'Unable to save this withdrawal right now.',
  withdrawalDeleteError: 'Unable to delete this withdrawal right now.',
  withdrawalEditTitle: 'Edit withdrawal',
  withdrawalAddTitle: 'Use / withdraw · {{name}}',
  withdrawalNoImpactNote:
    'This withdrawal deducts from the goal without affecting your monthly remaining budget.',
  withdrawalLabelPlaceholder: 'e.g. Flight tickets, Car service…',
  withdrawalNotesLabel: 'Note (optional)',
  withdrawalNotesPlaceholder: 'Details, receipt, context…',
  withdrawalUsedBy: 'Used by',
  withdrawAction: 'Withdraw',

  // GoalForecastSheet
  forecastTitle: 'Simulate · {{name}}',
  forecastRemainingPrefix: 'Remaining:',
  forecastEstimatedDate: 'Estimated completion date',
  forecastInMonths: 'In {{count}} months',
  forecastMonthsSaved: 'You save {{count}} months!',
  forecastRequiredMonthlyPrefix: 'To meet your deadline:',
  forecastPerMonth: '{{amount}}/month',
  forecastSimulatedMonthly: 'Simulated monthly contribution',
  forecastDecreaseAria: 'Decrease simulated contribution by €10',
  forecastIncreaseAria: 'Increase simulated contribution by €10',
  forecastApplyNow: 'Make a contribution now',

  // ActivityFeedSheet
  activityGroupToday: 'Today',
  activityGroupYesterday: 'Yesterday',
  activityGroupThisWeek: 'This week',
  activityGroupOlder: 'Older',
  activityTimeJustNow: 'Just now',
  activityTimeMinutesAgo: '{{count}} min ago',
  activityTimeHoursAgo: '{{count}} h ago',
  activityTimeDaysAgo: '{{count}} d ago',
  activityFeedTitle: 'Shared budget activity',
  activityLoadingAria: 'Loading activity',
  activityEmptyTitle: 'No recent activity on this shared budget',
  activityEmptySubtitle:
    'Added expenses, check-offs, and member rebalancing will appear here.',
  activityLoadingMore: 'Loading…',
  activityLoadMore: 'Load more',

  // ContributionCalculatorSheet
  calculatorSaveError: 'Unable to calculate and save the split.',
  calculatorTitle: '50/50 & Pro-rata Calculator',
  calculatorIntroStart: 'Automatically split shared bills and envelopes for',
  calculatorIntroMiddle: 'to balance your Zero-Based Budget to',
  calculatorMethodLegend: 'Split method',
  calculatorEqualMode: 'Equal (50/50)',
  calculatorProrataMode: 'Income pro-rata',
  calculatorTargetLabel: 'Total shared needs to cover (€)',
  calculatorRecommendedContribution: 'Recommended contribution',
  calculatorMemberIncomeLabel: 'Monthly net income of {{name}} (€)',
  calculatorApplyToPeriod: 'Automatically update this month’s contributions in Income',
  calculatorApplyButton: 'Apply this split',

  // InvitePartnerSheet
  inviteInvalidCode: 'Please enter a valid invite code or paste the link you received.',
  inviteJoinError: 'Unable to join this space with this code.',
  inviteSheetTitle: 'Join a shared space',
  inviteHelperText:
    'Paste the full link received via SMS/WhatsApp or type your partner’s or roommate’s invite code directly.',
  inviteInputLabel: 'Invite code or link',
  inviteInputPlaceholder: 'e.g. AB12CD34 or https://.../?invite=AB12CD34',
  inviteDetectedCode: 'Detected code: {{code}}',
  inviteJoining: 'Joining space...',
  inviteJoinButton: 'Join this space',

  // MembersList
  roleOwner: 'Owner',
  roleEditor: 'Editor',
  roleViewer: 'Viewer',
  membersSectionAria: 'Budget space members',
  membersHeading: 'Members ({{count}})',
  membersCodeBadge: 'Code: {{code}}',
  membersYouTag: '(You)',
  membersIncomeLabel: 'Income: {{amount}}',
  membersRoleAria: 'Role of {{name}}',
  membersRemoveAria: 'Remove {{name}}',
  membersRemoveButton: 'Remove',
  membersRegenerateCode: 'Regenerate code (revoke old link)',
  membersGenerateInviteLink: 'Generate an invite link',
  membersLeaveSpace: 'Leave this shared space',

  // QrCodeModal
  qrModalTitle: 'Invite QR Code',
  qrModalIntroPrefix:
    'Have your partner scan this QR Code or share the code below to join',
  qrSvgAria: 'Invite QR Code for {{name}}',
  qrInviteCodeLabel: 'Invite code: ',
  qrUrlCopied: 'Invite URL copied!',
  qrLinkCopied: 'Link copied',
  qrCopyFullLink: 'Copy full link',
  qrGenerating: 'Generating...',
  qrRegenerateCode: 'Regenerate a new code',

  // BudgetSwitcher
  shareUrlCopiedFeedback: 'Invite URL copied to clipboard!',
  shareUrlReadyFeedback: 'Invite link ready: {{url}}',
  shareSmsBody: 'Join my budget space "{{name}}" on Eparnio: {{url}}',
  shareSmsFeedback: 'SMS invitation prepared ({{name}}).',
  shareQrFeedback: 'Space code {{code}}: QR Code ready to share.',
  shareRegeneratedFeedback: 'New code generated: {{code}}. The old link has been revoked.',
  shareBudgetAria: 'Share {{name}}',
  shareModalTitle: 'Share your Eparnio space with your loved ones!',
  shareModalSubtitle: 'Transactions and budget are synced in real time',
  shareModalExpiry: 'Link and QR Code valid for 24 hours',
  shareBySms: 'Send by SMS',
  shareScanQr: 'Scan QR Code',
  shareCopyUrl: 'Copy invite URL',
  shareRegenerating: 'Regenerating...',
  shareRegenerate24h: 'Regenerate code (24h)',
  switcherDialogAria: 'Budget space switcher',
  switcherCloseAria: 'Close space switcher',
  switcherSwipeHint: 'Swipe left or right to switch spaces',
  switcherNewSpace: 'New budget space',
  switcherJoinSpace: 'Join a space',
  switcherPrevAria: 'Previous budget space',
  switcherNextAria: 'Next budget space',
  switcherSpaceLabel: 'Budget Space:',
  switcherTypeShared: 'Shared budget',
  switcherTypePersonal: 'Personal budget',
  switcherCycleDay: 'Cycle on day {{day}}',
  switcherOptionsAria: 'Options for {{name}}',
  switcherCurrentSpace: 'Current space',
  switcherAccess: 'Open'
};

```

---

## `frontend/src/locales/domains/transactionsDomain.ts`

```ts
export const transactionsDomainFr = {
  // CreationFormModal
  incomeCreateTitle: 'Ajouter un revenu',
  incomeEditTitle: 'Modifier le revenu',
  incomeNamePlaceholder: 'Nom de mon revenu (ex. Salaire)',
  incomeRecurringLabel: 'Revenu récurrent',
  incomeMemberLabel: 'Apporté par',
  fixedChargeCreateTitle: 'Ajouter une dépense fixe',
  fixedChargeEditTitle: 'Modifier la dépense fixe',
  fixedChargeNamePlaceholder: 'Nom de ma dépense (ex. Loyer)',
  fixedChargeRecurringLabel: 'Dépense récurrente',
  fixedChargeMemberLabel: 'Payé par',
  envelopeCreateTitle: 'Ajouter une enveloppe',
  envelopeEditTitle: 'Modifier l’enveloppe',
  envelopeNamePlaceholder: 'Nom de l’enveloppe (ex. Courses)',
  envelopeMemberLabel: 'Responsable',
  errorAmountPositive: 'Veuillez saisir un montant supérieur à 0 €.',
  errorNameRequired: 'Veuillez saisir un libellé.',
  errorInstallmentsRange: 'Veuillez saisir un nombre de mensualités valide (1 à 600).',
  errorEndDateInvalid:
    'La date de fin doit être renseignée et postérieure ou égale à la date de début.',
  errorSaveItem: 'Impossible d’enregistrer cet élément pour le moment.',
  errorDeleteItem: 'Impossible de supprimer cet élément pour le moment.',
  remainingToAllocate: 'Restant à répartir : {{amount}}',
  nameLabel: 'Nom',
  addEveryMonth: 'Ajouter chaque mois',
  includedForFree: '{{label}} · Inclus gratuitement',
  frequencyLegend: 'Fréquence',
  optionalLimitLegend: 'Limite optionnelle',
  limitNone: 'Aucune',
  limitCount: 'Mensualités',
  limitEndDate: 'Date de fin',
  remainingInstallmentsLabel: 'Nombre de mensualités restantes',
  remainingInstallmentsPlaceholder: 'Ex. 3',
  remainingInstallmentsHint: 'Échéance en cours incluse (ex. 3 pour un paiement en 3x).',
  recurrenceEndDateLabel: 'Date de fin de récurrence',
  recurrenceEndDateHint: 'Dernier jour inclus pour la reconduction automatique.',
  rolloverTitle: 'Reporter le solde au mois suivant',
  rolloverSubtitle: 'Utile pour les budgets annuels ou imprévus',
  rolloverPositiveOnly: 'Positif uniquement',
  rolloverBoth: 'Positif et négatif',
  savingButton: 'Enregistrement...',
  saveButton: 'Enregistrer',
  addButton: 'Ajouter',
  deleteButton: 'Supprimer',
  cancelButton: 'Annuler',
  confirmDeleteButton: 'Confirmer la suppression',

  // EnvelopeDetailPage
  rebalanceNoOtherEnvelope: 'Aucune autre enveloppe disponible.',
  rebalanceAmountPositive: 'Saisis un montant supérieur à 0 €.',
  rebalanceExceedsBudget: 'Montant supérieur au budget de cette enveloppe.',
  backToEnvelopesAria: 'Retour aux enveloppes',
  envelopeSettingsAria: 'Réglages de l’enveloppe',
  remainingInEnvelopeHeading: 'Reste dans l’enveloppe',
  spentLabel: 'Dépensé',
  paceVsPreviousAtDay: 'vs mois dernier à J+{{day}}',
  paceVsPreviousFullPeriod: 'vs mois précédent',
  paceSameAtDay: 'Même rythme qu’au mois dernier (J+{{day}})',
  paceSameFullPeriod: 'Identique au mois précédent',
  overspendAmount: 'Dépassement de {{amount}}',
  coverOverspendButton: 'Combler le dépassement',
  detailHeading: 'Détail',
  goalLabel: 'Objectif',
  remainingLabel: 'Restant',
  rolloverBreakdown:
    'Budget du mois {{allocated}} {{rolloverSigned}} reportés − {{spent}} dépensés',
  expenseHistoryHeading: 'Historique des dépenses',
  searchExpensePlaceholder: 'Rechercher une dépense…',
  sortNewest: 'Plus récentes',
  sortOldest: 'Plus anciennes',
  sortAmountDesc: 'Montant ↓',
  sortAmountAsc: 'Montant ↑',
  filterAll: 'Tous',
  addExpenseInEnvelopeAria: 'Ajouter une dépense dans {{name}}',
  settingsSheetTitle: 'Réglages — {{name}}',
  rebalanceWithOtherButton: 'Rééquilibrer avec une autre enveloppe',
  transferToLabel: 'Transférer vers',
  transferAmountLabel: 'Montant à transférer (€)',
  transferAmountPlaceholder: 'Ex. 25',
  transferringButton: 'Transfert...',
  confirmTransferButton: 'Confirmer le transfert',
  deleteEnvelopeButton: 'Supprimer l’enveloppe',
  confirmDeleteEnvelopeMessage:
    'Confirmer la suppression définitive de cette enveloppe et de ses dépenses ?',
  deletingButton: 'Suppression...',

  // AddExpenseSheet
  errorRefundLabelRequired: 'Veuillez saisir un libellé de remboursement.',
  errorExpenseLabelRequired: 'Veuillez saisir un libellé de dépense.',
  errorSaveOperation: 'Impossible d’enregistrer cette opération pour le moment.',
  errorDeleteExpense: 'Impossible de supprimer cette dépense pour le moment.',
  editRefundTitle: 'Modifier le remboursement',
  editExpenseTitle: 'Modifier la dépense',
  addRefundTitle: 'Ajouter un remboursement · {{name}}',
  addExpenseTitle: 'Ajouter une dépense · {{name}}',
  remainingInEnvelopeOverspent: 'Restant dans l’enveloppe : {{amount}} (dépassement)',
  remainingInEnvelope: 'Restant dans l’enveloppe : {{amount}}',
  operationTypeLegend: 'Type d’opération',
  expenseOption: 'Dépense',
  refundOption: 'Remboursement',
  splitAcrossEnvelopes: '✂️ Répartir sur plusieurs enveloppes',
  splitRemainingLabel: 'Reste à répartir :',
  splitEnvelopeAria: 'Enveloppe part {{index}}',
  splitAmountAria: 'Montant part {{index}}',
  splitCompleteButton: 'Compléter',
  refundNamePlaceholder: 'Nom du remboursement (ex. Remboursement mutuelle)',
  expenseNamePlaceholder: 'Nom de ma dépense (ex. Supermarché)',
  labelSuggestionsAria: 'Suggestions de libellés',
  saveAsFavoriteButton: 'Enregistrer en favori',
  notesOptionalLabel: 'Note (optionnel)',
  notesPlaceholder: 'Précision, numéro de commande, contexte…',
  receivedByLabel: 'Reçu par',
  paidByLabel: 'Payé par',

  // QuickAddExpenseSheet
  errorSelectEnvelope: 'Veuillez sélectionner une enveloppe.',
  errorSplitMinEnvelopes: 'Veuillez répartir sur au moins 2 enveloppes distinctes.',
  errorSplitRemainingZero: 'Le reste à répartir doit être égal à 0,00 €.',
  errorSaveExpense: 'Impossible d’enregistrer la dépense',
  quickAddTitle: 'Ajouter une dépense rapide',
  expressInputVoiceOrText: 'Saisie express (voix ou texte)',
  expressInputTextOnly: 'Saisie express',
  clearButton: 'Effacer',
  speakNowPlaceholder: 'Parlez maintenant…',
  expressInputPlaceholder: 'Ex. 42,50 € Carrefour courses hier',
  stopVoiceDictationAria: 'Arrêter la dictée vocale',
  startVoiceDictationAria: 'Dicter une dépense',
  applyExpressInputButton: 'Appliquer la saisie',
  listeningHint: 'Écoute en cours… Dites par ex. « 18,50 € boulangerie courses »',
  detectedPrefix: 'Détecté :',
  paidByPreview: 'Payé par {{name}}',
  favoritesHeading: 'Favoris',
  deleteFavoriteAria: 'Supprimer le favori {{label}}',
  targetEnvelopeLabel: 'Enveloppe concernée',
  remainingInNamedEnvelope: 'Restant dans {{name}} : {{amount}}',
  unusualAmountWarning: 'Montant inhabituel : supérieur à la médiane habituelle ({{median}})',
  quickLabelPlaceholder: 'Libellé (ex: Carrefour)',
  expenseLabelAria: 'Libellé de la dépense',
  expenseDateAria: 'Date de la dépense',
  memberFallback: 'Membre',
  meLabel: 'Moi',
  saveExpenseButton: 'Enregistrer la dépense',

  // TransactionHistory
  emptyTransactionsTitle: 'Aucune dépense saisie dans cette enveloppe.',
  emptyTransactionsHint:
    'Appuyez sur « Ajouter une dépense » pour enregistrer votre premier achat.',
  envelopeHistoryAria: 'Historique des dépenses de l’enveloppe',
  memberNumber: 'Membre {{index}}',
  splitTicketBadge: '✂️ Ticket partagé',
  duplicateItemAria: 'Dupliquer {{label}} aujourd’hui',
  transactionDuplicatedToast: 'Dépense dupliquée aujourd’hui.',
  editItemAria: 'Modifier {{label}}',
  deleteItemAria: 'Supprimer {{label}}',
  confirmDeleteItemAria: 'Confirmer la suppression de {{label}}',
  cancelDeleteItemAria: 'Annuler la suppression de {{label}}',

  // CsvImportSheet
  csvNoOperationsError: 'Aucune opération de débit reconnue dans ce fichier CSV/OFX.',
  csvReadError: 'Impossible de lire ce fichier.',
  csvImportError: 'Erreur lors de l’importation',
  csvSheetTitle: 'Importer un relevé CSV / OFX',
  csvDescription:
    'Lecture 100 % locale dans votre navigateur, sans connexion bancaire. Triez vos opérations en 1 tap avant de les enregistrer.',
  csvChooseFile: 'Choisir un fichier .csv ou .ofx',
  csvFileInputAria: 'Fichier CSV ou OFX',
  csvSortBoxHeader: 'Boîte de tri ({{count}} à importer)',
  csvDuplicateBadge: 'Doublon détecté',
  csvIncludeAria: 'Inclure {{label}}',
  csvExcludeAria: 'Exclure {{label}}',
  csvEnvelopeForAria: 'Enveloppe pour {{label}}',
  csvImportingButton: 'Importation en cours...',
  csvImportSingular: 'Importer {{count}} opération',
  csvImportPlural: 'Importer {{count}} opérations',

  // ReceiptScanButton
  receiptInputAria: 'Choisir ou photographier un ticket de caisse',
  receiptScanAria: 'Scanner un ticket de caisse',
  receiptReadingProgress: 'Lecture… {{progress}}%',
  receiptScanButton: 'Scanner un ticket',
  receiptProgressAria: 'Progression de la lecture du ticket',
  receiptLocalPrivacyHint:
    "Analyse 100 % locale — aucune photo n'est envoyée sur nos serveurs.",
  receiptOtherAmounts: 'Autres montants détectés :',
  naturalInputPlaceholder: 'Ex : 42,50 € Carrefour courses',
  naturalInputAria: 'Saisie express en langage naturel',
  startVoiceAria: 'Dicter une dépense',
  stopVoiceAria: 'Arrêter la dictée vocale'
} as const;

export const transactionsDomainEn: Record<keyof typeof transactionsDomainFr, string> = {
  // CreationFormModal
  incomeCreateTitle: 'Add an income',
  incomeEditTitle: 'Edit income',
  incomeNamePlaceholder: 'Income name (e.g. Salary)',
  incomeRecurringLabel: 'Recurring income',
  incomeMemberLabel: 'Contributed by',
  fixedChargeCreateTitle: 'Add a fixed expense',
  fixedChargeEditTitle: 'Edit fixed expense',
  fixedChargeNamePlaceholder: 'Expense name (e.g. Rent)',
  fixedChargeRecurringLabel: 'Recurring expense',
  fixedChargeMemberLabel: 'Paid by',
  envelopeCreateTitle: 'Add an envelope',
  envelopeEditTitle: 'Edit envelope',
  envelopeNamePlaceholder: 'Envelope name (e.g. Groceries)',
  envelopeMemberLabel: 'Owner',
  errorAmountPositive: 'Please enter an amount greater than 0 €.',
  errorNameRequired: 'Please enter a label.',
  errorInstallmentsRange: 'Please enter a valid number of installments (1 to 600).',
  errorEndDateInvalid: 'End date must be provided and on or after the start date.',
  errorSaveItem: 'Unable to save this item right now.',
  errorDeleteItem: 'Unable to delete this item right now.',
  remainingToAllocate: 'Remaining to allocate: {{amount}}',
  nameLabel: 'Name',
  addEveryMonth: 'Add every month',
  includedForFree: '{{label}} · Included for free',
  frequencyLegend: 'Frequency',
  optionalLimitLegend: 'Optional limit',
  limitNone: 'None',
  limitCount: 'Installments',
  limitEndDate: 'End date',
  remainingInstallmentsLabel: 'Remaining installments',
  remainingInstallmentsPlaceholder: 'e.g. 3',
  remainingInstallmentsHint: 'Includes the current installment (e.g. 3 for a 3x payment).',
  recurrenceEndDateLabel: 'Recurrence end date',
  recurrenceEndDateHint: 'Last included day for automatic renewal.',
  rolloverTitle: 'Roll over balance to next month',
  rolloverSubtitle: 'Useful for annual or unexpected budgets',
  rolloverPositiveOnly: 'Positive only',
  rolloverBoth: 'Positive and negative',
  savingButton: 'Saving...',
  saveButton: 'Save',
  addButton: 'Add',
  deleteButton: 'Delete',
  cancelButton: 'Cancel',
  confirmDeleteButton: 'Confirm deletion',

  // EnvelopeDetailPage
  rebalanceNoOtherEnvelope: 'No other envelope available.',
  rebalanceAmountPositive: 'Enter an amount greater than 0 €.',
  rebalanceExceedsBudget: 'Amount exceeds this envelope’s budget.',
  backToEnvelopesAria: 'Back to envelopes',
  envelopeSettingsAria: 'Envelope settings',
  remainingInEnvelopeHeading: 'Remaining in envelope',
  spentLabel: 'Spent',
  paceVsPreviousAtDay: 'vs last month at D+{{day}}',
  paceVsPreviousFullPeriod: 'vs previous month',
  paceSameAtDay: 'Same pace as last month (D+{{day}})',
  paceSameFullPeriod: 'Same as previous month',
  overspendAmount: 'Overspent by {{amount}}',
  coverOverspendButton: 'Cover overspend',
  detailHeading: 'Details',
  goalLabel: 'Target',
  remainingLabel: 'Remaining',
  rolloverBreakdown: 'Monthly budget {{allocated}} {{rolloverSigned}} rolled over − {{spent}} spent',
  expenseHistoryHeading: 'Expense history',
  searchExpensePlaceholder: 'Search an expense…',
  sortNewest: 'Newest',
  sortOldest: 'Oldest',
  sortAmountDesc: 'Amount ↓',
  sortAmountAsc: 'Amount ↑',
  filterAll: 'All',
  addExpenseInEnvelopeAria: 'Add an expense in {{name}}',
  settingsSheetTitle: 'Settings — {{name}}',
  rebalanceWithOtherButton: 'Rebalance with another envelope',
  transferToLabel: 'Transfer to',
  transferAmountLabel: 'Amount to transfer (€)',
  transferAmountPlaceholder: 'e.g. 25',
  transferringButton: 'Transferring...',
  confirmTransferButton: 'Confirm transfer',
  deleteEnvelopeButton: 'Delete envelope',
  confirmDeleteEnvelopeMessage: 'Permanently delete this envelope and its expenses?',
  deletingButton: 'Deleting...',

  // AddExpenseSheet
  errorRefundLabelRequired: 'Please enter a refund label.',
  errorExpenseLabelRequired: 'Please enter an expense label.',
  errorSaveOperation: 'Unable to save this operation right now.',
  errorDeleteExpense: 'Unable to delete this expense right now.',
  editRefundTitle: 'Edit refund',
  editExpenseTitle: 'Edit expense',
  addRefundTitle: 'Add a refund · {{name}}',
  addExpenseTitle: 'Add an expense · {{name}}',
  remainingInEnvelopeOverspent: 'Remaining in envelope: {{amount}} (overspent)',
  remainingInEnvelope: 'Remaining in envelope: {{amount}}',
  operationTypeLegend: 'Operation type',
  expenseOption: 'Expense',
  refundOption: 'Refund',
  splitAcrossEnvelopes: '✂️ Split across multiple envelopes',
  splitRemainingLabel: 'Remaining to allocate:',
  splitEnvelopeAria: 'Envelope part {{index}}',
  splitAmountAria: 'Amount part {{index}}',
  splitCompleteButton: 'Complete',
  refundNamePlaceholder: 'Refund name (e.g. Insurance refund)',
  expenseNamePlaceholder: 'Expense name (e.g. Supermarket)',
  labelSuggestionsAria: 'Label suggestions',
  saveAsFavoriteButton: 'Save as favorite',
  notesOptionalLabel: 'Note (optional)',
  notesPlaceholder: 'Details, order number, context…',
  receivedByLabel: 'Received by',
  paidByLabel: 'Paid by',

  // QuickAddExpenseSheet
  errorSelectEnvelope: 'Please select an envelope.',
  errorSplitMinEnvelopes: 'Please split across at least 2 different envelopes.',
  errorSplitRemainingZero: 'Remaining to allocate must be 0.00 €.',
  errorSaveExpense: 'Unable to save the expense',
  quickAddTitle: 'Add a quick expense',
  expressInputVoiceOrText: 'Express entry (voice or text)',
  expressInputTextOnly: 'Express entry',
  clearButton: 'Clear',
  speakNowPlaceholder: 'Speak now…',
  expressInputPlaceholder: 'e.g. 42.50 € Supermarket groceries yesterday',
  stopVoiceDictationAria: 'Stop voice dictation',
  startVoiceDictationAria: 'Dictate an expense',
  applyExpressInputButton: 'Apply entry',
  listeningHint: 'Listening… Say e.g. “18.50 € bakery groceries”',
  detectedPrefix: 'Detected:',
  paidByPreview: 'Paid by {{name}}',
  favoritesHeading: 'Favorites',
  deleteFavoriteAria: 'Delete favorite {{label}}',
  targetEnvelopeLabel: 'Target envelope',
  remainingInNamedEnvelope: 'Remaining in {{name}}: {{amount}}',
  unusualAmountWarning: 'Unusual amount: above the usual median ({{median}})',
  quickLabelPlaceholder: 'Label (e.g. Supermarket)',
  expenseLabelAria: 'Expense label',
  expenseDateAria: 'Expense date',
  memberFallback: 'Member',
  meLabel: 'Me',
  saveExpenseButton: 'Save expense',

  // TransactionHistory
  emptyTransactionsTitle: 'No expenses recorded in this envelope.',
  emptyTransactionsHint: 'Tap “Add an expense” to record your first purchase.',
  envelopeHistoryAria: 'Envelope expense history',
  memberNumber: 'Member {{index}}',
  splitTicketBadge: '✂️ Split receipt',
  duplicateItemAria: 'Duplicate {{label}} today',
  transactionDuplicatedToast: 'Expense duplicated for today.',
  editItemAria: 'Edit {{label}}',
  deleteItemAria: 'Delete {{label}}',
  confirmDeleteItemAria: 'Confirm deletion of {{label}}',
  cancelDeleteItemAria: 'Cancel deletion of {{label}}',

  // CsvImportSheet
  csvNoOperationsError: 'No debit operations recognized in this CSV/OFX file.',
  csvReadError: 'Unable to read this file.',
  csvImportError: 'Error during import',
  csvSheetTitle: 'Import a CSV / OFX statement',
  csvDescription:
    '100% local reading in your browser, with no bank connection. Sort your operations in 1 tap before saving.',
  csvChooseFile: 'Choose a .csv or .ofx file',
  csvFileInputAria: 'CSV or OFX file',
  csvSortBoxHeader: 'Sorting box ({{count}} to import)',
  csvDuplicateBadge: 'Duplicate detected',
  csvIncludeAria: 'Include {{label}}',
  csvExcludeAria: 'Exclude {{label}}',
  csvEnvelopeForAria: 'Envelope for {{label}}',
  csvImportingButton: 'Importing...',
  csvImportSingular: 'Import {{count}} operation',
  csvImportPlural: 'Import {{count}} operations',

  // ReceiptScanButton
  receiptInputAria: 'Choose or take a photo of a receipt',
  receiptScanAria: 'Scan a receipt',
  receiptReadingProgress: 'Reading… {{progress}}%',
  receiptScanButton: 'Scan a receipt',
  receiptProgressAria: 'Receipt reading progress',
  receiptLocalPrivacyHint: '100% local analysis — no photo is sent to our servers.',
  receiptOtherAmounts: 'Other detected amounts:',
  naturalInputPlaceholder: 'E.g. 42.50 € Carrefour groceries',
  naturalInputAria: 'Express natural language input',
  startVoiceAria: 'Dictate an expense',
  stopVoiceAria: 'Stop voice dictation'
};

```

---

## `frontend/src/locales/en.ts`

```ts
import type { TranslationSchema } from './fr';

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export const en: DeepString<TranslationSchema> = {
  common: {
    appName: 'Eparnio',
    defaultPersonalBudget: 'Personal Budget',
    greeting: 'Hello {{name}}',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    close: 'Close',
    closeSheet: 'Close drawer',
    advancedOptions: 'Advanced options',
    reset: 'Reset to default',
    retry: 'Retry',
    nav: {
      mainAria: 'Main navigation',
      revenus: 'Income',
      depenses: 'Fixed',
      enveloppes: 'Envelopes',
      epargne: 'Savings',
      budget: 'Budget',
      backToBudget: 'Back to Budget',
      badgeDangerAria: '{{tab}} — overspent alert',
      badgeWarningAria: '{{tab}} — attention needed'
    },
    tabs: {
      revenus: {
        title: 'Income',
        description:
          'Record all your monthly income (salaries, bonuses, benefits, or shared contributions).',
        addTitle: 'Add income'
      },
      depenses: {
        title: 'Fixed expenses',
        description:
          'Group your recurring monthly bills, subscriptions, and loan repayments.',
        addTitle: 'Add fixed expense'
      },
      enveloppes: {
        title: 'Variable expenses',
        description:
          'Allocate a cap to your daily envelopes (groceries, dining, leisure) and track what remains.',
        addTitle: 'Add envelope'
      },
      epargne: {
        title: 'Savings',
        description:
          'Track your savings pots and monthly contributions toward your goals and emergency fund.',
        addTitle: 'Add savings goal'
      },
      budget: {
        title: 'Budget',
        description:
          'Zero-Based overview: income, fixed expenses, variable envelopes, savings, and daily allowance.',
        addTitle: ''
      }
    },
    toasts: {
      expenseDeleted: 'Expense "{{label}}" deleted',
      markedPaid: '"{{name}}" marked as paid',
      markedUpcoming: '"{{name}}" marked as upcoming',
      overspendCovered: 'Overspend covered: +{{amount}} € transferred to {{icon}} {{name}}'
    },
    loading: {
      periodAria: 'Loading period',
      summarySr: 'Loading summary...',
      listSr: 'Loading list...'
    },
    period: {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      loading: 'Loading period',
      closed: 'Closed',
      choosePeriod: 'Choose a period',
      choosePeriodAria: 'Choose period ({{label}})',
      previousYear: 'Previous year',
      nextYear: 'Next year',
      backToCurrentMonth: 'Back to current month'
    },
    quickDate: {
      groupAria: 'Expense date',
      today: 'Today',
      yesterday: 'Yesterday',
      other: 'Other',
      pickOtherAria: 'Choose another date'
    },
    donut: {
      defaultTitle: 'Total',
      emptyDefault: 'No items recorded this month. Tap + to get started.',
      modeAria: 'Chart display mode',
      chartAria: '{{title}} breakdown: {{total}}'
    },
    checkable: {
      markPending: 'Mark {{name}} as pending',
      markReceived: 'Mark {{name}} as received',
      markPaid: 'Mark {{name}} as paid',
      recurrenceTitle: 'Recurrence: {{frequency}}'
    },
    errorBoundary: {
      title: 'An unexpected error occurred',
      description: 'Your data remains safe. Reload the app to continue managing your budget.',
      reload: 'Reload app',
      tabTitle: 'Unable to display this tab',
      widgetTitle: 'Unable to display this widget',
      sectionTitleNamed: 'Error in "{{section}}"',
      sectionDescription:
        'The rest of your budget remains available. You can retry loading this section.',
      retry: 'Retry'
    },
    fixedChargePresets: {
      rent: 'Rent',
      electricity: 'Electricity',
      mobile: 'Mobile',
      internet: 'Internet'
    },
    envelopePresets: {
      groceries: 'Groceries',
      dining: 'Dining',
      transport: 'Transport',
      leisure: 'Leisure',
      health: 'Health'
    },
    keypad: {
      operatorAria: 'Operator {{op}}',
      backspaceAria: 'Delete a digit',
      digitAria: 'Digit {{key}}',
      groupAria: 'Numeric keypad'
    },
    a11y: {
      recurringItem: 'Recurring item',
      editIconColor: 'Edit icon and color',
      fixedChargeType: 'Fixed expense type',
      incomeRecurrence: 'Income recurrence',
      fixedChargesHistory: 'Fixed expenses history',
      fixedChargesViewMode: 'Fixed expenses view mode',
      targetSavingsGoal: 'Target savings goal',
      iconColorHeading: 'Icon color',
      savingsProject: 'Savings goal',
      editGoal: 'Edit goal',
      deleteGoal: 'Delete goal',
      recurringContribution: 'Recurring contribution',
      filterActivityFeed: 'Filter activity feed',
      calendarSpendIntensity: 'Spending intensity',
      calendarOverdue: 'Overdue'
    },
    applePayGuide: {
      title: 'Automate with Apple Pay',
      heroTitle: '90% of bank-sync convenience, 0 credentials shared',
      heroDesc:
        'Whenever you pay with Apple Pay, your iPhone opens Eparnio pre-filled with the amount and merchant. Just confirm in 1 tap!',
      linkHeading: 'Your Quick-Add link',
      copied: 'Copied!',
      copyLink: 'Copy link',
      testButton: 'Test',
      iosHeading: 'iPhone setup (iOS Shortcuts — 1 min)',
      step1: 'Open the Shortcuts app → Automation tab → +.',
      step2: 'Choose Transaction (Apple Pay / Wallet) then Run Immediately.',
      step3: 'Add the Open URLs action and paste the link above.',
      step4: 'Insert the Amount variable after amount= and Merchant after label=.',
      androidNote:
        'On Android: you can also share a bank SMS directly to Eparnio from the Share menu, or long-press the Eparnio icon → Quick expense.'
    },
    envelopeSavingsTransfer: {
      title: 'Envelope ↔ Savings Transfer',
      directionAria: 'Transfer direction',
      toSavingsTab: 'Envelope → Savings',
      toEnvelopeTab: 'Savings → Envelope',
      sourceEnvelopeLabel: 'Source envelope',
      targetEnvelopeLabel: 'Target envelope',
      sourceGoalLabel: 'Source savings goal',
      targetGoalLabel: 'Target savings goal',
      amountLabel: 'Amount to transfer',
      availableMax: 'Available: {{amount}}',
      allChip: 'All',
      previewTitle: 'Preview after transfer',
      zeroBasedPreserved: 'Zero-Based preserved',
      submit: 'Transfer',
      submitting: 'Transferring...',
      emptyState: 'Create at least one variable envelope and one savings goal to make a transfer.',
      missingSelection: 'Select an envelope and a savings goal.',
      invalidAmount: 'Enter an amount between €0.01 and {{max}}.',
      transferToSavingsCta: 'Transfer to savings',
      coverFromSavingsCta: 'Draw from a savings goal',
      successToast: 'Transfer completed successfully'
    },
    reorder: {
      action: 'Reorder',
      done: 'Done',
      startAria: 'Reorder envelopes',
      doneAria: 'Finish reordering',
      dragHandleTitle: 'Hold and drag to reorder',
      dragHandleAria: 'Reorder {{name}} (drag or use arrow keys)'
    },
    pwa: {
      offline: 'Offline mode',
      offlinePending: 'Offline mode — {{count}} pending action(s)',
      pendingSync: '{{count}} action(s) pending sync',
      syncing: 'Syncing...',
      syncNow: 'Sync now',
      pullToRefresh: 'Pull to refresh',
      releaseToRefresh: 'Release to refresh',
      refreshing: 'Refreshing...',
      conflictsCount: '{{count}} sync conflict(s)',
      openQueueAria: 'View sync queue details',
      queueTitle: 'Sync queue',
      queueEmpty: 'All your actions are synced.',
      queuePendingSection: 'Pending ({{count}})',
      queueConflictSection: 'Conflicts & errors ({{count}})',
      queueStatusPending: 'Pending',
      queueStatusConflict: 'Conflict',
      queueStatusFailed: 'Failed',
      queueRetry: 'Retry',
      queueDiscard: 'Discard',
      queueDefaultLabel: 'Offline change',
      queueErrorClosedPeriod: 'Period is closed or locked',
      queueErrorNotFound: 'Item not found (deleted in the meantime)',
      queueErrorConflict: 'Conflict with server data',
      queueErrorGeneric: 'Sync failed',
      installAria: 'Install Eparnio app',
      installTitle: 'Install Eparnio',
      installSubtitle: 'Add the app to your home screen',
      iosPrefix: 'Tap',
      iosSuffix: 'then "Add to Home Screen"',
      installCta: 'Install',
      dismissInstallAria: 'Dismiss install banner'
    },
    quickAdd: {
      defaultAria: 'Add an item',
      menuAria: 'Quick actions',
      primaryDesc: 'Quick entry, receipt or voice',
      secondaryDesc: 'Create a variable budget',
      voice: 'Dictate',
      scan: 'Scan',
      transfer: 'Transfer',
      addExpense: 'Add expense',
      addAccount: 'Add account'
    },
    header: {
      profileAria: "{{name}}'s profile",
      searchAria: 'Search in budget',
      showAmountsAria: 'Show amounts',
      hideAmountsAria: 'Hide amounts',
      activityAria: 'Shared budget activity',
      unreadActivityAria: 'New unread activity',
      switchBudgetAria: 'Switch budget space'
    },
    errors: {
      AUTH_INVALID_CREDENTIALS: 'Invalid email or password',
      AUTH_EMAIL_EXISTS: 'An account already exists with this email address',
      INVITE_EXPIRED: 'This invite link has expired',
      RATE_LIMIT_EXCEEDED: 'Too many attempts, please try again later',
      GENERIC: 'Something went wrong',
      periodLoadFailed: 'Unable to load this budget period.',
      periodLoading: 'Budget period is loading, please try again in a moment.',
      budgetNotFound: 'Budget space not found, please try again in a moment.'
    }
  },
  auth: {
    login: 'Sign in',
    register: 'Create account',
    logout: 'Sign out',
    email: 'Email address',
    password: 'Password',
    biometricsLogin: 'Sign in with Face ID / Touch ID'
  },
  budget: {
    revenuesReservoir: {
      title: 'Monthly income',
      checkedCount: '{{paid}}/{{total}} cleared · Manage',
      empty: 'No income yet · Add'
    },
    subViews: {
      aujourdhui: 'Today',
      synthese: 'Overview',
      calendrier: 'Calendar',
      patrimoine: 'Net Worth'
    },
    savingsSubViews: {
      objectifs: 'Goals',
      patrimoine: 'Net Worth'
    },
    today: {
      dailyAvailable: 'Available daily budget',
      perDay: '/ day',
      daysRemaining: '{{days}}d left in cycle',
      lastDay: 'Last day of budget cycle',
      balanced: 'Zero-based ✓',
      toAllocate: '{{amount}} to allocate →',
      dailyEnvelopesTitle: 'My daily envelopes',
      pinAction: 'Pin',
      emptyEnvelopes: 'No variable envelopes yet.',
      addExpenseCta: 'Add an expense',
      pinSheetTitle: 'Pin my envelopes (max 3)',
      pinSheetDescription: 'Choose up to 3 priority envelopes to display in your Today view.',
      saveSelection: 'Save selection'
    },
    incomes: {
      total: 'Total',
      historyTitle: 'Income history',
      manageAria: 'Manage order and delete incomes',
      emptyDonut: 'No income planned this month. Tap + to add your first income.',
      emptyTitle: 'No income recorded for this period.',
      emptySubtitle: 'Add your salary or contributions to initialize your Zero-Based Budget.',
      createFirstCta: 'Add my first income'
    },
    fixedCharges: {
      total: 'Total',
      showAll: 'Show all ▶',
      hide: 'Hide ▼',
      paid: 'Already paid',
      remainingToPay: 'Remaining to pay',
      filterAria: 'Filter fixed expenses'
    },
    zeroBased: {
      emptyStatus: 'Add your monthly income to start your Zero-Based Budget.',
      balancedStatus: 'Perfect! Every euro has a clear job (0 € left).',
      overAllocatedStatus: 'Your planned budget exceeds your income by {{amount}}.',
      pendingStatus: 'Assign every euro to an expense, envelope, or savings goal.',
      heading: 'Left to assign',
      overAllocatedBadge: 'Over-allocated',
      adjustEnvelopes: 'Adjust envelopes',
      adjustFixed: 'Adjust fixed expenses',
      adjustSavings: 'Adjust savings',
      assignEnvelopeError: 'Unable to assign this surplus right now. Please try again.',
      assignGoalError: 'Unable to transfer this surplus to the goal. Please try again.'
    }
  },
  envelopes: {
    title: 'Envelopes',
    openEnvelopeAria: 'Open envelope {{name}}',
    quickAddExpenseAria: 'Add an expense to {{name}}',
    remainingInEnvelopes: 'Remaining in envelopes',
    allocatedLabel: 'Allocated: ',
    spentLabel: 'Spent: ',
    rolloverBadge: '+ {{amount}} rolled over',
    rolloverAmount: '{{sign}}{{amount}} rolled over',
    overBudgetBadge: 'Over budget',
    almostEmptyBadge: 'Almost empty',
    emptyBadge: 'Empty',
    coverOverspendCta: 'Cover',
    emptyTitle: 'No budget envelopes for this period.',
    emptySubtitle:
      'Create your envelopes (Groceries, Dining, Transport…) and track every expense on the go.',
    createFirstCta: 'Create my first envelope',
    amount: 'Budget',
    remaining: 'Remaining',
    quickAdd: 'Quick add'
  },
  savings: {
    total: 'Total',
    title: 'Savings goals',
    emptyDonut: 'No savings contributions planned this month. Tap + on a goal to contribute.',
    emptyTitle: 'No savings goals configured for this budget.',
    emptySubtitle: 'Create your emergency fund, a travel project, or a down payment.',
    createFirstCta: 'Create my first goal',
    goal: 'Target',
    totalSaved: 'Total saved',
    monthlySavings: 'Saved this month',
    simulate: 'Simulate'
  },
  analytics: {
    customizeDashboard: 'Customize dashboard',
    customizeDescription: 'Choose which cards are displayed, their order, and visible sub-tabs.',
    quickPresets: 'Quick presets',
    visibleSubViews: 'Visible sub-tabs',
    analysisCards: 'Analysis cards',
    saveLayout: 'Save layout',
    cashFlow: {
      title: 'Cash flow summary',
      income: 'Income',
      fixed: 'Fixed expenses',
      variable: 'Variable expenses',
      savings: 'Savings',
      remaining: 'Remaining'
    },
    dailyBudget: {
      title: 'Daily budget',
      oneDay: '1 day',
      manyDays: '{{days}} days',
      prefix: 'There are ',
      middle: ' left in the month & ',
      suffix: ' to spend per day!',
      endedPrefix: 'This budget period has ended (final balance: '
    },
    allocation: {
      title: 'Spending share of income',
      targetBadge: 'Target {{fixed}}/{{variable}}/{{savings}}',
      editTargetAria: 'Edit target allocation'
    },
    envelopeBreakdown: {
      title: 'Envelope breakdown',
      allocated: 'Allocated',
      spent: 'Spent',
      remainingPrefix: 'Remaining ',
      remainingSuffix: ' to spend',
      empty: 'No variable expenses this month'
    },
    trends: {
      title: '{{count}}-month trend',
      filterAria: 'Filter trends',
      all: 'All',
      variables: 'Variable',
      savings: 'Savings'
    },
    presets: {
      essential: 'Essential',
      pilotage: 'Tracking',
      complete: 'Complete'
    }
  },
  settings: {
    profileTitle: 'My profile',
    languageLabel: 'App language',
    languageFrench: 'Français',
    languageEnglish: 'English',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark'
  },
  microCoach: {
    dismissAria: 'Dismiss this tip',
    resetButton: 'Show tips again',
    resetDone: 'Contextual tips will be shown again.',
    actions: {
      cover: 'Cover',
      allocate: 'Allocate',
      discover: 'Discover',
      viewProrata: 'View split',
      transfer: 'Transfer'
    },
    tips: {
      first_overspend:
        'No worries: in Zero-Based Budgeting, you can cover overspending from another envelope.',
      first_unallocated_income:
        '{{amount}} left unassigned: place it in an envelope or savings to reach €0.',
      fab_long_press:
        'Tip: press and hold the + button to dictate or scan a receipt.',
      keypad_calculator:
        'Need to add two items? Type 12+8 directly on the numeric keypad.',
      reimbursement_hint:
        'Paying on behalf of someone? Enable "Expected reimbursement" in advanced options.',
      split_expense_hint:
        'One receipt across categories? Use "Split" in advanced options.',
      fixed_charge_check:
        'Tap ✓ when a bill clears your account to keep your estimated balance accurate.',
      shared_budget_split:
        'Color badges show who paid what — and you can calculate the prorata split.',
      month_closing_hint:
        'Month end is near: close your cycle and move leftovers to savings.',
      envelope_rollover_hint:
        'Want to keep leftovers for next month? Enable rollover in envelope settings.',
      envelope_to_savings_hint:
        'Leftover budget this month? Transfer it straight to a savings goal.',
      subscriptions_hint:
        'Mark recurring bills as "Subscription" to track their yearly cost.',
      goal_asset_link_hint:
        'Link a savings goal to an asset account to track net worth without double counting.',
      privacy_mode_hint:
        'In public? Toggle Privacy Mode (or Alt+H) to blur all amounts instantly.',
      command_palette_hint:
        'Search any expense across months or run quick actions from the 🔍 button.',
      detailed_mode_hint:
        'Want deeper charts and indicators? Switch to Detailed mode in Overview.',
      period_swipe_hint:
        'Swipe left or right on the month selector to browse your history.',
      offline_mode_hint:
        'Offline? Keep logging expenses — Eparnio will sync automatically when you reconnect.'
    }
  }
};

```

---

## `frontend/src/locales/fr.ts`

```ts
export const fr = {
  common: {
    appName: 'Eparnio',
    defaultPersonalBudget: 'Budget Perso',
    greeting: 'Bonjour {{name}}',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    cancel: 'Annuler',
    delete: 'Supprimer',
    edit: 'Modifier',
    add: 'Ajouter',
    close: 'Fermer',
    closeSheet: 'Fermer le tiroir',
    advancedOptions: 'Options avancées',
    reset: 'Réinitialiser par défaut',
    retry: 'Réessayer',
    nav: {
      mainAria: 'Navigation principale',
      revenus: 'Revenus',
      depenses: 'Fixes',
      enveloppes: 'Enveloppes',
      epargne: 'Epargne',
      budget: 'Budget',
      backToBudget: 'Retour au Budget',
      badgeDangerAria: '{{tab}} — alerte dépassement',
      badgeWarningAria: '{{tab}} — attention requise'
    },
    tabs: {
      revenus: {
        title: 'Revenus',
        description:
          'Recensez toutes vos entrées d’argent du mois (salaires, primes, aides ou apports communs).',
        addTitle: 'Ajouter un revenu'
      },
      depenses: {
        title: 'Dépenses fixes',
        description:
          'Regroupez vos charges mensuelles récurrentes, abonnements et mensualités de crédits.',
        addTitle: 'Ajouter une dépense fixe'
      },
      enveloppes: {
        title: 'Dépenses variables',
        description:
          'Allouez un plafond à vos enveloppes du quotidien (courses, sorties, loisirs) et suivez le restant.',
        addTitle: 'Ajouter une enveloppe'
      },
      epargne: {
        title: 'Epargne',
        description:
          'Suivez vos cagnottes et versements mensuels vers vos projets et votre matelas de sécurité.',
        addTitle: 'Ajouter un objectif d’épargne'
      },
      budget: {
        title: 'Budget',
        description:
          'Vue d’ensemble Base Zéro : revenus, dépenses fixes, enveloppes variables, épargne et reste quotidien.',
        addTitle: ''
      }
    },
    toasts: {
      expenseDeleted: 'Dépense « {{label}} » supprimée',
      markedPaid: '« {{name}} » pointé comme payé',
      markedUpcoming: '« {{name}} » remis à venir',
      overspendCovered: 'Dépassement comblé : +{{amount}} € transférés vers {{icon}} {{name}}'
    },
    loading: {
      periodAria: 'Chargement de la période',
      summarySr: 'Chargement de la synthèse...',
      listSr: 'Chargement de la liste...'
    },
    period: {
      previousMonth: 'Mois précédent',
      nextMonth: 'Mois suivant',
      loading: 'Chargement de la période',
      closed: 'Clôturé',
      choosePeriod: 'Choisir une période',
      choosePeriodAria: 'Choisir une période ({{label}})',
      previousYear: 'Année précédente',
      nextYear: 'Année suivante',
      backToCurrentMonth: 'Revenir au mois actuel'
    },
    quickDate: {
      groupAria: 'Date de la dépense',
      today: 'Aujourd’hui',
      yesterday: 'Hier',
      other: 'Autre',
      pickOtherAria: 'Choisir une autre date'
    },
    keypad: {
      operatorAria: 'Opérateur {{op}}',
      backspaceAria: 'Effacer un chiffre',
      digitAria: 'Chiffre {{key}}',
      groupAria: 'Pavé numérique'
    },
    donut: {
      defaultTitle: 'Total',
      emptyDefault: 'Aucun élément saisi ce mois-ci. Appuyez sur + pour commencer.',
      modeAria: 'Mode d’affichage du graphique',
      chartAria: 'Répartition {{title}} : {{total}}'
    },
    checkable: {
      markPending: 'Marquer {{name}} comme en attente',
      markReceived: 'Marquer {{name}} comme perçu',
      markPaid: 'Marquer {{name}} comme payé',
      recurrenceTitle: 'Récurrence : {{frequency}}'
    },
    errorBoundary: {
      title: 'Une erreur inattendue est survenue',
      description:
        'Vos données restent en sécurité. Rechargez l’application pour reprendre votre budget.',
      reload: 'Recharger l’application',
      tabTitle: 'Impossible d’afficher cet onglet',
      widgetTitle: 'Impossible d’afficher ce module',
      sectionTitleNamed: 'Erreur sur « {{section}} »',
      sectionDescription:
        'Le reste de votre budget reste accessible. Vous pouvez réessayer cet affichage.',
      retry: 'Réessayer'
    },
    fixedChargePresets: {
      rent: 'Loyer',
      electricity: 'Électricité',
      mobile: 'Mobile',
      internet: 'Internet'
    },
    envelopePresets: {
      groceries: 'Courses',
      dining: 'Sorties',
      transport: 'Transports',
      leisure: 'Loisirs',
      health: 'Santé'
    },
    a11y: {
      recurringItem: 'Élément récurrent',
      editIconColor: "Modifier l'icône et la couleur",
      fixedChargeType: 'Type de dépense fixe',
      incomeRecurrence: 'Récurrence du revenu',
      fixedChargesHistory: 'Historique des dépenses fixes',
      fixedChargesViewMode: 'Mode d’affichage des dépenses fixes',
      targetSavingsGoal: "Objectif d'épargne cible",
      iconColorHeading: 'Couleur de l’icône',
      savingsProject: 'Projet d’épargne',
      editGoal: 'Modifier l’objectif',
      deleteGoal: 'Supprimer l’objectif',
      recurringContribution: 'Versement récurrent',
      filterActivityFeed: "Filtrer le fil d'activité",
      calendarSpendIntensity: 'Intensité dépenses',
      calendarOverdue: 'En retard'
    },
    applePayGuide: {
      title: 'Automatiser avec Apple Pay',
      heroTitle: '90 % du confort bancaire, 0 identifiant partagé',
      heroDesc:
        'À chaque paiement Apple Pay, votre iPhone ouvre Eparnio pré-rempli avec le montant et le marchand. Il ne reste qu’à valider en 1 tap !',
      linkHeading: 'Votre lien Quick-Add',
      copied: 'Copié !',
      copyLink: 'Copier le lien',
      testButton: 'Tester',
      iosHeading: 'Configuration iPhone (Raccourcis iOS — 1 min)',
      step1: 'Ouvrez l’app Raccourcis → onglet Automatisation → +.',
      step2: 'Choisissez Transaction (Apple Pay / Wallet) puis Exécuter immédiatement.',
      step3: 'Ajoutez l’action Ouvrir des URL et collez le lien ci-dessus.',
      step4: 'Insérez les variables Montant après amount= et Commerçant après label=.',
      androidNote:
        'Sur Android : vous pouvez aussi partager directement un SMS bancaire vers Eparnio depuis le menu Partager, ou faire un appui long sur l’icône Eparnio → Dépense rapide.'
    },
    envelopeSavingsTransfer: {
      title: 'Transfert Enveloppe ↔ Épargne',
      directionAria: 'Sens du transfert',
      toSavingsTab: 'Enveloppe → Épargne',
      toEnvelopeTab: 'Épargne → Enveloppe',
      sourceEnvelopeLabel: 'Enveloppe source',
      targetEnvelopeLabel: 'Enveloppe destinataire',
      sourceGoalLabel: 'Objectif d’épargne source',
      targetGoalLabel: 'Objectif d’épargne destinataire',
      amountLabel: 'Montant à transférer',
      availableMax: 'Disponible : {{amount}}',
      allChip: 'Tout',
      previewTitle: 'Aperçu après transfert',
      zeroBasedPreserved: 'Base Zéro préservée',
      submit: 'Transférer',
      submitting: 'Transfert...',
      emptyState: 'Créez au moins une enveloppe variable et un objectif d’épargne pour effectuer un transfert.',
      missingSelection: 'Sélectionnez une enveloppe et un objectif d’épargne.',
      invalidAmount: 'Saisissez un montant compris entre 0,01 € et {{max}}.',
      transferToSavingsCta: 'Transférer vers une épargne',
      coverFromSavingsCta: 'Puiser dans un objectif d’épargne',
      successToast: 'Transfert effectué avec succès'
    },
    reorder: {
      action: 'Réorganiser',
      done: 'Terminer',
      startAria: 'Réorganiser les enveloppes',
      doneAria: 'Terminer la réorganisation',
      dragHandleTitle: 'Maintenir et glisser pour réorganiser',
      dragHandleAria: 'Réorganiser {{name}} (glisser ou utiliser les flèches)'
    },
    pwa: {
      offline: 'Mode hors-ligne',
      offlinePending: 'Mode hors-ligne — {{count}} action(s) en attente',
      pendingSync: '{{count}} action(s) en attente de synchronisation',
      syncing: 'Synchro...',
      syncNow: 'Synchroniser',
      pullToRefresh: 'Tirer pour actualiser',
      releaseToRefresh: 'Relâcher pour actualiser',
      refreshing: 'Actualisation...',
      conflictsCount: '{{count}} conflit(s) de synchronisation',
      openQueueAria: 'Voir le détail de la file de synchronisation',
      queueTitle: 'File de synchronisation',
      queueEmpty: 'Toutes vos actions sont synchronisées.',
      queuePendingSection: 'En attente ({{count}})',
      queueConflictSection: 'Conflits & erreurs ({{count}})',
      queueStatusPending: 'En attente',
      queueStatusConflict: 'Conflit',
      queueStatusFailed: 'Échec',
      queueRetry: 'Réessayer',
      queueDiscard: 'Supprimer',
      queueDefaultLabel: 'Modification hors-ligne',
      queueErrorClosedPeriod: 'Période clôturée ou verrouillée',
      queueErrorNotFound: 'Élément introuvable (supprimé entre-temps)',
      queueErrorConflict: 'Conflit avec les données du serveur',
      queueErrorGeneric: 'Erreur lors de la synchronisation',
      installAria: 'Installer l’application Eparnio',
      installTitle: 'Installer Eparnio',
      installSubtitle: 'Ajoutez l’app sur votre écran d’accueil',
      iosPrefix: 'Appuyez sur',
      iosSuffix: 'puis « Sur l’écran d’accueil »',
      installCta: 'Installer',
      dismissInstallAria: 'Fermer la suggestion d’installation'
    },
    quickAdd: {
      defaultAria: 'Ajouter un élément',
      menuAria: 'Actions rapides',
      primaryDesc: 'Saisie rapide, ticket ou dictée',
      secondaryDesc: 'Créer un budget variable',
      voice: 'Dicter',
      scan: 'Scanner',
      transfer: 'Transférer',
      addExpense: 'Ajouter une dépense',
      addAccount: 'Ajouter un compte'
    },
    header: {
      profileAria: 'Profil de {{name}}',
      searchAria: 'Rechercher dans le budget',
      showAmountsAria: 'Afficher les montants',
      hideAmountsAria: 'Masquer les montants',
      activityAria: 'Activité du budget commun',
      unreadActivityAria: 'Nouvelle activité non lue',
      switchBudgetAria: "Changer d'espace budget"
    },
    errors: {
      AUTH_INVALID_CREDENTIALS: 'E-mail ou mot de passe incorrect',
      AUTH_EMAIL_EXISTS: 'Un compte existe déjà avec cette adresse e-mail',
      INVITE_EXPIRED: 'Ce lien d’invitation a expiré',
      RATE_LIMIT_EXCEEDED: 'Trop de tentatives, veuillez réessayer plus tard',
      GENERIC: 'Une erreur est survenue',
      periodLoadFailed: 'Impossible de charger cette période budgétaire.',
      periodLoading: 'Période budgétaire en cours de chargement, réessayez dans un instant.',
      budgetNotFound: 'Espace budgétaire introuvable, réessayez dans un instant.'
    }
  },
  auth: {
    login: 'Se connecter',
    register: 'Créer un compte',
    logout: 'Se déconnecter',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    biometricsLogin: 'Se connecter avec Face ID / Empreinte'
  },
  budget: {
    revenuesReservoir: {
      title: 'Revenus du mois',
      checkedCount: '{{paid}}/{{total}} pointés · Gérer',
      empty: 'Aucun revenu saisi · Ajouter'
    },
    subViews: {
      aujourdhui: "Aujourd'hui",
      synthese: 'Synthèse',
      calendrier: 'Calendrier',
      patrimoine: 'Patrimoine'
    },
    savingsSubViews: {
      objectifs: 'Objectifs',
      patrimoine: 'Patrimoine'
    },
    today: {
      dailyAvailable: 'Budget du jour disponible',
      perDay: '/ jour',
      daysRemaining: 'J-{{days}} avant la fin du cycle',
      lastDay: 'Dernier jour du cycle budgétaire',
      balanced: 'Équilibre 0 € ✓',
      toAllocate: '{{amount}} à répartir →',
      dailyEnvelopesTitle: 'Mes enveloppes du quotidien',
      pinAction: 'Épingler',
      emptyEnvelopes: 'Aucune enveloppe variable pour le moment.',
      addExpenseCta: 'Saisir une dépense',
      pinSheetTitle: 'Épingler mes enveloppes (max 3)',
      pinSheetDescription:
        'Sélectionnez jusqu’à 3 enveloppes prioritaires affichées dans votre vue Aujourd’hui.',
      saveSelection: 'Enregistrer la sélection'
    },
    incomes: {
      total: 'Total',
      historyTitle: 'Historique des revenus',
      manageAria: 'Gérer l’ordre et supprimer des revenus',
      emptyDonut: 'Aucun revenu prévu ce mois-ci. Touchez + pour ajouter votre premier revenu.',
      emptyTitle: 'Aucun revenu enregistré sur cette période.',
      emptySubtitle: 'Ajoutez votre salaire ou vos apports pour initialiser le calcul Base Zéro.',
      createFirstCta: 'Saisir mon premier revenu'
    },
    fixedCharges: {
      total: 'Total',
      showAll: 'Tout voir ▶',
      hide: 'Masquer ▼',
      paid: 'Déjà payées',
      remainingToPay: 'Restant à payer',
      filterAria: 'Filtrer les dépenses fixes'
    },
    zeroBased: {
      emptyStatus: 'Ajoutez vos revenus du mois pour démarrer votre Budget Base Zéro.',
      balancedStatus: 'Parfait ! Chaque euro du mois a un rôle précis (0 € restant).',
      overAllocatedStatus: 'Vos prévisions dépassent vos revenus de {{amount}}.',
      pendingStatus: 'Attribuez chaque euro à une dépense, enveloppe ou épargne.',
      heading: 'Restant à répartir',
      overAllocatedBadge: 'Sur-allocation',
      adjustEnvelopes: 'Ajuster les enveloppes',
      adjustFixed: 'Ajuster les charges fixes',
      adjustSavings: 'Ajuster l’épargne',
      assignEnvelopeError: 'Impossible d’affecter ce reliquat pour le moment. Réessayez.',
      assignGoalError: 'Impossible de verser ce reliquat sur l’objectif. Réessayez.'
    }
  },
  envelopes: {
    title: 'Les enveloppes',
    openEnvelopeAria: 'Ouvrir l’enveloppe {{name}}',
    quickAddExpenseAria: 'Ajouter une dépense dans {{name}}',
    remainingInEnvelopes: 'Reste dans les enveloppes',
    allocatedLabel: 'Budget alloué : ',
    spentLabel: 'Dépensé : ',
    rolloverBadge: '+ {{amount}} reportés',
    rolloverAmount: '{{sign}}{{amount}} reportés',
    overBudgetBadge: 'Dépassée',
    almostEmptyBadge: 'Presque vide',
    emptyBadge: 'Vide',
    coverOverspendCta: 'Combler',
    emptyTitle: 'Aucune enveloppe budgétaire sur cette période.',
    emptySubtitle:
      'Créez vos enveloppes (Courses, Sorties, Transports…) et suivez chaque dépense au pouce.',
    createFirstCta: 'Créer ma première enveloppe',
    amount: 'Montant',
    remaining: 'Restant',
    quickAdd: 'Saisie rapide'
  },
  savings: {
    total: 'Total',
    title: 'Historique des épargnes',
    emptyDonut: 'Aucun versement d’épargne prévu ce mois-ci. Appuyez sur + sur un objectif pour verser.',
    emptyTitle: 'Aucun objectif d’épargne configuré pour cet espace.',
    emptySubtitle: 'Créez votre matelas de sécurité, un projet voyage ou un apport immobilier.',
    createFirstCta: 'Créer mon premier objectif',
    goal: 'Objectif',
    totalSaved: 'Total épargné',
    monthlySavings: 'Épargne du mois',
    simulate: 'Simuler'
  },
  analytics: {
    customizeDashboard: 'Personnaliser le dashboard',
    customizeDescription: 'Choisissez les cartes affichées, leur ordre et les sous-onglets visibles.',
    quickPresets: 'Profils rapides',
    visibleSubViews: 'Sous-onglets affichés',
    analysisCards: 'Cartes d’analyse',
    saveLayout: 'Enregistrer la disposition',
    cashFlow: {
      title: "Entrées et sorties d'argent",
      income: 'Revenus',
      fixed: 'Dépenses fixes',
      variable: 'Dépenses variables',
      savings: 'Epargne',
      remaining: 'Restant'
    },
    dailyBudget: {
      title: 'Gestion du budget quotidien',
      oneDay: '1 jour',
      manyDays: '{{days}} jours',
      prefix: 'Il reste ',
      middle: ' avant la fin du mois & ',
      suffix: ' à dépenser par jour!',
      endedPrefix: 'Cette période budgétaire est terminée (solde final : '
    },
    allocation: {
      title: 'Part des dépenses par rapport aux revenus',
      targetBadge: 'Cible {{fixed}}/{{variable}}/{{savings}}',
      editTargetAria: 'Modifier ma répartition cible'
    },
    envelopeBreakdown: {
      title: 'Détails des enveloppes',
      allocated: 'Budget réparti',
      spent: 'Budget consommé',
      remainingPrefix: 'Il reste ',
      remainingSuffix: ' à dépenser',
      empty: 'Aucune dépense variable ce mois-ci'
    },
    trends: {
      title: 'Évolution sur {{count}} mois',
      filterAria: 'Filtrer les tendances',
      all: 'Tout',
      variables: 'Variables',
      savings: 'Épargne'
    },
    presets: {
      essential: 'Essentiel',
      pilotage: 'Pilotage',
      complete: 'Complet'
    }
  },
  settings: {
    profileTitle: 'Mon profil',
    languageLabel: 'Langue de l’application',
    languageFrench: 'Français',
    languageEnglish: 'English',
    themeLabel: 'Thème',
    themeLight: 'Clair',
    themeDark: 'Sombre'
  },
  microCoach: {
    dismissAria: 'Fermer cette astuce',
    resetButton: 'Réafficher les astuces',
    resetDone: 'Les astuces contextuelles s’afficheront à nouveau.',
    actions: {
      cover: 'Combler',
      allocate: 'Répartir',
      discover: 'Découvrir',
      viewProrata: 'Voir le prorata',
      transfer: 'Transférer'
    },
    tips: {
      first_overspend:
        'Pas de panique : en Base Zéro, tu peux piocher dans une autre enveloppe avec Combler.',
      first_unallocated_income:
        'Il reste {{amount}} sans mission : place-les dans une enveloppe ou en épargne pour viser 0 €.',
      fab_long_press:
        'Astuce : maintiens le bouton + appuyé pour dicter ou scanner un ticket.',
      keypad_calculator:
        'Besoin d’additionner 2 articles ? Tape directement 12+8 sur le pavé numérique.',
      reimbursement_hint:
        'Tu avances des frais ? Active « Remboursement attendu » dans les options avancées.',
      split_expense_hint:
        'Un ticket qui mêle plusieurs catégories ? Utilise « Fractionner » dans les options.',
      fixed_charge_check:
        'Tape sur ✓ quand un prélèvement est passé sur ton compte pour garder ton solde juste.',
      shared_budget_split:
        'Les pastilles de couleur montrent qui a payé quoi — et tu peux calculer le prorata.',
      month_closing_hint:
        'Fin de mois proche : tu peux clôturer ton cycle et basculer tes restes en épargne.',
      envelope_rollover_hint:
        'Tu veux garder ce qu’il reste pour le mois prochain ? Active le report dans ses réglages.',
      envelope_to_savings_hint:
        'Il te reste du budget en fin de mois ? Transfère-le directement vers un objectif d’épargne.',
      subscriptions_hint:
        'Marque tes charges fixes récurrentes comme « Abonnement » pour voir leur coût annuel.',
      goal_asset_link_hint:
        'Lie un objectif d’épargne à un compte pour suivre ton patrimoine net sans double comptage.',
      privacy_mode_hint:
        'En public ? Active le Mode Discret (ou Alt+H) pour flouter tous tes montants instantanément.',
      command_palette_hint:
        'Cherche une dépense sur tous tes mois ou lance une action rapide depuis la loupe 🔍.',
      detailed_mode_hint:
        'Envie de plus de graphiques et d’indicateurs ? Passe en Mode Détaillé en haut de Synthèse.',
      period_swipe_hint:
        'Glisse à gauche ou à droite sur le sélecteur de mois pour naviguer dans ton historique.',
      offline_mode_hint:
        'Pas de réseau ? Continue à noter tes dépenses, Eparnio synchronisera tout au retour de la connexion.'
    }
  }
} as const;

export type TranslationSchema = typeof fr;

```

---

## `frontend/src/main.tsx`

```tsx
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import './index.css';
import { attachQueryCachePersister, hydrateQueryCache } from './lib/queryCachePersister';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      gcTime: 1000 * 60 * 60 * 24,
      networkMode: 'offlineFirst'
    }
  }
});

void hydrateQueryCache(queryClient);
attachQueryCachePersister(queryClient);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>
);

```

---

## `frontend/src/store/useAuthStore.ts`

```ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { clearPersistedQueryCache } from '../lib/queryCachePersister';
import type { UserProfile } from '../types/budget.types';
import { clearOfflineQueue } from '../utils/offlineQueue';

export interface AuthState {
  token: string | null;
  user: UserProfile | null;
  isAuthenticated: boolean;
  lastRecoveryKey: string | null;
  setSession: (token: string, user: UserProfile) => void;
  updateUser: (user: UserProfile) => void;
  setLastRecoveryKey: (recoveryKey: string | null) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      lastRecoveryKey: null,
      setSession: (token, user) =>
        set({
          token,
          user,
          isAuthenticated: true
        }),
      updateUser: (user) =>
        set((state) => ({
          ...state,
          user
        })),
      setLastRecoveryKey: (lastRecoveryKey) =>
        set({
          lastRecoveryKey
        }),
      clearSession: () => {
        void clearPersistedQueryCache();
        clearOfflineQueue();
        set({
          token: null,
          user: null,
          isAuthenticated: false,
          lastRecoveryKey: null
        });
      }
    }),
    {
      name: 'eparnio-auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<AuthState>;
        return {
          ...currentState,
          user: persisted.user ?? null,
          isAuthenticated: Boolean(persisted.isAuthenticated && persisted.user),
          token: null
        };
      }
    }
  )
);

```

---

## `frontend/src/store/useBudgetStore.ts`

```ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface BudgetSelectionState {
  activeBudgetId: string | null;
  setActiveBudgetId: (budgetId: string | null) => void;
}

export const useBudgetStore = create<BudgetSelectionState>()(
  persist(
    (set) => ({
      activeBudgetId: null,
      setActiveBudgetId: (activeBudgetId) => set({ activeBudgetId })
    }),
    {
      name: 'eparnio-budget-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

```

---

## `frontend/src/styles/designTokens.ts`

```ts
/**
 * Tokens de couleurs sémantiques Eparnio (miroir de `tailwind.config.js`)
 * pour les attributs SVG/Canvas (ex. `stroke`, graphiques) qui ne consomment pas de classes Tailwind.
 */
export const EPARNIO_COLORS = {
  bg: '#F6F7FB',
  surface: '#FFFFFF',
  violet: '#7C3AED',
  avatar: '#8B3DFF',
  blue: '#1D7DFA',
  info: '#3B82F6',
  green: '#22C55E',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  track: '#E5E7EB'
} as const;

```

---

## `frontend/src/sw-push.ts`

```ts
/// <reference lib="webworker" />

declare const self: ServiceWorkerGlobalScope;

self.addEventListener('push', (event: PushEvent) => {
  if (!event.data) return;
  try {
    const data = event.data.json() as {
      title?: string;
      body?: string;
      url?: string;
      tag?: string;
    };
    event.waitUntil(
      self.registration.showNotification(data.title || 'Eparnio', {
        body: data.body || '',
        tag: data.tag || 'eparnio-notification',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-192x192.png',
        data: { url: data.url || '/' },
      })
    );
  } catch {
    // Ignorer un payload invalide
  }
});

self.addEventListener('notificationclick', (event: NotificationEvent) => {
  event.notification.close();
  const targetUrl = (event.notification.data as { url?: string } | undefined)?.url || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          void client.focus();
          if ('navigate' in client) {
            return (client as WindowClient).navigate(targetUrl);
          }
          return client;
        }
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});

```

---

## `frontend/src/types/api.types.ts`

```ts
import type {
  BudgetPeriod,
  BudgetSpace,
  ContributionSplitResult,
  EnvelopeItem,
  PeriodAnalytics,
  SavingsGoalItem,
  TransactionItem,
  UserProfile
} from './budget.types';

export interface ApiErrorDetail {
  location?: string;
  path?: string;
  message: string;
}

export interface ApiErrorResponse {
  status: 'error';
  message: string;
  details?: ApiErrorDetail[];
}

export interface AuthSessionResponse {
  status: 'ok';
  token: string;
  recoveryKey?: string;
  user: UserProfile;
  defaultBudget?: BudgetSpace;
}

export interface UserResponsePayload {
  status: 'ok';
  user: UserProfile;
}

export interface MessageResponsePayload {
  status: 'ok';
  message: string;
}

export interface PasswordUpdateResponse extends MessageResponsePayload {
  token?: string;
}

export interface RegenerateRecoveryKeyResponse {
  status: 'ok';
  recoveryKey: string;
  user: UserProfile;
}

export interface BudgetsListResponse {
  status: 'ok';
  budgets: BudgetSpace[];
}

export interface BudgetResponsePayload {
  status: 'ok';
  budget: BudgetSpace;
}

export interface BudgetInviteResponse {
  status: 'ok';
  inviteCode: string;
  inviteExpiresAt?: string;
  budget: BudgetSpace;
}

export interface JoinBudgetResponse {
  status: 'ok';
  alreadyMember: boolean;
  budget: BudgetSpace;
}

export interface ContributionSplitResponse {
  status: 'ok';
  budget: BudgetSpace;
  split: ContributionSplitResult;
  period?: BudgetPeriod;
}

export interface RemoveMemberResponse {
  status: 'ok';
  removedUserId: string;
  budget: BudgetSpace;
}

export interface PeriodWithEnvelopesResponse {
  status: 'ok';
  period: BudgetPeriod;
  envelopes: EnvelopeItem[];
}

export interface ClosePeriodResponse {
  status: 'ok';
  closedPeriod: BudgetPeriod;
  nextPeriod: BudgetPeriod;
  nextEnvelopes: EnvelopeItem[];
  updatedGoals: SavingsGoalItem[];
  transferredTotal: number;
}

export interface EnvelopesListResponse {
  status: 'ok';
  envelopes: EnvelopeItem[];
  period: BudgetPeriod;
}

export interface EnvelopeMutationResponse {
  status: 'ok';
  envelope: EnvelopeItem;
  period: BudgetPeriod;
  goal?: SavingsGoalItem;
}

export interface EnvelopeDeleteResponse {
  status: 'ok';
  deletedId: string;
  period: BudgetPeriod;
  goal?: SavingsGoalItem;
}

export interface EnvelopesReorderResponse {
  status: 'ok';
  envelopes: EnvelopeItem[];
}

export interface TransactionsListResponse {
  status: 'ok';
  transactions: TransactionItem[];
}

export interface TransactionMutationResponse {
  status: 'ok';
  transaction: TransactionItem;
  envelope: EnvelopeItem;
  period: BudgetPeriod;
  goal?: SavingsGoalItem;
}

export interface TransactionDeleteResponse {
  status: 'ok';
  deletedId: string;
  envelope: EnvelopeItem;
  period: BudgetPeriod;
  goal?: SavingsGoalItem;
}

export interface GoalsListResponse {
  status: 'ok';
  goals: SavingsGoalItem[];
}

export interface GoalMutationResponse {
  status: 'ok';
  goal: SavingsGoalItem;
}

export interface GoalDeleteResponse {
  status: 'ok';
  deletedId: string;
}

export interface GoalWithdrawalDeleteResponse {
  status: 'ok';
  deletedId: string;
  goal: SavingsGoalItem;
}

export interface PeriodAnalyticsResponse {
  status: 'ok';
  analytics: PeriodAnalytics;
}

```

---

## `frontend/src/types/budget.types.ts`

```ts
export type CurrencyCode = 'EUR';
export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'fr' | 'en';
export type DefaultTabId = 'revenus' | 'depenses' | 'enveloppes' | 'epargne' | 'budget';
export type BudgetViewMode = 'essential' | 'advanced';

export type DashboardWidgetId =
  | 'cash_flow'
  | 'daily_budget'
  | 'allocation_donut'
  | 'zero_based_banner'
  | 'serenity_score'
  | 'envelope_breakdown'
  | 'envelope_recalibration'
  | 'envelopes_at_risk'
  | 'pace_projection'
  | 'trends'
  | 'anomalies'
  | 'tags'
  | 'member_breakdown'
  | 'shared_activity'
  | 'weekly_digest'
  | 'habit_milestones'
  | 'checking_account'
  | 'reimbursements'
  | 'export_actions';

export type DashboardSubViewId = 'calendrier' | 'patrimoine';
export type BudgetSubViewId = 'aujourdhui' | 'synthese' | 'calendrier' | 'patrimoine';

export interface DashboardLayout {
  order?: DashboardWidgetId[];
  hidden?: DashboardWidgetId[];
  hiddenSubViews?: DashboardSubViewId[];
}

export interface UserPreferences {
  currency: CurrencyCode;
  budgetStartDay: number;
  theme: ThemeMode;
  defaultTab?: DefaultTabId;
  budgetViewMode?: BudgetViewMode;
  dashboardLayout?: DashboardLayout;
  pinnedEnvelopeNames?: string[];
  defaultBudgetSubView?: BudgetSubViewId;
  language?: LanguageCode;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarEmoji: string;
  recoveryKeyHint?: string;
  hasBiometrics?: boolean;
  hasCompletedOnboarding: boolean;
  preferences: UserPreferences;
  notificationPreferences?: {
    dailyReminderEnabled: boolean;
    dailyReminderHour: string;
    upcomingDueAlertEnabled: boolean;
    envelopeThresholdAlertEnabled: boolean;
    envelopeThresholdPercent?: 75 | 80 | 90;
    sharedActivityAlertEnabled?: boolean;
    weeklyDigestEnabled?: boolean;
    weeklyDigestDay?: number;
    weeklyDigestHour?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export type BudgetType = 'personal' | 'shared';
export type ContributionMode = 'equal_50_50' | 'income_prorata' | 'custom';
export type BudgetMemberRole = 'owner' | 'editor' | 'viewer';
export type AllocationTargetPreset = 'classic' | 'tight' | 'saver' | 'custom';

export interface AllocationTarget {
  preset: AllocationTargetPreset;
  fixedPct: number;
  variablePct: number;
  savingsPct: number;
}

export interface QuickTemplateItem {
  id: string;
  label: string;
  envelopeName: string;
  defaultAmount?: number;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
}

export interface BudgetMember {
  userId: string;
  role: BudgetMemberRole;
  color: string;
  declaredMonthlyIncome: number;
  joinedAt: string;
  displayName?: string;
  avatarEmoji?: string;
  email?: string;
}

export interface ContributionSplitMemberItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  declaredMonthlyIncome: number;
  sharePercentage: number;
  recommendedContribution: number;
}

export interface ContributionSplitResult {
  mode: ContributionMode;
  targetAmount: number;
  totalDeclaredIncome: number;
  members: ContributionSplitMemberItem[];
}

export interface BudgetSpace {
  id: string;
  name: string;
  type: BudgetType;
  ownerId: string;
  contributionMode: ContributionMode;
  members: BudgetMember[];
  inviteCode?: string;
  inviteExpiresAt?: string;
  budgetStartDay: number;
  allocationTarget?: AllocationTarget;
  quickTemplates?: QuickTemplateItem[];
  createdAt?: string;
  updatedAt?: string;
}

export type PillarType = 'income' | 'fixed_charge' | 'variable_envelope' | 'savings';

export interface BudgetPeriodSummary {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  plannedSavings: number;
  spentVariables: number;
  remainingToAllocate: number;
  remainingToLive: number;
}

export interface BudgetPeriod {
  id: string;
  budgetId: string;
  year: number;
  month: number;
  label: string;
  startDate: string;
  endDate: string;
  closedAt?: string;
  summary: BudgetPeriodSummary;
  createdAt?: string;
  updatedAt?: string;
}

export type RolloverMode = 'positive_only' | 'both';
export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface EnvelopeItem {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  pillar: PillarType;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled?: boolean;
  rolloverMode?: RolloverMode;
  rolloverAmount?: number;
  previousEnvelopeId?: string;
  date: string;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceEndDate?: string;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: string;
  linkedGoalId?: string;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export type TransactionType = 'expense' | 'income' | 'transfer';

export type ReimbursementStatus = 'none' | 'expected' | 'partial' | 'reimbursed';

export interface TransactionItem {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  envelopeId: string;
  authorId: string;
  paidByUserId: string;
  type: TransactionType;
  amount: number;
  label: string;
  date: string;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  reimbursementStatus?: ReimbursementStatus;
  reimbursementExpectedAmount?: number;
  reimbursedAmount?: number;
  reimbursementFrom?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PendingReimbursementItem extends TransactionItem {
  remainingAmount: number;
  envelopeName: string;
  envelopeIcon: string;
  envelopeColor: string;
}

export interface SavingsWithdrawalItem {
  id: string;
  amount: number;
  label: string;
  date: string;
  memberId?: string;
  notes?: string;
  tags?: string[];
  splitGroupId?: string;
  createdAt?: string;
}

export interface GoalProjection {
  averageMonthlyContribution3m: number;
  estimatedCompletionDate: string | null;
  monthsToTarget: number | null;
}

export interface SavingsGoalItem {
  id: string;
  budgetId: string;
  name: string;
  icon: string;
  color: string;
  targetAmount: number;
  initialAmount: number;
  currentAmount: number;
  deadline?: string;
  assetAccountId?: string;
  withdrawals?: SavingsWithdrawalItem[];
  projection?: GoalProjection;
  order: number;
  variance?: {
    previousAmount: number;
    deltaAmount: number;
    deltaPercent: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface CashFlowAnalytics {
  plannedIncome: number;
  plannedFixedCharges: number;
  plannedEnvelopes: number;
  spentVariables: number;
  plannedSavings: number;
  remainingToLive: number;
}

export interface DailyBudgetAnalytics {
  startDate: string;
  endDate: string;
  referenceDate: string;
  totalDays: number;
  daysRemaining: number;
  remainingToLive: number;
  dailyAmount: number;
}

export interface AllocationSliceItem {
  key: 'fixed' | 'variable' | 'savings';
  label: string;
  color: string;
  amount: number;
  percentage: number;
  incomeSharePercentage: number;
}

export interface AllocationAnalytics {
  totalOutflows: number;
  plannedIncome: number;
  items: AllocationSliceItem[];
}

export interface ZeroBasedAnalytics {
  plannedIncome: number;
  totalAllocated: number;
  remainingToAllocate: number;
  isBalanced: boolean;
}

export interface MemberBreakdownItem {
  userId: string;
  displayName: string;
  avatarEmoji: string;
  color: string;
  role: string;
  incomeContributed: number;
  fixedChargesPaid: number;
  variableExpensesPaid: number;
  savingsContributed: number;
  expensesPaid: number;
  netBalance: number;
  incomeSharePercentage: number;
  expensesSharePercentage: number;
}

export type AgeOfMoneyStatus = 'learning' | 'tight' | 'growing' | 'target_reached';

export interface AgeOfMoneyAnalytics {
  ageDays: number | null;
  status: AgeOfMoneyStatus;
  sampleSize: number;
  minSamples: number;
  inflowsCount: number;
  deltaDays: number | null;
}

export interface EnvelopeComparisonItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentSpent: number;
  previousMonthSpent: number | null;
  average3mSpent: number | null;
  deltaVsPrevious: number | null;
  deltaVsAverage3m: number | null;
  percentVsAverage3m: number | null;
}

export type SerenityLevelKey = 'serein' | 'solide' | 'en_construction' | 'nouveau_depart';

export interface SerenityPillarItem {
  key: 'zero_based' | 'envelopes' | 'allocation' | 'savings' | 'runway';
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface SerenityTipItem {
  pillarKey: SerenityPillarItem['key'];
  message: string;
  potentialGain: number;
  actionTab?: 'envelopes' | 'savings' | 'expenses' | 'budget';
}

export interface SerenityHistoryPoint {
  periodId: string;
  month: number;
  year: number;
  label: string;
  score: number;
}

export interface SerenityScoreAnalytics {
  status: 'ready' | 'insufficient_data';
  score: number | null;
  level: SerenityLevelKey | null;
  levelLabel: string;
  levelDescription: string;
  deltaFromPreviousMonth: number | null;
  pillars: SerenityPillarItem[];
  tips: SerenityTipItem[];
  allocationComparison: {
    target: AllocationTarget;
    actual: {
      fixedPct: number;
      variablePct: number;
      savingsPct: number;
    };
  };
  history: SerenityHistoryPoint[];
}

export interface EnvelopeRecalibrationSuggestion {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  average3mSpent: number;
  suggestedAllocated: number;
  deltaAmount: number;
  deltaPercent: number;
  direction: 'underestimated' | 'overestimated';
  historyMonthsCount: number;
}

export interface PeriodAnalytics {
  periodId: string;
  budgetId: string;
  budgetType: BudgetType;
  cashFlow: CashFlowAnalytics;
  dailyBudget: DailyBudgetAnalytics;
  allocation: AllocationAnalytics;
  zeroBased: ZeroBasedAnalytics;
  memberBreakdown: MemberBreakdownItem[];
  serenityScore?: SerenityScoreAnalytics;
  recalibrationSuggestions?: EnvelopeRecalibrationSuggestion[];
  ageOfMoney?: AgeOfMoneyAnalytics;
  envelopeComparisons?: EnvelopeComparisonItem[];
}

```

---

## `frontend/src/types/prediction.types.ts`

```ts
export type PredictionConfidence = 'low' | 'medium' | 'high';

export interface EnvelopeLandingPrediction {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  rolloverAmount: number;
  effectiveBudget: number;
  currentSpent: number;
  projectedSpent: number;
  projectedDelta: number;
  willOverrun: boolean;
  estimatedOverrunDate: string | null;
  confidence: PredictionConfidence;
}

export interface EndOfMonthLanding {
  daysElapsed: number;
  daysTotal: number;
  daysRemaining: number;
  unpaidFixedChargesRemaining: number;
  currentRemainingToLive: number;
  projectedRemainingToLive: number;
  atRiskEnvelopesCount: number;
  envelopes: EnvelopeLandingPrediction[];
}

export interface NextMonthCalibrationItem {
  envelopeId: string;
  name: string;
  icon: string;
  color: string;
  currentAllocated: number;
  suggestedAllocated: number;
  delta: number;
  monthsUsed: number;
  seasonalAdjusted: boolean;
  reasonCode: 'weighted_median' | 'seasonal_match' | 'insufficient_history';
  confidence: PredictionConfidence;
}

export interface IncomeRangePrediction {
  hasVariableIncome: boolean;
  monthsUsed: number;
  conservative: number;
  median: number;
  optimistic: number;
  plannedFixedCharges: number;
  coversFixedCharges: boolean;
  safetyMargin: number;
}

export interface HiddenRecurringCandidate {
  key: string;
  label: string;
  envelopeId: string | null;
  envelopeName: string | null;
  averageAmount: number;
  occurrences: number;
  monthsSpan: number;
  estimatedDayOfMonth: number;
  lastDate: string;
  pillar: 'fixed_charge' | 'variable_envelope';
}

export interface PeriodPredictionsResult {
  periodId: string;
  budgetId: string;
  hasEnoughHistory: boolean;
  completedMonthsCount: number;
  confidence: PredictionConfidence;
  landing: EndOfMonthLanding;
  nextMonthCalibration: NextMonthCalibrationItem[];
  incomeRange: IncomeRangePrediction;
  hiddenRecurring: HiddenRecurringCandidate[];
}

export interface PeriodPredictionsResponse {
  status: string;
  predictions: PeriodPredictionsResult;
}

```

---

## `frontend/src/vite-env.d.ts`

```ts
/// <reference types="vite/client" />

```

---

## `frontend/tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eparnio: {
          bg: '#F6F7FB',
          surface: '#FFFFFF',
          violet: '#7C3AED',
          avatar: '#8B3DFF',
          blue: '#1D7DFA',
          info: '#3B82F6',
          green: '#22C55E',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          track: '#E5E7EB'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(15, 23, 42, 0.05)'
      }
    }
  },
  plugins: []
};

```

---

## `frontend/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "vite.config.ts"]
}

```

---

## `frontend/vercel.json`

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(self), geolocation=(), payment=()" },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains" },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://*.onrender.com https://*.vercel.app https://cdn.jsdelivr.net; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
        }
      ]
    }
  ]
}

```

---

## `frontend/vite.config.ts`

```ts
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const parsedPort = Number(env.VITE_PORT);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 5173;
  const apiProxyTarget = env.VITE_API_PROXY_TARGET?.trim() || 'http://localhost:4000';

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: false,
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,woff2}'],
          importScripts: ['/push-sw.js']
        }
      })
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/scheduler/')
            ) {
              return 'vendor-react';
            }
            if (
              id.includes('/@tanstack/react-query') ||
              id.includes('/axios/') ||
              id.includes('/zustand/')
            ) {
              return 'vendor-query';
            }
            if (
              id.includes('/recharts/') ||
              id.includes('/d3-') ||
              id.includes('/lodash') ||
              id.includes('/victory-vendor/')
            ) {
              return 'vendor-charts';
            }
            if (id.includes('/lucide-react/')) {
              return 'vendor-icons';
            }
            return undefined;
          }
        }
      }
    },
    server: {
      port,
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true
        }
      }
    }
  };
});

```

---

## `frontend/vitest.config.ts`

```ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/__tests__/setup.ts'],
    include: ['src/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/__tests__/**', 'src/main.tsx']
    }
  }
});

```
