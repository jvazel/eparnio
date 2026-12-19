# Eparnio — Android (Capacitor & Widgets Natifs)

> Export généré automatiquement pour NotebookLM — **64 fichiers**.

## Table des matières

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
- `frontend/android/.gitignore`
- `frontend/android/app/.gitignore`
- `frontend/android/app/build.gradle`
- `frontend/android/app/capacitor.build.gradle`
- `frontend/android/app/proguard-rules.pro`
- `frontend/android/app/src/androidTest/java/com/getcapacitor/myapp/ExampleInstrumentedTest.java`
- `frontend/android/app/src/main/AndroidManifest.xml`
- `frontend/android/app/src/main/java/com/eparnio/app/DailyBudgetWidgetProvider.kt`
- `frontend/android/app/src/main/java/com/eparnio/app/EnvelopesWidgetProvider.kt`
- `frontend/android/app/src/main/java/com/eparnio/app/MainActivity.java`
- `frontend/android/app/src/main/java/com/eparnio/app/QuickActionsWidgetProvider.kt`
- `frontend/android/app/src/main/java/com/eparnio/app/WidgetBridgePlugin.kt`
- `frontend/android/app/src/main/res/drawable/ic_launcher_background.xml`
- `frontend/android/app/src/main/res/drawable/ic_launcher_foreground.xml`
- `frontend/android/app/src/main/res/drawable/widget_badge_purple.xml`
- `frontend/android/app/src/main/res/drawable/widget_bg_card.xml`
- `frontend/android/app/src/main/res/drawable/widget_btn_pill.xml`
- `frontend/android/app/src/main/res/drawable/widget_btn_pill_blue.xml`
- `frontend/android/app/src/main/res/drawable/widget_btn_primary.xml`
- `frontend/android/app/src/main/res/drawable/widget_info_pill.xml`
- `frontend/android/app/src/main/res/drawable/widget_progress_amber.xml`
- `frontend/android/app/src/main/res/drawable/widget_progress_green.xml`
- `frontend/android/app/src/main/res/drawable/widget_progress_red.xml`
- `frontend/android/app/src/main/res/layout/activity_main.xml`
- `frontend/android/app/src/main/res/layout/widget_daily_budget.xml`
- `frontend/android/app/src/main/res/layout/widget_envelopes.xml`
- `frontend/android/app/src/main/res/layout/widget_quick_actions.xml`
- `frontend/android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`
- `frontend/android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml`
- `frontend/android/app/src/main/res/values/ic_launcher_background.xml`
- `frontend/android/app/src/main/res/values/strings.xml`
- `frontend/android/app/src/main/res/values/styles.xml`
- `frontend/android/app/src/main/res/xml/file_paths.xml`
- `frontend/android/app/src/main/res/xml/widget_daily_budget_info.xml`
- `frontend/android/app/src/main/res/xml/widget_envelopes_info.xml`
- `frontend/android/app/src/main/res/xml/widget_quick_actions_info.xml`
- `frontend/android/app/src/test/java/com/getcapacitor/myapp/ExampleUnitTest.java`
- `frontend/android/build.gradle`
- `frontend/android/capacitor.settings.gradle`
- `frontend/android/gradle.properties`
- `frontend/android/gradle/gradle-daemon-jvm.properties`
- `frontend/android/gradlew`
- `frontend/android/gradlew.bat`
- `frontend/android/settings.gradle`
- `frontend/android/variables.gradle`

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

## `frontend/android-widgets/res/drawable/widget_badge_purple.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="14dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>
```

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

## `frontend/android-widgets/res/drawable/widget_btn_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>
```

## `frontend/android-widgets/res/drawable/widget_btn_pill_blue.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#EFF6FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#BFDBFE" />
</shape>
```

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

## `frontend/android-widgets/res/drawable/widget_info_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FFFFFF" />
    <corners android:radius="12dp" />
    <stroke android:width="1dp" android:color="#E2E8F0" />
</shape>
```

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

## `frontend/android/.gitignore`

```
# Using Android gitignore template: https://github.com/github/gitignore/blob/HEAD/Android.gitignore

# Built application files
*.apk
*.aar
*.ap_
*.aab

