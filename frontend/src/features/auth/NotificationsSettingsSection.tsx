import { Bell, Send } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import {
  getNotificationPermission,
  sendTestPushNotification,
  subscribeToPushNotifications,
  updateNotificationPreferences,
  type NotificationPreferences,
} from '../../services/notification.service';
import { useAuthStore } from '../../store/useAuthStore';

interface NotificationsSettingsSectionProps {
  initialPreferences?: NotificationPreferences;
}

const DEFAULT_PREFS: NotificationPreferences = {
  dailyReminderEnabled: false,
  dailyReminderHour: '20:00',
  upcomingDueAlertEnabled: true,
  envelopeThresholdAlertEnabled: true,
  weeklyDigestEnabled: false,
  weeklyDigestDay: 0,
  weeklyDigestHour: '18:00',
};

export function NotificationsSettingsSection({
  initialPreferences,
}: NotificationsSettingsSectionProps) {
  const { t } = useTranslation('authDomain');
  const [prefs, setPrefs] = useState<NotificationPreferences>(
    initialPreferences ?? DEFAULT_PREFS
  );
  const [permission, setPermission] = useState(() => getNotificationPermission());
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isSendingTest, setIsSendingTest] = useState(false);

  const syncUserNotificationPrefs = (updated: NotificationPreferences) => {
    const currentUser = useAuthStore.getState().user;
    if (currentUser) {
      useAuthStore.getState().updateUser({
        ...currentUser,
        notificationPreferences: updated
      });
    }
  };

  const handleToggle = async (
    key:
      | 'dailyReminderEnabled'
      | 'upcomingDueAlertEnabled'
      | 'envelopeThresholdAlertEnabled'
      | 'weeklyDigestEnabled',
    nextVal: boolean
  ) => {
    setStatusMsg(null);
    if (nextVal && permission !== 'granted') {
      const ok = await subscribeToPushNotifications();
      setPermission(getNotificationPermission());
      if (!ok) {
        setStatusMsg(t('notifPermissionDeniedOrUnsupported'));
      }
    }

    const nextPrefs = { ...prefs, [key]: nextVal };
    setPrefs(nextPrefs);
    try {
      const updated = await updateNotificationPreferences({ [key]: nextVal });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSavePrefsError'));
    }
  };

  const handleHourChange = async (hour: string) => {
    setPrefs((prev) => ({ ...prev, dailyReminderHour: hour }));
    try {
      const updated = await updateNotificationPreferences({ dailyReminderHour: hour });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSaveHourError'));
    }
  };

  const handleWeeklyDigestHourChange = async (hour: string) => {
    setPrefs((prev) => ({ ...prev, weeklyDigestHour: hour }));
    try {
      const updated = await updateNotificationPreferences({ weeklyDigestHour: hour });
      setPrefs(updated);
      syncUserNotificationPrefs(updated);
    } catch {
      setStatusMsg(t('notifSaveWeeklyHourError'));
    }
  };

  const handleSendTest = async () => {
    setIsSendingTest(true);
    setStatusMsg(null);
    try {
      const subscribed = await subscribeToPushNotifications();
      setPermission(getNotificationPermission());
      if (!subscribed) {
        setStatusMsg(t('notifSubscribeError'));
        return;
      }
      const res = await sendTestPushNotification();
      setStatusMsg(
        res.sent > 0
          ? t('notifTestSent')
          : t('notifNoSubscribedDevice')
      );
    } catch {
      setStatusMsg(t('notifTestSendError'));
    } finally {
      setIsSendingTest(false);
    }
  };

  const permissionLabel =
    permission === 'granted'
      ? t('notifPermissionGranted')
      : permission === 'denied'
        ? t('notifPermissionDenied')
        : permission === 'unsupported'
          ? t('notifPermissionUnsupported')
          : t('notifPermissionDefault');

  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('notifHeading')}
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            permission === 'granted'
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : permission === 'denied'
                ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }`}
        >
          {permissionLabel}
        </span>
      </div>

      {/* 1. Rappel quotidien */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-daily-reminder"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifDailyReminderLabel')}
        </label>
        <div className="flex items-center gap-2">
          {prefs.dailyReminderEnabled && (
            <input
              type="time"
              aria-label={t('notifDailyReminderHourAriaLabel')}
              value={prefs.dailyReminderHour}
              onChange={(e) => void handleHourChange(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1"
            />
          )}
          <input
            id="toggle-daily-reminder"
            type="checkbox"
            checked={prefs.dailyReminderEnabled}
            onChange={(e) => void handleToggle('dailyReminderEnabled', e.target.checked)}
            className="w-4 h-4 accent-violet-600"
          />
        </div>
      </div>

      {/* 1b. Point du dimanche */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-weekly-digest"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifWeeklyDigestLabel')}
        </label>
        <div className="flex items-center gap-2">
          {prefs.weeklyDigestEnabled && (
            <input
              type="time"
              aria-label={t('notifWeeklyDigestHourAriaLabel')}
              value={prefs.weeklyDigestHour ?? '18:00'}
              onChange={(e) => void handleWeeklyDigestHourChange(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1"
            />
          )}
          <input
            id="toggle-weekly-digest"
            type="checkbox"
            checked={Boolean(prefs.weeklyDigestEnabled)}
            onChange={(e) => void handleToggle('weeklyDigestEnabled', e.target.checked)}
            className="w-4 h-4 accent-violet-600"
          />
        </div>
      </div>

      {/* 2. Alerte échéances J-2 */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-due-alert"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifDueAlertLabel')}
        </label>
        <input
          id="toggle-due-alert"
          type="checkbox"
          checked={prefs.upcomingDueAlertEnabled}
          onChange={(e) => void handleToggle('upcomingDueAlertEnabled', e.target.checked)}
          className="w-4 h-4 accent-violet-600"
        />
      </div>

      {/* 3. Alerte seuil d'enveloppe */}
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="toggle-threshold-alert"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          {t('notifThresholdAlertLabel', { percent: prefs.envelopeThresholdPercent ?? 80 })}
        </label>
        <input
          id="toggle-threshold-alert"
          type="checkbox"
          checked={prefs.envelopeThresholdAlertEnabled}
          onChange={(e) =>
            void handleToggle('envelopeThresholdAlertEnabled', e.target.checked)
          }
          className="w-4 h-4 accent-violet-600"
        />
      </div>

      {prefs.envelopeThresholdAlertEnabled && (
        <div className="flex items-center justify-between gap-2 pl-2">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('notifThresholdLabel')}
          </span>
          <div className="flex gap-1">
            {([75, 80, 90] as const).map((pct) => {
              const active = (prefs.envelopeThresholdPercent ?? 80) === pct;
              return (
                <button
                  key={pct}
                  type="button"
                  onClick={async () => {
                    const updated = await updateNotificationPreferences({
                      envelopeThresholdPercent: pct
                    });
                    setPrefs(updated);
                    syncUserNotificationPrefs(updated);
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  {pct} %
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={isSendingTest}
        onClick={() => void handleSendTest()}
        className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-violet-600 dark:text-violet-400 flex items-center justify-center gap-1.5"
      >
        <Send className="w-3.5 h-3.5" />
        {isSendingTest ? t('notifSendingTest') : t('notifSendTestButton')}
      </button>

      {statusMsg && (
        <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
          {statusMsg}
        </p>
      )}
    </div>
  );
}
