import { Bell, Mail, Smartphone, AlertCircle } from "lucide-react";
import { SecurityModal } from "./SecurityModal";
import { SettingSection } from "./SettingSection";
import { SettingItem } from "./SettingItem";

export interface NotificationSettings {
  emailNotif: boolean;
  smsNotif: boolean;
  marketingEmails: boolean;
  securityAlerts: boolean;
  weeklyDigest: boolean;
}

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: NotificationSettings;
  onSettingChange: (key: keyof NotificationSettings, value: boolean) => void;
  onSave: () => void;
}

export function NotificationsModal({
  isOpen,
  onClose,
  settings,
  onSettingChange,
  onSave,
}: NotificationsModalProps) {
  return (
    <SecurityModal
      isOpen={isOpen}
      onClose={onClose}
      title="Notificações"
      subtitle="Escolha como deseja ser notificado"
      icon={<Bell size={28} className="text-blue-400" />}
      iconBgGradient="bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
      iconBorderColor="border-blue-500/30"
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
        {/* Seção de Canais */}
        <SettingSection title="Canais de Notificação" dotColor="bg-green-400">
          <SettingItem
            title="Notificações por E-mail"
            description="Receba atualizações importantes por e-mail"
            checked={settings.emailNotif}
            onCheckedChange={(checked) => onSettingChange("emailNotif", checked)}
            icon={<Mail size={18} className="text-blue-400" />}
          />
          <SettingItem
            title="Notificações por SMS"
            description="Receba mensagens de texto para alertas críticos"
            checked={settings.smsNotif}
            onCheckedChange={(checked) => onSettingChange("smsNotif", checked)}
            icon={<Smartphone size={18} className="text-purple-400" />}
          />
        </SettingSection>

        {/* Seção de Tipos de Notificação */}
        <SettingSection title="Tipos de Notificação" dotColor="bg-yellow-400">
          <SettingItem
            title="Alertas de Segurança"
            description="Notificações sobre atividades suspeitas"
            checked={settings.securityAlerts}
            onCheckedChange={(checked) => onSettingChange("securityAlerts", checked)}
          />
          <SettingItem
            title="Resumo Semanal"
            description="Receba um resumo das atividades da semana"
            checked={settings.weeklyDigest}
            onCheckedChange={(checked) => onSettingChange("weeklyDigest", checked)}
          />
          <SettingItem
            title="Emails de Marketing"
            description="Receba ofertas e promoções exclusivas"
            checked={settings.marketingEmails}
            onCheckedChange={(checked) => onSettingChange("marketingEmails", checked)}
          />
        </SettingSection>

        {/* Aviso */}
        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          <p className="text-blue-300 text-xs flex items-start gap-3">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <span>
              <strong>Nota:</strong> Alertas de segurança sempre serão enviados
              independentemente das suas preferências
            </span>
          </p>
        </div>
      </div>
    </SecurityModal>
  );
}