# Files for the ART/Dalvik VM
*.dex

# Java class files
*.class

# Generated files
bin/
gen/
out/
#  Uncomment the following line in case you need and you don't have the release build type files in your app
# release/

# Gradle files
.gradle/
build/

# Local configuration file (sdk path, etc)
local.properties

# Proguard folder generated by Eclipse
proguard/

# Log Files
*.log

# Android Studio Navigation editor temp files
.navigation/

# Android Studio captures folder
captures/

# IntelliJ
*.iml
.idea/workspace.xml
.idea/tasks.xml
.idea/gradle.xml
.idea/assetWizardSettings.xml
.idea/dictionaries
.idea/libraries
# Android Studio 3 in .gitignore file.
.idea/caches
.idea/modules.xml
# Comment next line if keeping position of elements in Navigation Editor is relevant for you
.idea/navEditor.xml

# Keystore files
# Uncomment the following lines if you do not want to check your keystore files in.
#*.jks
#*.keystore

# External native build folder generated in Android Studio 2.2 and later
.externalNativeBuild
.cxx/

# Google Services (e.g. APIs or Firebase)
# google-services.json

# Freeline
freeline.py
freeline/
freeline_project_description.json

# fastlane
fastlane/report.xml
fastlane/Preview.html
fastlane/screenshots
fastlane/test_output
fastlane/readme.md

# Version control
vcs.xml

# lint
lint/intermediates/
lint/generated/
lint/outputs/
lint/tmp/
# lint/reports/

# Android Profiling
*.hprof

# Cordova plugins for Capacitor
capacitor-cordova-android-plugins

# Copied web assets
app/src/main/assets/public

# Generated Config files
app/src/main/assets/capacitor.config.json
app/src/main/assets/capacitor.plugins.json
app/src/main/res/xml/config.xml
```

## `frontend/android/app/.gitignore`

```
/build/*
!/build/.npmkeep
```

## `frontend/android/app/build.gradle`

```groovy
apply plugin: 'com.android.application'
apply plugin: 'org.jetbrains.kotlin.android'

android {
    namespace "com.eparnio.app"
    compileSdk rootProject.ext.compileSdkVersion
    defaultConfig {
        applicationId "com.eparnio.app"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        versionCode 1
        versionName "0.14.3"
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
        aaptOptions {
             // Files and dirs to omit from the packaged assets dir, modified to accommodate modern web apps.
             // Default: https://android.googlesource.com/platform/frameworks/base/+/282e181b58cf72b6ca770dc7ca5f91f135444502/tools/aapt/AaptAssets.cpp#61
            ignoreAssetsPattern '!.svn:!.git:!.ds_store:!*.scc:.*:!CVS:!thumbs.db:!picasa.ini:!*~'
        }
    }
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    kotlinOptions {
        jvmTarget = '17'
    }
}

repositories {
    flatDir{
        dirs '../capacitor-cordova-android-plugins/src/main/libs', 'libs'
    }
}

dependencies {
    implementation fileTree(include: ['*.jar'], dir: 'libs')
    implementation "androidx.appcompat:appcompat:$androidxAppCompatVersion"
    implementation "androidx.coordinatorlayout:coordinatorlayout:$androidxCoordinatorLayoutVersion"
    implementation "androidx.core:core-splashscreen:$coreSplashScreenVersion"
    implementation project(':capacitor-android')
    testImplementation "junit:junit:$junitVersion"
    androidTestImplementation "androidx.test.ext:junit:$androidxJunitVersion"
    androidTestImplementation "androidx.test.espresso:espresso-core:$androidxEspressoCoreVersion"
    implementation project(':capacitor-cordova-android-plugins')
}

apply from: 'capacitor.build.gradle'

try {
    def servicesJSON = file('google-services.json')
    if (servicesJSON.text) {
        apply plugin: 'com.google.gms.google-services'
    }
} catch(Exception e) {
    logger.info("google-services.json not found, google-services plugin not applied. Push Notifications won't work")
}
```

## `frontend/android/app/capacitor.build.gradle`

```groovy
// DO NOT EDIT THIS FILE! IT IS GENERATED EACH TIME "capacitor update" IS RUN

android {
  compileOptions {
      sourceCompatibility JavaVersion.VERSION_17
      targetCompatibility JavaVersion.VERSION_17
  }
}

apply from: "../capacitor-cordova-android-plugins/cordova.variables.gradle"
dependencies {
    implementation project(':capacitor-app')

}


if (hasProperty('postBuildExtras')) {
  postBuildExtras()
}
```

## `frontend/android/app/proguard-rules.pro`

```
# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile
```

## `frontend/android/app/src/androidTest/java/com/getcapacitor/myapp/ExampleInstrumentedTest.java`

```java
package com.getcapacitor.myapp;

import static org.junit.Assert.*;

import android.content.Context;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import org.junit.Test;
import org.junit.runner.RunWith;

/**
 * Instrumented test, which will execute on an Android device.
 *
 * @see <a href="http://d.android.com/tools/testing">Testing documentation</a>
 */
