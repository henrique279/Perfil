import { Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { SecurityModal } from "./SecurityModal";

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newPassword: string, confirmPassword: string) => void;
}

export function ChangePasswordModal({
  isOpen,
  onClose,
  onSave,
}: ChangePasswordModalProps) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSave = () => {
    onSave(newPassword, confirmPassword);
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <SecurityModal
      isOpen={isOpen}
      onClose={onClose}
      title="Alterar Senha"
      subtitle="Crie uma nova senha segura para sua conta"
      icon={<Lock size={28} className="text-orange-400" />}
      iconBgGradient="bg-gradient-to-br from-orange-500/20 to-red-500/20"
      iconBorderColor="border-orange-500/30"
      footer={
        <>
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-[#383838] text-white rounded-full font-semibold text-sm hover:bg-[#383838]/80 transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-white text-[#0b0b0b] rounded-full font-semibold text-sm hover:bg-gray-100 transition-all"
          >
            Alterar Senha
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-white text-sm font-semibold mb-2">
            Nova Senha
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg py-3 px-5 pr-12 text-white text-sm font-light focus:outline-none focus:border-white transition-colors"
              placeholder="Digite sua nova senha"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-[#383838] hover:text-[#646464] transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-white text-sm font-semibold mb-2">
            Confirmar Senha
          </label>
          <input
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg py-3 px-5 text-white text-sm font-light focus:outline-none focus:border-white transition-colors"
            placeholder="Confirme sua nova senha"
          />
        </div>

        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-blue-300 text-xs">
            <strong>Dica:</strong> Use uma senha com pelo menos 8 caracteres,
            incluindo letras maiúsculas, minúsculas, números e símbolos.
          </p>
        </div>
      </div>
    </SecurityModal>
  );
}
