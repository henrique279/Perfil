import { Shield } from "lucide-react";
import { SecurityModal } from "./SecurityModal";
import { SettingSection } from "./SettingSection";
import { SettingItem } from "./SettingItem";
import { SecuritySettings } from "@/hooks/useSecuritySettings";

interface SecurityPrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SecuritySettings;
  onSettingChange: (key: keyof SecuritySettings, value: boolean) => void;
  onSave: () => void;
}

export function SecurityPrivacyModal({
  isOpen,
  onClose,
  settings,
  onSettingChange,
  onSave,
}: SecurityPrivacyModalProps) {
  return (
    <SecurityModal
      isOpen={isOpen}
      onClose={onClose}
      title="Segurança & Privacidade"
      subtitle="Proteja sua conta e controle seus dados"
      icon={<Shield size={28} className="text-purple-400" />}
      iconBgGradient="bg-gradient-to-br from-purple-500/20 to-pink-500/20"
      iconBorderColor="border-purple-500/30"
      footer={
        <>
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-[#383838] text-white rounded-full font-semibold text-sm hover:bg-[#383838]/80 transition-all"
          >
            Fechar
          </button>
          <button
            onClick={onSave}
            className="flex-1 py-3 bg-white text-[#0b0b0b] rounded-full font-semibold text-sm hover:bg-gray-100 transition-all"
          >
            Salvar Alterações
          </button>
        </>
      }
    >
      <div className="space-y-8">
        {/* Seção de Segurança */}
        <SettingSection title="Segurança da Conta" dotColor="bg-blue-400">
          <SettingItem
            title="Autenticação de Dois Fatores"
            description="Adicione uma camada extra de proteção com 2FA"
            checked={settings.twoFactorAuth}
            onCheckedChange={(checked) => onSettingChange("twoFactorAuth", checked)}
          />
          <SettingItem
            title="Alertas de Login"
            description="Notificações quando sua conta é acessada"
            checked={settings.loginAlerts}
            onCheckedChange={(checked) => onSettingChange("loginAlerts", checked)}
          />
        </SettingSection>

        {/* Seção de Privacidade */}
        <SettingSection title="Privacidade do Perfil" dotColor="bg-green-400">
          <SettingItem
            title="Perfil Público"
            description="Permita que outros usuários vejam seu perfil"
            checked={settings.publicProfile}
            onCheckedChange={(checked) => onSettingChange("publicProfile", checked)}
          />
          <SettingItem
            title="Mostrar E-mail Publicamente"
            description="Seu e-mail será visível no perfil público"
            checked={settings.showEmail}
            onCheckedChange={(checked) => onSettingChange("showEmail", checked)}
          />
          <SettingItem
            title="Permitir Mensagens"
            description="Permita que outros usuários enviem mensagens"
            checked={settings.allowMessages}
            onCheckedChange={(checked) => onSettingChange("allowMessages", checked)}
          />
        </SettingSection>

        {/* Seção de Dados */}
        <SettingSection title="Dados e Rastreamento" dotColor="bg-orange-400">
          <SettingItem
            title="Coleta de Dados Analíticos"
            description="Ajude-nos a melhorar compartilhando dados de uso"
            checked={settings.dataCollection}
            onCheckedChange={(checked) => onSettingChange("dataCollection", checked)}
          />
        </SettingSection>
      </div>
    </SecurityModal>
  );
}