@RunWith(AndroidJUnit4.class)
public class ExampleInstrumentedTest {

    @Test
    public void useAppContext() throws Exception {
        // Context of the app under test.
        Context appContext = InstrumentationRegistry.getInstrumentation().getTargetContext();

        assertEquals("com.getcapacitor.app", appContext.getPackageName());
    }
}
```

## `frontend/android/app/src/main/AndroidManifest.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">

        <activity
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:name=".MainActivity"
            android:label="@string/title_activity_main"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:launchMode="singleTask"
            android:exported="true">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="eparnio" android:host="quick-add" />
            </intent-filter>

        </activity>

        <receiver
            android:name=".DailyBudgetWidgetProvider"
            android:exported="true"
            android:label="Eparnio — Budget du jour">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_daily_budget_info" />
        </receiver>

        <receiver
            android:name=".QuickActionsWidgetProvider"
            android:exported="true"
            android:label="Eparnio — Ajout rapide">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_quick_actions_info" />
        </receiver>

        <receiver
            android:name=".EnvelopesWidgetProvider"
            android:exported="true"
            android:label="Eparnio — Mes Enveloppes">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_envelopes_info" />
        </receiver>

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths"></meta-data>
        </provider>
    </application>

    <!-- Permissions -->

    <uses-permission android:name="android.permission.INTERNET" />
</manifest>
```

## `frontend/android/app/src/main/java/com/eparnio/app/DailyBudgetWidgetProvider.kt`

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

## `frontend/android/app/src/main/java/com/eparnio/app/EnvelopesWidgetProvider.kt`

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

## `frontend/android/app/src/main/java/com/eparnio/app/MainActivity.java`

```java
package com.eparnio.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WidgetBridgePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
```

## `frontend/android/app/src/main/java/com/eparnio/app/QuickActionsWidgetProvider.kt`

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

## `frontend/android/app/src/main/java/com/eparnio/app/WidgetBridgePlugin.kt`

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

## `frontend/android/app/src/main/res/drawable/ic_launcher_background.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <gradient
        android:angle="315"
        android:startColor="#7C3AED"
        android:endColor="#1D7DFA"
        android:type="linear" />
</shape>
```

## `frontend/android/app/src/main/res/drawable/ic_launcher_foreground.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="512"
    android:viewportHeight="512">
    <group
        android:pivotX="256"
        android:pivotY="256"
        android:scaleX="0.72"
        android:scaleY="0.72">
        <!-- Enveloppe blanche -->
        <path
            android:fillColor="#FFFFFF"
            android:pathData="M132,156 L380,156 A36,36 0 0,1 416,192 L416,340 A36,36 0 0,1 380,376 L132,376 A36,36 0 0,1 96,340 L96,192 A36,36 0 0,1 132,156 Z" />
        <!-- Rabat de l'enveloppe -->
        <path
            android:fillColor="#00000000"
            android:pathData="M114,176 L256,278 L398,176"
            android:strokeWidth="18"
            android:strokeColor="#CBD5E1"
            android:strokeLineCap="round"
            android:strokeLineJoin="round" />
        <!-- Badge vert émeraude avec bordure blanche -->
        <path
            android:fillColor="#22C55E"
            android:pathData="M384,102 A54,54 0 1,0 384,210 A54,54 0 1,0 384,102 Z"
            android:strokeWidth="10"
            android:strokeColor="#FFFFFF" />
        <!-- Coche blanche -->
        <path
            android:fillColor="#00000000"
            android:pathData="M360,156 L376,172 L408,140"
            android:strokeWidth="14"
            android:strokeColor="#FFFFFF"
            android:strokeLineCap="round"
            android:strokeLineJoin="round" />
    </group>
