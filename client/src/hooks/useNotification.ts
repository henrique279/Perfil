import { useState, useCallback } from "react";

export type NotificationType = "success" | "error";

export function useNotification() {
  const [notification, setNotification] = useState("");
  const [notificationType, setNotificationType] = useState<NotificationType>("success");

  const showNotification = useCallback((message: string, type: NotificationType = "success") => {
    setNotification(message);
    setNotificationType(type);
    
    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return {
    notification,
    notificationType,
    showNotification,
  };
}
