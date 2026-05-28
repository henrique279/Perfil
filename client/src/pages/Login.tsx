import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useProfile } from "@/contexts/ProfileContext";
import {
  Bell,
  Lock,
  Eye,
  EyeOff,
  Shield,
  Mail,
  LogOut,
  Trash2,
  ChevronRight,
  Check,
  AlertCircle,
  User,
  AtSign,
  Link2,
  Sparkles,
  ArrowLeft,
  ChevronDown,
  UserCheck
} from "lucide-react";
import { SecurityPrivacyModal } from "@/components/SecurityPrivacyModal";
import { NotificationsModal } from "@/components/NotificationsModal";
import { ChangePasswordModal } from "@/components/ChangePasswordModal";
import { MenuButton } from "@/components/MenuButton";
import { useModalState } from "@/hooks/useModalState";
import { useSecuritySettings } from "@/hooks/useSecuritySettings";
import { useNotificationSettings } from "@/hooks/useNotificationSettings";
import { useNotification } from "@/hooks/useNotification";

export default function Profile() {
  const { profile, updateProfile } = useProfile();
  const [, setLocation] = useLocation();

  // Estados locais para dados sendo editados (temporários)
  const [editName, setEditName] = useState(profile.name);
  const [editUsername, setEditUsername] = useState(profile.username);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPassword, setEditPassword] = useState("senha123");
  const [editBio, setEditBio] = useState(profile.bio);
  const [editWebsite, setEditWebsite] = useState(profile.website);
  const [editGender, setEditGender] = useState(profile.gender);

  // Sincroniza estados se o perfil global mudar
  useEffect(() => {
    setEditName(profile.name);
    setEditUsername(profile.username);
    setEditEmail(profile.email);
    setEditBio(profile.bio);
    setEditWebsite(profile.website);
    setEditGender(profile.gender);
  }, [profile]);

  // Estados para controlar a interface
  const [showPassword, setShowPassword] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Hooks customizados
  const { showPasswordModal, showSecurityModal, showNotificationModal, setShowPasswordModal, setShowSecurityModal, setShowNotificationModal } = useModalState();
  const { securitySettings, updateSetting: updateSecuritySetting } = useSecuritySettings();
  const { notifSettings, updateSetting: updateNotificationSetting } = useNotificationSettings();
  const { notification, notificationType, showNotification } = useNotification();

  const avatarInitials = profile.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Função para validar email
  function isValidEmail(emailToCheck: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailToCheck);
  }

  // Função para validar nome
  function isValidName(nameToCheck: string) {
    return nameToCheck.trim().length >= 3;
  }

  // Função para validar username
  function isValidUsername(usernameToCheck: string) {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(usernameToCheck);
  }

  // Função para salvar alterações
  function handleSave() {
    if (!isValidName(editName)) {
      showNotification("Nome deve ter pelo menos 3 caracteres", "error");
      return;
    }

    if (!isValidUsername(editUsername)) {
      showNotification("Username inválido (3-20 caracteres alfanuméricos ou '_')", "error");
      return;
    }

    if (!isValidEmail(editEmail)) {
      showNotification("Email inválido", "error");
      return;
    }

    if (editBio.trim().length > 500) {
      showNotification("Bio não pode ter mais de 500 caracteres", "error");
      return;
    }

    updateProfile({
      name: editName,
      username: editUsername,
      email: editEmail,
      bio: editBio,
      website: editWebsite,
      gender: editGender
    });
    
    showNotification("Perfil atualizado com sucesso!", "success");
  }

  // Função para cancelar edição
  function handleCancel() {
    setEditName(profile.name);
    setEditUsername(profile.username);
    setEditEmail(profile.email);
    setEditBio(profile.bio);
    setEditWebsite(profile.website);
    setEditGender(profile.gender);
    
    // Retorna para a página de perfil
    setLocation("/");
  }

  // Funções de Configuração
  function handleChangePassword(newPassword: string, confirmPassword: string) {
    if (newPassword.length < 6) {
      showNotification("A senha deve ter pelo menos 6 caracteres", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showNotification("As senhas não coincidem", "error");
      return;
    }
    setEditPassword(newPassword);
    setShowPasswordModal(false);
    showNotification("Senha alterada com sucesso!", "success");
  }

  function handleSaveSecurity() {
    setShowSecurityModal(false);
    showNotification("Configurações de segurança atualizadas!", "success");
  }

  function handleSaveNotifications() {
    setShowNotificationModal(false);
    showNotification("Preferências de notificação atualizadas!", "success");
  }

  // Função para deletar conta
  function handleDeleteAccount() {
    showNotification("Conta deletada com sucesso", "success");
    setShowDeleteConfirm(false);
  }

  // Função para fazer logout
  function handleLogout() {
    showNotification("Você foi desconectado", "success");
    setShowLogoutConfirm(false);
  }

  // Função para fazer upload de foto
  function handleAvatarUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showNotification("Por favor, selecione uma imagem", "error");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotification("A imagem deve ter no máximo 5MB", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      updateProfile({ avatarImage: result });
      showNotification("Foto de perfil atualizada!", "success");
    };
    reader.readAsDataURL(file);
  }

  // Função para remover foto de perfil
  function handleRemoveAvatar() {
    updateProfile({ avatarImage: null });
    showNotification("Foto de perfil removida!", "success");
  }

  return (
    <div className="min-h-screen w-full bg-[#070708] relative overflow-hidden font-sans pb-16 text-white">
      {/* Nuvem/Gradiente decorativo superior direito */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-12 w-80 h-48 pointer-events-none opacity-40">
        <svg viewBox="0 0 320 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF69B4" stopOpacity="0.8" />
              <stop offset="35%" stopColor="#FF1493" stopOpacity="0.8" />
              <stop offset="65%" stopColor="#DA70D6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6A5ACD" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path d="M 40 130 Q 60 70 90 60 Q 120 50 140 70 Q 160 40 190 60 Q 220 70 240 130 Z" fill="url(#cloudGradient)" />
        </svg>
      </div>

      {/* Notificação */}
      {notification && (
        <div className={`fixed top-4 right-4 px-6 py-3 rounded-xl font-semibold text-sm z-50 transition-all flex items-center gap-3 shadow-lg shadow-black/40 border border-white/10 ${
          notificationType === "success" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
        }`}>
          {notificationType === "success" ? <Check size={18} /> : <AlertCircle size={18} />}
          <span>{notification}</span>
        </div>
      )}

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Top bar header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <button
              onClick={() => setLocation("/")}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-2 group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              <span>Voltar ao Perfil</span>
            </button>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
              Configurações
            </h1>
            <p className="text-gray-500 text-sm mt-1">Gerencie suas informações e preferências de conta</p>
          </div>

          <button
            onClick={() => setLocation("/")}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 via-blue-600 to-purple-600 hover:from-green-400 hover:via-blue-500 hover:to-purple-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95 border border-blue-500/20"
          >
            <UserCheck size={16} />
            <span>Visualizar Perfil</span>
          </button>
        </div>

        {/* Card Principal */}
        <div className="bg-[#0f0f12]/80 backdrop-blur-xl border border-[#222226] rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl shadow-black/20">
          
          {/* Avatar Upload Area */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-[#1f1f23]">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full p-[2px] bg-gradient-to-tr from-green-400 via-blue-500 to-purple-600">
                <div className="w-full h-full rounded-full bg-black p-[2px] overflow-hidden">
                  {profile.avatarImage ? (
                    <img src={profile.avatarImage} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#d8d8d8] flex items-center justify-center">
                      <span className="text-black text-3xl font-bold font-['Oswald']">{avatarInitials}</span>
                    </div>
                  )}
                </div>
              </div>
              <input type="file" id="avatarUpload" onChange={handleAvatarUpload} className="hidden" accept="image/*" />
              <label
                htmlFor="avatarUpload"
                className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white font-medium text-xs border border-white/20"
              >
                📷 Alterar
              </label>
            </div>

            <div className="text-center sm:text-left space-y-2">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-['Oswald'] uppercase tracking-wider text-2xl">{profile.name}</span>
                <span className="text-xs font-mono px-2 py-0.5 bg-white/5 text-green-400 rounded-full border border-green-500/20">
                  @{profile.username}
                </span>
              </h2>
              <p className="text-gray-500 text-xs font-light">{profile.email}</p>
              
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start pt-1">
                <label
                  htmlFor="avatarUpload"
                  className="px-4 py-1.5 bg-[#1c1c21] hover:bg-[#25252c] text-white rounded-lg text-xs font-semibold cursor-pointer border border-[#2c2c35] transition-colors"
                >
                  Carregar Foto
                </label>
                {profile.avatarImage && (
                  <button
                    onClick={handleRemoveAvatar}
                    className="px-4 py-1.5 bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 border border-rose-900/30 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Remover Foto
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-3 bg-green-500 rounded-full" />
              <span>Informações Básicas</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Nome */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <User size={12} className="text-green-400" />
                  <span>Nome Completo</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 text-white text-sm font-light focus:outline-none transition-all placeholder:text-gray-700 shadow-inner"
                  />
                </div>
              </div>

              {/* Username */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <AtSign size={12} className="text-green-400" />
                  <span>Nome de Usuário</span>
                </label>
                <input
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  placeholder="usuario_design"
                  className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 text-white text-sm font-light focus:outline-none transition-all placeholder:text-gray-700 shadow-inner"
                />
              </div>

              {/* E-mail */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <Mail size={12} className="text-green-400" />
                  <span>E-mail de Contato</span>
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="joao@exemplo.com"
                  className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 text-white text-sm font-light focus:outline-none transition-all placeholder:text-gray-700 shadow-inner"
                />
              </div>

              {/* Website */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <Link2 size={12} className="text-green-400" />
                  <span>Website / Portfolio</span>
                </label>
                <input
                  type="text"
                  value={editWebsite}
                  onChange={(e) => setEditWebsite(e.target.value)}
                  placeholder="github.com/usuario"
                  className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 text-white text-sm font-light focus:outline-none transition-all placeholder:text-gray-700 shadow-inner"
                />
              </div>

              {/* Gênero */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <User size={12} className="text-green-400" />
                  <span>Gênero</span>
                </label>
                <div className="relative">
                  <select
                    value={editGender}
                    onChange={(e) => setEditGender(e.target.value)}
                    className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 pr-10 text-white text-sm font-light focus:outline-none transition-all shadow-inner appearance-none cursor-pointer"
                  >
                    <option value="Não informar">Não informar</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Outro">Outro/Personalizado</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Senha (Mock) */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <Lock size={12} className="text-green-400" />
                  <span>Senha de Acesso</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-xl py-3 px-4 pr-12 text-white text-sm font-light focus:outline-none transition-all shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#55555d] hover:text-[#9999a3] transition-colors"
                    title={showPassword ? "Ocultar senha" : "Ver senha"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

            </div>

            {/* Bio */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-gray-400 text-xs font-bold tracking-wide uppercase flex items-center gap-1.5">
                  <Sparkles size={12} className="text-green-400" />
                  <span>Biografia</span>
                </label>
                <span className="text-[10px] text-gray-500 font-mono">
                  {editBio.length}/500
                </span>
              </div>
              <textarea
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                rows={4}
                placeholder="Escreva um pouco sobre você..."
                className="w-full bg-[#08080a] border border-[#222226] focus:border-green-500/60 rounded-2xl py-3.5 px-4 text-white text-sm font-light focus:outline-none resize-none transition-all placeholder:text-gray-700 shadow-inner leading-relaxed"
              />
            </div>

            {/* Botões de Ação do Form */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSave}
                className="flex-1 bg-white text-[#0b0b0b] rounded-xl py-3 px-4 font-bold text-sm hover:bg-gray-100 transition-all active:scale-[0.99] shadow-lg shadow-white/5"
              >
                Salvar Alterações
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-[#121215] border border-[#222226] text-gray-300 rounded-xl py-3 px-4 font-bold text-sm hover:bg-[#1a1a20] hover:text-white transition-all active:scale-[0.99]"
              >
                Cancelar
              </button>
            </div>

          </div>

          {/* Configurações da Conta */}
          <div className="pt-8 border-t border-[#1f1f23] space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-3 bg-blue-500 rounded-full" />
              <span>Segurança & Notificações</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setShowPasswordModal(true)}
                className="flex items-center justify-between p-4 bg-[#141419] hover:bg-[#1a1a21] border border-[#222228] rounded-2xl transition-all group hover:border-[#3a3a45]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Lock size={16} />
                  </div>
                  <span className="text-sm font-semibold text-gray-200">Alterar Senha</span>
                </div>
                <ChevronRight size={16} className="text-gray-500 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => setShowSecurityModal(true)}
                className="flex items-center justify-between p-4 bg-[#141419] hover:bg-[#1a1a21] border border-[#222228] rounded-2xl transition-all group hover:border-[#3a3a45]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Shield size={16} />
                  </div>
                  <span className="text-sm font-semibold text-gray-200">Segurança & Priv.</span>
                </div>
                <ChevronRight size={16} className="text-gray-500 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => setShowNotificationModal(true)}
                className="flex items-center justify-between p-4 bg-[#141419] hover:bg-[#1a1a21] border border-[#222228] rounded-2xl transition-all group hover:border-[#3a3a45]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                    <Bell size={16} />
                  </div>
                  <span className="text-sm font-semibold text-gray-200">Notificações</span>
                </div>
                <ChevronRight size={16} className="text-gray-500 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Zona de Perigo */}
          <div className="pt-8 border-t border-[#1f1f23] space-y-4">
            <h3 className="text-lg font-bold text-rose-500 flex items-center gap-2">
              <span className="w-1.5 h-3 bg-rose-500 rounded-full" />
              <span>Zona de Perigo</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-5 py-3.5 bg-rose-950/10 hover:bg-rose-950/20 border border-rose-500/30 hover:border-rose-500/50 rounded-2xl text-rose-400 hover:text-rose-300 transition-all font-bold text-sm flex items-center justify-center gap-2.5"
              >
                <Trash2 size={16} />
                Excluir Minha Conta
              </button>
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="px-5 py-3.5 bg-amber-950/10 hover:bg-amber-950/20 border border-amber-500/30 hover:border-amber-500/50 rounded-2xl text-amber-400 hover:text-amber-300 transition-all font-bold text-sm flex items-center justify-center gap-2.5"
              >
                <LogOut size={16} />
                Encerrar Sessão (Sair)
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modais */}
      <ChangePasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSave={handleChangePassword}
      />

      <SecurityPrivacyModal
        isOpen={showSecurityModal}
        onClose={() => setShowSecurityModal(false)}
        settings={securitySettings}
        onSettingChange={updateSecuritySetting}
        onSave={handleSaveSecurity}
      />

      <NotificationsModal
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        settings={notifSettings}
        onSettingChange={updateNotificationSetting}
        onSave={handleSaveNotifications}
      />

      {/* Confirmação Deletar Conta */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e11] border border-[#222228] rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Trash2 size={20} className="text-rose-500" />
              <span>Deletar Conta?</span>
            </h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Esta ação removerá todos os seus dados e publicações permanentemente. Não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 bg-[#1a1a22] border border-[#2b2b35] text-white rounded-xl font-semibold text-sm hover:bg-[#252530] transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-xl font-semibold text-sm hover:bg-rose-500 transition-all"
              >
                Deletar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmação Sair */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0e0e11] border border-[#222228] rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <LogOut size={20} className="text-amber-500" />
              <span>Sair da Conta?</span>
            </h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Você será desconectado e precisará inserir suas credenciais novamente para acessar o perfil.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-2.5 bg-[#1a1a22] border border-[#2b2b35] text-white rounded-xl font-semibold text-sm hover:bg-[#252530] transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2.5 bg-amber-600 text-white rounded-xl font-semibold text-sm hover:bg-amber-500 transition-all"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