</vector>
```

## `frontend/android/app/src/main/res/drawable/widget_badge_purple.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="14dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>
```

## `frontend/android/app/src/main/res/drawable/widget_bg_card.xml`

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

## `frontend/android/app/src/main/res/drawable/widget_btn_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#F3E8FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#DDD6FE" />
</shape>
```

## `frontend/android/app/src/main/res/drawable/widget_btn_pill_blue.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#EFF6FF" />
    <corners android:radius="22dp" />
    <stroke android:width="1dp" android:color="#BFDBFE" />
</shape>
```

## `frontend/android/app/src/main/res/drawable/widget_btn_primary.xml`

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

## `frontend/android/app/src/main/res/drawable/widget_info_pill.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
    <solid android:color="#FFFFFF" />
    <corners android:radius="12dp" />
    <stroke android:width="1dp" android:color="#E2E8F0" />
</shape>
```

## `frontend/android/app/src/main/res/drawable/widget_progress_amber.xml`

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

## `frontend/android/app/src/main/res/drawable/widget_progress_green.xml`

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

## `frontend/android/app/src/main/res/drawable/widget_progress_red.xml`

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

## `frontend/android/app/src/main/res/layout/activity_main.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <WebView
        android:layout_width="match_parent"
        android:layout_height="match_parent" />
</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

## `frontend/android/app/src/main/res/layout/widget_daily_budget.xml`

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

## `frontend/android/app/src/main/res/layout/widget_envelopes.xml`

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

## `frontend/android/app/src/main/res/layout/widget_quick_actions.xml`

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

## `frontend/android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
```

## `frontend/android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
```

## `frontend/android/app/src/main/res/values/ic_launcher_background.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#FFFFFF</color>
</resources>
```

## `frontend/android/app/src/main/res/values/strings.xml`

```xml
<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">Eparnio</string>
    <string name="title_activity_main">Eparnio</string>
    <string name="package_name">com.eparnio.app</string>
    <string name="custom_url_scheme">com.eparnio.app</string>
</resources>
```

## `frontend/android/app/src/main/res/values/styles.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>

    <!-- Base application theme. -->
    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">
        <!-- Customize your theme here. -->
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:background">@null</item>
    </style>


    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:background">@drawable/splash</item>
    </style>
</resources>
```

## `frontend/android/app/src/main/res/xml/file_paths.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <external-path name="my_images" path="." />
    <cache-path name="my_cache_images" path="." />
</paths>
```

## `frontend/android/app/src/main/res/xml/widget_daily_budget_info.xml`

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

## `frontend/android/app/src/main/res/xml/widget_envelopes_info.xml`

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

## `frontend/android/app/src/main/res/xml/widget_quick_actions_info.xml`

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

## `frontend/android/app/src/test/java/com/getcapacitor/myapp/ExampleUnitTest.java`

```java
package com.getcapacitor.myapp;

import static org.junit.Assert.*;

import org.junit.Test;

/**
 * Example local unit test, which will execute on the development machine (host).
 *
 * @see <a href="http://d.android.com/tools/testing">Testing documentation</a>
 */
public class ExampleUnitTest {

    @Test
    public void addition_isCorrect() throws Exception {
        assertEquals(4, 2 + 2);
    }
}
```

## `frontend/android/build.gradle`

```groovy
// Top-level build file where you can add configuration options common to all sub-projects/modules.

buildscript {
    
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:9.5.3'
        classpath 'org.jetbrains.kotlin:kotlin-gradle-plugin:2.2.10'
        classpath 'com.google.gms:google-services:4.4.0'

        // NOTE: Do not place your application dependencies here; they belong
        // in the individual module build.gradle files
    }
}

