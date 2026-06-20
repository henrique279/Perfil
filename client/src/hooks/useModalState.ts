import { useState } from "react";

export function useModalState() {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const openModal = (modalName: string) => {
    switch (modalName) {
      case "password":
        setShowPasswordModal(true);
        break;
      case "security":
        setShowSecurityModal(true);
        break;
      case "notification":
        setShowNotificationModal(true);
        break;
      default:
        break;
    }
  };

  const closeModal = (modalName: string) => {
    switch (modalName) {
      case "password":
        setShowPasswordModal(false);
        break;
      case "security":
        setShowSecurityModal(false);
        break;
      case "notification":
        setShowNotificationModal(false);
        break;
      default:
        break;
    }
  };

  return {
    showPasswordModal,
    showSecurityModal,
    showNotificationModal,
    openModal,
    closeModal,
    setShowPasswordModal,
    setShowSecurityModal,
    setShowNotificationModal,
  };
}
