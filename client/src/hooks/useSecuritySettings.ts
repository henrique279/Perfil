import { useState } from "react";

export interface SecuritySettings {
  twoFactorAuth: boolean;
  loginAlerts: boolean;
  publicProfile: boolean;
  showEmail: boolean;
  allowMessages: boolean;
  dataCollection: boolean;
}

const DEFAULT_SECURITY_SETTINGS: SecuritySettings = {
  twoFactorAuth: false,
  loginAlerts: true,
  publicProfile: true,
  showEmail: false,
  allowMessages: true,
  dataCollection: false,
};

export function useSecuritySettings() {
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(
    DEFAULT_SECURITY_SETTINGS
  );

  const updateSetting = (key: keyof SecuritySettings, value: boolean) => {
    setSecuritySettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetSettings = () => {
    setSecuritySettings(DEFAULT_SECURITY_SETTINGS);
  };

  return {
    securitySettings,
    setSecuritySettings,
    updateSetting,
    resetSettings,
  };
}