apply from: "variables.gradle"

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

task clean(type: Delete) {
    delete rootProject.buildDir
}
```

## `frontend/android/capacitor.settings.gradle`

```groovy
// DO NOT EDIT THIS FILE! IT IS GENERATED EACH TIME "capacitor update" IS RUN
include ':capacitor-android'
project(':capacitor-android').projectDir = new File('../node_modules/@capacitor/android/capacitor')

include ':capacitor-app'
project(':capacitor-app').projectDir = new File('../node_modules/@capacitor/app/android')
```

## `frontend/android/gradle.properties`

```properties
# Project-wide Gradle settings.

# IDE (e.g. Android Studio) users:
# Gradle settings configured through the IDE *will override*
# any settings specified in this file.

# For more details on how to configure your build environment visit
# http://www.gradle.org/docs/current/userguide/build_environment.html

# Specifies the JVM arguments used for the daemon process.
# The setting is particularly useful for tweaking memory settings.
org.gradle.jvmargs=-Xmx1536m

# When configured, Gradle will run in incubating parallel mode.
# This option should only be used with decoupled projects. More details, visit
# http://www.gradle.org/docs/current/userguide/multi_project_builds.html#sec:decoupled_projects
# org.gradle.parallel=true

# AndroidX package structure to make it clearer which packages are bundled with the
# Android operating system, and which are packaged with your app's APK
# https://developer.android.com/topic/libraries/support-library/androidx-rn
android.useAndroidX=true
android.defaults.buildfeatures.resvalues=true
android.sdk.defaultTargetSdkToCompileSdkIfUnset=false
android.enableAppCompileTimeRClass=false
android.usesSdkInManifest.disallowed=false
android.uniquePackageNames=false
android.dependency.useConstraints=true
android.r8.strictFullModeForKeepRules=false
android.r8.optimizedResourceShrinking=false
android.builtInKotlin=false
android.newDsl=false
```

## `frontend/android/gradle/gradle-daemon-jvm.properties`

```properties
#This file is generated by updateDaemonJvm
toolchainUrl.FREE_BSD.AARCH64=https\://api.foojay.io/disco/v3.0/ids/5b9591a15a17a2a590aa9c347d3c2cc0/redirect
toolchainUrl.FREE_BSD.X86_64=https\://api.foojay.io/disco/v3.0/ids/b2464ba80c230a71ce5ddafc5fef6ac1/redirect
toolchainUrl.LINUX.AARCH64=https\://api.foojay.io/disco/v3.0/ids/5b9591a15a17a2a590aa9c347d3c2cc0/redirect
toolchainUrl.LINUX.X86_64=https\://api.foojay.io/disco/v3.0/ids/b2464ba80c230a71ce5ddafc5fef6ac1/redirect
toolchainUrl.MAC_OS.AARCH64=https\://api.foojay.io/disco/v3.0/ids/8e3a8cffff6cb6225070c24826d27787/redirect
toolchainUrl.MAC_OS.X86_64=https\://api.foojay.io/disco/v3.0/ids/b72dff7fe21ab8aef871517ef12a3667/redirect
toolchainUrl.UNIX.AARCH64=https\://api.foojay.io/disco/v3.0/ids/5b9591a15a17a2a590aa9c347d3c2cc0/redirect
toolchainUrl.UNIX.X86_64=https\://api.foojay.io/disco/v3.0/ids/b2464ba80c230a71ce5ddafc5fef6ac1/redirect
toolchainUrl.WINDOWS.AARCH64=https\://api.foojay.io/disco/v3.0/ids/72d85c5e7c5049b9755b2c360b111cd5/redirect
toolchainUrl.WINDOWS.X86_64=https\://api.foojay.io/disco/v3.0/ids/3ebfa4ecec5ee0165895f2bc0adf3ba9/redirect
toolchainVendor=JETBRAINS
toolchainVersion=17
```

## `frontend/android/gradlew`

```
#!/bin/sh

#
# Copyright © 2015-2021 the original authors.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#      https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
#

