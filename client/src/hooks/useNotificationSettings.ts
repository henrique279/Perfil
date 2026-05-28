import { useState } from "react";

export interface NotificationSettings {
  emailNotif: boolean;
  smsNotif: boolean;
  marketingEmails: boolean;
  securityAlerts: boolean;
  weeklyDigest: boolean;
}

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  emailNotif: true,
  smsNotif: false,
  marketingEmails: false,
  securityAlerts: true,
  weeklyDigest: true,
};

export function useNotificationSettings() {
  const [notifSettings, setNotifSettings] = useState<NotificationSettings>(
    DEFAULT_NOTIFICATION_SETTINGS
  );

  const updateSetting = (key: keyof NotificationSettings, value: boolean) => {
    setNotifSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetSettings = () => {
    setNotifSettings(DEFAULT_NOTIFICATION_SETTINGS);
  };

  return {
    notifSettings,
    setNotifSettings,
    updateSetting,
    resetSettings,
  };
}