##############################################################################
#
#   Gradle start up script for POSIX generated by Gradle.
#
#   Important for running:
#
#   (1) You need a POSIX-compliant shell to run this script. If your /bin/sh is
#       noncompliant, but you have some other compliant shell such as ksh or
#       bash, then to run this script, type that shell name before the whole
#       command line, like:
#
#           ksh Gradle
#
#       Busybox and similar reduced shells will NOT work, because this script
#       requires all of these POSIX shell features:
#         * functions;
#         * expansions «$var», «${var}», «${var:-default}», «${var+SET}»,
#           «${var#prefix}», «${var%suffix}», and «$( cmd )»;
#         * compound commands having a testable exit status, especially «case»;
#         * various built-in commands including «command», «set», and «ulimit».
#
#   Important for patching:
#
#   (2) This script targets any POSIX shell, so it avoids extensions provided
#       by Bash, Ksh, etc; in particular arrays are avoided.
#
#       The "traditional" practice of packing multiple parameters into a
#       space-separated string is a well documented source of bugs and security
#       problems, so this is (mostly) avoided, by progressively accumulating
#       options in "$@", and eventually passing that to Java.
#
#       Where the inherited environment variables (DEFAULT_JVM_OPTS, JAVA_OPTS,
#       and GRADLE_OPTS) rely on word-splitting, this is performed explicitly;
#       see the in-line comments for details.
#
#       There are tweaks for specific operating systems such as AIX, CygWin,
#       Darwin, MinGW, and NonStop.
#
#   (3) This script is generated from the Groovy template
#       https://github.com/gradle/gradle/blob/HEAD/subprojects/plugins/src/main/resources/org/gradle/api/internal/plugins/unixStartScript.txt
#       within the Gradle project.
#
#       You can find Gradle at https://github.com/gradle/gradle/.
#
##############################################################################

# Attempt to set APP_HOME

# Resolve links: $0 may be a link
app_path=$0

# Need this for daisy-chained symlinks.
while
    APP_HOME=${app_path%"${app_path##*/}"}  # leaves a trailing /; empty if no leading path
    [ -h "$app_path" ]
do
    ls=$( ls -ld "$app_path" )
    link=${ls#*' -> '}
    case $link in             #(
      /*)   app_path=$link ;; #(
      *)    app_path=$APP_HOME$link ;;
    esac
done

# This is normally unused
# shellcheck disable=SC2034
APP_BASE_NAME=${0##*/}
APP_HOME=$( cd "${APP_HOME:-./}" && pwd -P ) || exit

# Use the maximum available, or set MAX_FD != -1 to use that value.
MAX_FD=maximum

warn () {
    echo "$*"
} >&2

die () {
    echo
    echo "$*"
    echo
    exit 1
} >&2

# OS specific support (must be 'true' or 'false').
cygwin=false
msys=false
darwin=false
nonstop=false
case "$( uname )" in                #(
  CYGWIN* )         cygwin=true  ;; #(
  Darwin* )         darwin=true  ;; #(
  MSYS* | MINGW* )  msys=true    ;; #(
  NONSTOP* )        nonstop=true ;;
esac

CLASSPATH=$APP_HOME/gradle/wrapper/gradle-wrapper.jar


# Determine the Java command to use to start the JVM.
if [ -n "$JAVA_HOME" ] ; then
    if [ -x "$JAVA_HOME/jre/sh/java" ] ; then
        # IBM's JDK on AIX uses strange locations for the executables
        JAVACMD=$JAVA_HOME/jre/sh/java
    else
        JAVACMD=$JAVA_HOME/bin/java
    fi
    if [ ! -x "$JAVACMD" ] ; then
        die "ERROR: JAVA_HOME is set to an invalid directory: $JAVA_HOME

Please set the JAVA_HOME variable in your environment to match the
location of your Java installation."
    fi
else
    JAVACMD=java
    if ! command -v java >/dev/null 2>&1
    then
        die "ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.

Please set the JAVA_HOME variable in your environment to match the
location of your Java installation."
    fi
fi

# Increase the maximum file descriptors if we can.
if ! "$cygwin" && ! "$darwin" && ! "$nonstop" ; then
    case $MAX_FD in #(
      max*)
        # In POSIX sh, ulimit -H is undefined. That's why the result is checked to see if it worked.
        # shellcheck disable=SC3045
        MAX_FD=$( ulimit -H -n ) ||
            warn "Could not query maximum file descriptor limit"
    esac
    case $MAX_FD in  #(
      '' | soft) :;; #(
      *)
        # In POSIX sh, ulimit -n is undefined. That's why the result is checked to see if it worked.
        # shellcheck disable=SC3045
        ulimit -n "$MAX_FD" ||
            warn "Could not set maximum file descriptor limit to $MAX_FD"
    esac
fi

# Collect all arguments for the java command, stacking in reverse order:
#   * args from the command line
#   * the main class name
#   * -classpath
#   * -D...appname settings
#   * --module-path (only if needed)
#   * DEFAULT_JVM_OPTS, JAVA_OPTS, and GRADLE_OPTS environment variables.

# For Cygwin or MSYS, switch paths to Windows format before running java
if "$cygwin" || "$msys" ; then
    APP_HOME=$( cygpath --path --mixed "$APP_HOME" )
    CLASSPATH=$( cygpath --path --mixed "$CLASSPATH" )

    JAVACMD=$( cygpath --unix "$JAVACMD" )

    # Now convert the arguments - kludge to limit ourselves to /bin/sh
    for arg do
        if
            case $arg in                                #(
              -*)   false ;;                            # don't mess with options #(
              /?*)  t=${arg#/} t=/${t%%/*}              # looks like a POSIX filepath
                    [ -e "$t" ] ;;                      #(
              *)    false ;;
            esac
        then
            arg=$( cygpath --path --ignore --mixed "$arg" )
        fi
        # Roll the args list around exactly as many times as the number of
        # args, so each arg winds up back in the position where it started, but
        # possibly modified.
        #
        # NB: a `for` loop captures its iteration list before it begins, so
        # changing the positional parameters here affects neither the number of
        # iterations, nor the values presented in `arg`.
        shift                   # remove old arg
        set -- "$@" "$arg"      # push replacement arg
    done
fi


# Add default JVM options here. You can also use JAVA_OPTS and GRADLE_OPTS to pass JVM options to this script.
DEFAULT_JVM_OPTS='"-Xmx64m" "-Xms64m"'

# Collect all arguments for the java command;
#   * $DEFAULT_JVM_OPTS, $JAVA_OPTS, and $GRADLE_OPTS can contain fragments of
#     shell script including quotes and variable substitutions, so put them in
#     double quotes to make sure that they get re-expanded; and
#   * put everything else in single quotes, so that it's not re-expanded.

set -- \
        "-Dorg.gradle.appname=$APP_BASE_NAME" \
        -classpath "$CLASSPATH" \
        org.gradle.wrapper.GradleWrapperMain \
        "$@"

# Stop when "xargs" is not available.
if ! command -v xargs >/dev/null 2>&1
then
    die "xargs is not available"
fi

# Use "xargs" to parse quoted args.
#
# With -n1 it outputs one arg per line, with the quotes and backslashes removed.
#
# In Bash we could simply go:
#
#   readarray ARGS < <( xargs -n1 <<<"$var" ) &&
#   set -- "${ARGS[@]}" "$@"
#
# but POSIX shell has neither arrays nor command substitution, so instead we
# post-process each arg (as a line of input to sed) to backslash-escape any
# character that might be a shell metacharacter, then use eval to reverse
# that process (while maintaining the separation between arguments), and wrap
# the whole thing up as a single "set" statement.
#
# This will of course break if any of these variables contains a newline or
# an unmatched quote.
#

eval "set -- $(
        printf '%s\n' "$DEFAULT_JVM_OPTS $JAVA_OPTS $GRADLE_OPTS" |
        xargs -n1 |
        sed ' s~[^-[:alnum:]+,./:=@_]~\\&~g; ' |
        tr '\n' ' '
    )" '"$@"'

exec "$JAVACMD" "$@"
```

## `frontend/android/gradlew.bat`

```
@rem
@rem Copyright 2015 the original author or authors.
@rem
@rem Licensed under the Apache License, Version 2.0 (the "License");
@rem you may not use this file except in compliance with the License.
@rem You may obtain a copy of the License at
@rem
@rem      https://www.apache.org/licenses/LICENSE-2.0
@rem
@rem Unless required by applicable law or agreed to in writing, software
@rem distributed under the License is distributed on an "AS IS" BASIS,
@rem WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
@rem See the License for the specific language governing permissions and
@rem limitations under the License.
@rem

@if "%DEBUG%"=="" @echo off
@rem ##########################################################################
@rem
@rem  Gradle startup script for Windows
@rem
@rem ##########################################################################

@rem Set local scope for the variables with windows NT shell
if "%OS%"=="Windows_NT" setlocal

set DIRNAME=%~dp0
if "%DIRNAME%"=="" set DIRNAME=.
@rem This is normally unused
set APP_BASE_NAME=%~n0
set APP_HOME=%DIRNAME%

@rem Resolve any "." and ".." in APP_HOME to make it shorter.
for %%i in ("%APP_HOME%") do set APP_HOME=%%~fi

@rem Add default JVM options here. You can also use JAVA_OPTS and GRADLE_OPTS to pass JVM options to this script.
set DEFAULT_JVM_OPTS="-Xmx64m" "-Xms64m"

@rem Find java.exe
if defined JAVA_HOME goto findJavaFromJavaHome

set JAVA_EXE=java.exe
%JAVA_EXE% -version >NUL 2>&1
if %ERRORLEVEL% equ 0 goto execute

echo.
echo ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.
echo.
echo Please set the JAVA_HOME variable in your environment to match the
echo location of your Java installation.

goto fail

:findJavaFromJavaHome
set JAVA_HOME=%JAVA_HOME:"=%
set JAVA_EXE=%JAVA_HOME%/bin/java.exe

if exist "%JAVA_EXE%" goto execute

echo.
echo ERROR: JAVA_HOME is set to an invalid directory: %JAVA_HOME%
echo.
echo Please set the JAVA_HOME variable in your environment to match the
echo location of your Java installation.

goto fail

:execute
@rem Setup the command line

set CLASSPATH=%APP_HOME%\gradle\wrapper\gradle-wrapper.jar


@rem Execute Gradle
"%JAVA_EXE%" %DEFAULT_JVM_OPTS% %JAVA_OPTS% %GRADLE_OPTS% "-Dorg.gradle.appname=%APP_BASE_NAME%" -classpath "%CLASSPATH%" org.gradle.wrapper.GradleWrapperMain %*

:end
@rem End local scope for the variables with windows NT shell
if %ERRORLEVEL% equ 0 goto mainEnd

:fail
rem Set variable GRADLE_EXIT_CONSOLE if you need the _script_ return code instead of
rem the _cmd.exe /c_ return code!
set EXIT_CODE=%ERRORLEVEL%
if %EXIT_CODE% equ 0 set EXIT_CODE=1
if not ""=="%GRADLE_EXIT_CONSOLE%" exit %EXIT_CODE%
exit /b %EXIT_CODE%

:mainEnd
if "%OS%"=="Windows_NT" endlocal

:omega
```

## `frontend/android/settings.gradle`

```groovy
plugins {
    id 'org.gradle.toolchains.foojay-resolver-convention' version '0.10.0'
}
include ':app'
include ':capacitor-cordova-android-plugins'
project(':capacitor-cordova-android-plugins').projectDir = new File('./capacitor-cordova-android-plugins/')

apply from: 'capacitor.settings.gradle'
```

## `frontend/android/variables.gradle`

```groovy
ext {
    minSdkVersion = 22
    compileSdkVersion = 34
    targetSdkVersion = 34
    androidxActivityVersion = '1.8.0'
    androidxAppCompatVersion = '1.6.1'
    androidxCoordinatorLayoutVersion = '1.2.0'
    androidxCoreVersion = '1.12.0'
    androidxFragmentVersion = '1.6.2'
    coreSplashScreenVersion = '1.0.1'
    androidxWebkitVersion = '1.9.0'
    junitVersion = '4.13.2'
    androidxJunitVersion = '1.1.5'
    androidxEspressoCoreVersion = '3.5.1'
    cordovaAndroidVersion = '10.1.1'
}
```

