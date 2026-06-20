import { useState } from "react";
import { useProfile, GameOrder } from "@/contexts/ProfileContext";
import { useLocation } from "wouter";
import {
  Wallet,
  Package,
  Truck,
  ShoppingCart,
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
  Send,
  Check,
  ChevronDown,
  Clock,
  QrCode,
  Sparkles,
  ShieldCheck,
  Menu,
  ChevronRight,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AccessGameProfile() {
  const { profile, orders, payOrder, rateOrder } = useProfile();
  const [, setLocation] = useLocation();

  // Estados Locais
  const [activeTab, setActiveTab] = useState<"a_pagar" | "preparando" | "a_caminho" | null>("a_pagar");
  const [showHistory, setShowHistory] = useState(false);
  const [payingOrder, setPayingOrder] = useState<GameOrder | null>(null);
  const [pixPaid, setPixPaid] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [chatCount, setChatCount] = useState(1);
  const [showCart, setShowCart] = useState(false);
  const [showChat, setShowChat] = useState(false);

  // Iniciais do Avatar
  const avatarInitials = profile.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Filtra as compras por status
  const getOrdersByStatus = (status: "a_pagar" | "preparando" | "a_caminho") => {
    return orders.filter(order => order.status === status);
  };

  // Mock de Histórico de Atividades
  const historyItems = [
    { id: "h1", text: "Login efetuado de Caraguatatuba/SP", time: "Hoje, 16:45" },
    { id: "h2", text: "Compra aprovada: Hades II (Steam Key)", time: "15 de Mai de 2026" },
    { id: "h3", text: "Senha alterada com sucesso", time: "26 de Abr de 2026" },
    { id: "h4", text: "Cadastro realizado na Access Game", time: "12 de Fev de 2026" }
  ];

  // Iniciar Pagamento de Pedido
  const handleStartPayment = (order: GameOrder) => {
    setPayingOrder(order);
    setPixPaid(false);
  };

  // Confirmar Pagamento do Pix
  const handleConfirmPayment = () => {
    if (!payingOrder) return;
    setPixPaid(true);
    setTimeout(() => {
      payOrder(payingOrder.id);
      setPayingOrder(null);
      setPixPaid(false);
    }, 1500);
  };



  // Enviar Newsletter
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail("");
    }, 3000);
  };

  // Ir para edição de perfil
  const handleProfileClick = () => {
    setLocation("/edit");
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white flex flex-col font-['Open_Sans'] select-none relative overflow-hidden">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
      
      {/* 1. Header (Identidade Access Game do Screenshot) */}
      <header className="w-full bg-black/40 backdrop-blur-md py-4 px-6 sm:px-12 flex items-center justify-between border-b border-white/5 sticky top-0 z-50">
        
        {/* Logo Only */}
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setLocation("/")}>
          <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/10 shadow-2xl group-hover:scale-105 transition-transform duration-300">
            <img src="/logo.png" alt="Access Game Logo" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Ícones de Navegação Topo Direito */}
        <div className="flex items-center gap-6">
          {/* Carrinho de Compras */}
          <button 
            onClick={() => setShowCart(!showCart)}
            className="relative p-1.5 hover:text-green-400 transition-colors group">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-500 text-black text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center tracking-tighter">
                {cartCount}
              </span>
            )}
            {/* Tooltip */}
            <span className="absolute top-10 right-0 bg-[#0f0f12] text-xs py-1 px-2.5 rounded border border-[#222228] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-30">
              Carrinho: R$ 684,80
            </span>
          </button>

          {/* Chat / Suporte Online */}
          <button 
            onClick={() => setShowChat(!showChat)}
            className="relative p-1.5 hover:text-blue-400 transition-colors group">
            <MessageSquare size={22} />
            {chatCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center tracking-tighter">
                {chatCount}
              </span>
            )}
            {/* Tooltip */}
            <span className="absolute top-10 right-0 bg-[#0f0f12] text-xs py-1 px-2.5 rounded border border-[#222228] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-30">
              Suporte Online
            </span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 px-6 sm:px-16 py-12 max-w-5xl mx-auto w-full space-y-12">
        
        {/* 2. Banner Perfil (Username FULano e Histórico do Screenshot) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pb-10 border-b border-white/5 relative">
          
          {/* Lado Esquerdo: Avatar e Username */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Avatar circular clicável para edição */}
            <div 
              onClick={handleProfileClick}
              className="relative group cursor-pointer w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#222222] transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              {profile.avatarImage ? (
                <img src={profile.avatarImage} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 rounded-full flex items-center justify-center text-black font-bold text-4xl font-['Oswald'] shadow-inner">
                  {avatarInitials}
                </div>
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-semibold text-white">
                Editar
              </div>
            </div>

            {/* Username FULano com Fonte Oswald super condensada */}
            <div className="space-y-1">
              <h1 
                onClick={handleProfileClick}
                className="font-['Oswald'] font-semibold text-4xl sm:text-5xl uppercase tracking-wider text-white hover:text-green-400 cursor-pointer transition-colors"
              >
                {profile.name}
              </h1>
              <p className="text-[#646464] text-xs font-mono">@{profile.username}</p>
            </div>
          </div>

          {/* Lado Direito: Dropdown Histórico */}
          <div className="relative">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-['Oswald'] font-medium text-lg tracking-widest text-white hover:text-green-400 transition-all flex items-center gap-3 uppercase"
            >
              <Clock size={18} className={showHistory ? "text-green-400" : "text-gray-400"} />
              <span>Atividade</span>
              <ChevronDown size={18} className={`transform transition-transform duration-300 ${showHistory ? "rotate-180 text-green-400" : "text-gray-400"}`} />
            </button>

            {/* Dropdown Card */}
            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 sm:right-0 mt-3 w-72 bg-[#0e0e11] border border-[#222226] rounded-2xl p-4 shadow-2xl z-30 space-y-3"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-[#222226] pb-2 flex items-center gap-1.5">
                    <Clock size={12} className="text-green-400" />
                    <span>Últimas Atividades</span>
                  </h4>
                  <ul className="space-y-3">
                    {historyItems.map(item => (
                      <li key={item.id} className="text-xs space-y-0.5">
                        <p className="text-gray-300 font-light">{item.text}</p>
                        <span className="text-[10px] text-gray-600 font-mono">{item.time}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => { setShowHistory(false); setLocation("/edit"); }}
                    className="w-full text-center py-2 bg-white/5 hover:bg-white/10 text-white border border-[#222226] rounded-xl text-xs font-semibold transition-colors mt-2"
                  >
                    Ver Tudo em Configurações
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. Seção "Minhas compras" (4 Ícones e Abas do Screenshot) */}
        <div className="space-y-6">
          {/* Título "Minhas compras" em Oswald condensado */}
          <h2 className="font-['Oswald'] font-light text-3xl sm:text-4xl text-white uppercase tracking-wider">
            Minhas compras
          </h2>

          {/* Grid de Ícones das Abas */}
          <div className="grid grid-cols-4 gap-4 text-center">
            
            {/* Aba: A pagar */}
            <button
              onClick={() => setActiveTab(activeTab === "a_pagar" ? null : "a_pagar")}
              className={`flex flex-col items-center gap-3 py-6 px-2 rounded-2xl border transition-all duration-300 ${
                activeTab === "a_pagar"
                  ? "bg-white/5 border-green-500 shadow-lg shadow-green-500/5 text-white scale-105"
                  : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="relative">
                <Wallet size={36} className={`${activeTab === "a_pagar" ? "text-green-400" : ""}`} />
                {getOrdersByStatus("a_pagar").length > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-green-500 text-black font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {getOrdersByStatus("a_pagar").length}
                  </span>
                )}
              </div>
              <span className="font-['Oswald'] font-light text-sm sm:text-base tracking-widest uppercase">
                A pagar
              </span>
            </button>

            {/* Aba: Preparando */}
            <button
              onClick={() => setActiveTab(activeTab === "preparando" ? null : "preparando")}
              className={`flex flex-col items-center gap-3 py-6 px-2 rounded-2xl border transition-all duration-300 ${
                activeTab === "preparando"
                  ? "bg-white/5 border-blue-500 shadow-lg shadow-blue-500/5 text-white scale-105"
                  : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="relative">
                <Package size={36} className={`${activeTab === "preparando" ? "text-blue-400" : ""}`} />
                {getOrdersByStatus("preparando").length > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-blue-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {getOrdersByStatus("preparando").length}
                  </span>
                )}
              </div>
              <span className="font-['Oswald'] font-light text-sm sm:text-base tracking-widest uppercase">
                Preparando
              </span>
            </button>

            {/* Aba: A caminho */}
            <button
              onClick={() => setActiveTab(activeTab === "a_caminho" ? null : "a_caminho")}
              className={`flex flex-col items-center gap-3 py-6 px-2 rounded-2xl border transition-all duration-300 ${
                activeTab === "a_caminho"
                  ? "bg-white/5 border-pink-500 shadow-lg shadow-pink-500/5 text-white scale-105"
                  : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="relative">
                <Truck size={36} className={`${activeTab === "a_caminho" ? "text-pink-400" : ""}`} />
                {getOrdersByStatus("a_caminho").length > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-pink-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {getOrdersByStatus("a_caminho").length}
                  </span>
                )}
              </div>
              <span className="font-['Oswald'] font-light text-sm sm:text-base tracking-widest uppercase">
                A caminho
              </span>
            </button>



          </div>

          {/* 4. Painel Expansivo de Compras Interativo */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {activeTab && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#0b0b0d] border border-[#1e1e23] rounded-3xl overflow-hidden shadow-2xl"
                >
                  <div className="p-6 sm:p-8 space-y-6">
                    
                    {/* Header do Painel */}
                    <div className="flex items-center justify-between border-b border-[#222228] pb-4">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <span className={`w-2 h-4 rounded-full ${
                          activeTab === "a_pagar" ? "bg-green-500" :
                          activeTab === "preparando" ? "bg-blue-500" :
                          activeTab === "a_caminho" ? "bg-pink-500" : "bg-purple-500"
                        }`} />
                        <span className="font-['Oswald'] tracking-wider uppercase">
                          {activeTab === "a_pagar" && "Pedidos aguardando Pagamento"}
                          {activeTab === "preparando" && "Produtos em Preparação"}
                          {activeTab === "a_caminho" && "Encomendas em Trânsito"}
                          {activeTab === "a_avaliar" && "Itens prontos para Avaliação"}
                        </span>
                      </h3>
                      <span className="text-xs text-gray-500">
                        {getOrdersByStatus(activeTab).length} item(ns) encontrado(s)
                      </span>
                    </div>

                    {/* Conteúdo das Listas */}
                    {getOrdersByStatus(activeTab).length === 0 ? (
                      <div className="py-12 text-center text-gray-500 space-y-2">
                        <Info className="mx-auto text-gray-700" size={32} />
                        <p className="text-sm">Nenhum produto nesta categoria no momento.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {getOrdersByStatus(activeTab).map(order => (
                          <div
                            key={order.id}
                            className="p-5 bg-black/60 border border-[#222226] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gray-800 transition-colors"
                          >
                            {/* Nome do Jogo e Data */}
                            <div className="space-y-1">
                              <p className="font-semibold text-white text-sm sm:text-base">{order.name}</p>
                              <div className="flex items-center gap-3 text-xs text-gray-500">
                                <span>Compra realizada em: {order.date}</span>
                                <span>•</span>
                                <span className="uppercase text-[10px] font-mono tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/5">
                                  {order.type === "digital" ? "Chave Digital" : "Entrega Física"}
                                </span>
                              </div>
                            </div>

                            {/* Lado Direito: Ações baseadas na aba */}
                            <div className="flex items-center justify-between md:justify-end gap-6">
                              <p className="font-mono text-green-400 font-bold text-base sm:text-lg">
                                R$ {order.price.toFixed(2).replace(".", ",")}
                              </p>

                              {/* A pagar: Botão Pagar */}
                              {activeTab === "a_pagar" && (
                                <button
                                  onClick={() => handleStartPayment(order)}
                                  className="px-5 py-2 bg-green-500 hover:bg-green-400 text-black font-extrabold rounded-xl text-xs tracking-wider uppercase transition-colors shadow-lg shadow-green-500/10 active:scale-95"
                                >
                                  Pagar agora
                                </button>
                              )}

                              {/* Preparando: Visualizar Etapas */}
                              {activeTab === "preparando" && (
                                <div className="flex flex-col items-end gap-1">
                                  <span className="text-xs text-blue-400 font-bold flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                                    Gerando chave digital
                                  </span>
                                  <span className="text-[10px] text-gray-600">Disponível em instantes</span>
                                </div>
                              )}

                              {/* A caminho: Visualizar Rastreamento */}
                              {activeTab === "a_caminho" && (
                                <div className="flex flex-col items-end gap-1.5">
                                  <span className="text-xs text-pink-400 font-semibold">{order.trackingStatus}</span>
                                  <span className="text-[10px] text-gray-600 font-mono select-text bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                    Rastreio: {order.trackingNumber}
                                  </span>
                                </div>
                              )}



                            </div>

                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>

      {/* 5. Footer (Redes sociais e e-mail idêntico ao Screenshot) */}
      <footer className="w-full bg-[#030303] border-t border-[#111111] pt-12 pb-6 px-6 sm:px-16 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-10 pb-8 border-b border-[#111111]">
          
          {/* Lado Esquerdo: Redes Sociais */}
          <div className="space-y-4">
            <h3 className="font-['Oswald'] font-semibold text-lg tracking-wider text-white uppercase">
              Nos siga nas redes sociais
            </h3>
            {/* Ícones de redes sociais do screenshot */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[#222222] hover:border-blue-500 hover:bg-blue-500/10 flex items-center justify-center text-gray-400 hover:text-blue-500 transition-all hover:scale-105 shadow-md">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#222222] hover:border-pink-500 hover:bg-pink-500/10 flex items-center justify-center text-gray-400 hover:text-pink-500 transition-all hover:scale-105 shadow-md">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#222222] hover:border-blue-400 hover:bg-blue-400/10 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all hover:scale-105 shadow-md">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Lado Direito: Newsletter e WhatsApp */}
          <div className="space-y-4 md:w-96">
            <h3 className="font-['Oswald'] font-semibold text-lg tracking-wider text-white uppercase">
              Fique ligado
            </h3>
            
            <div className="flex items-center gap-3">
              {/* Ícone de Whatsapp */}
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert("Abrindo chat de suporte no WhatsApp: (12) 99999-9999"); }}
                className="w-10 h-10 rounded-full border border-[#222222] hover:border-emerald-500 hover:bg-emerald-500/10 flex items-center justify-center text-gray-400 hover:text-emerald-500 transition-all shrink-0 shadow-md"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.448L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.012 14.077.99 11.45.989 6.012.989 1.59 5.358 1.584 10.787c-.002 1.716.463 3.39 1.345 4.876l-.99 3.612 3.702-.971zm12.333-6.2c-.312-.156-1.848-.91-2.128-1.012-.282-.102-.487-.156-.692.156-.206.312-.796.994-.975 1.2-.178.204-.356.23-.668.074-1.045-.522-1.787-.966-2.507-2.193-.19-.327.19-.304.544-1.01.077-.156.038-.292-.019-.398-.057-.105-.487-1.173-.667-1.605-.175-.421-.367-.363-.505-.37-.13-.006-.28-.008-.43-.008-.15 0-.393.056-.599.282-.206.226-.786.768-.786 1.872 0 1.104.804 2.167.917 2.32.112.152 1.58 2.413 3.829 3.387 1.62.702 2.256.772 3.064.652.483-.072 1.48-.604 1.687-1.19.206-.583.206-1.085.144-1.19-.062-.105-.226-.157-.538-.313z"/>
                </svg>
              </a>

              {/* Formulário de e-mail */}
              <form onSubmit={handleNewsletterSubmit} className="flex-1 flex gap-2 relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={newsletterSuccess ? "E-mail cadastrado!" : "Email"}
                  disabled={newsletterSuccess}
                  className={`w-full bg-[#1c1c21] border border-[#2c2c36] focus:border-green-500/50 rounded-xl py-2 px-4 pr-10 text-xs font-light text-white focus:outline-none transition-all placeholder:text-gray-600 ${
                    newsletterSuccess ? "text-green-400 border-green-500/30" : ""
                  }`}
                />
                <button
                  type="submit"
                  disabled={newsletterSuccess}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-white transition-colors ${
                    newsletterSuccess ? "text-green-400" : ""
                  }`}
                >
                  {newsletterSuccess ? <Check size={14} /> : <Send size={14} />}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Rodapé Legal e CNPJ do Screenshot */}
        <div className="max-w-5xl mx-auto pt-6 text-center space-y-3">
          <p className="text-[#646464] text-[10px]">
            © 2026 Access Game. Todos os direitos reservados
          </p>
          <p className="text-[#383838] text-[9px] leading-relaxed max-w-2xl mx-auto">
            <a href="#" className="hover:underline hover:text-gray-400">Política de privacidade</a>
            {" | "}
            <a href="#" className="hover:underline hover:text-gray-400">Termos de utilização</a>
            {" | "}
            Access Game / CNPJ: XX.XXX.XXX/YYYY-ZZ / Rua: XXXXXXXXXX, ZZZ - Bairro: XXXXX / Caraguatatuba / SP CEP: XXXXX-ZZZ
          </p>
        </div>
      </footer>

      {/* MODAL 1: Checkout de Pagamento (A pagar) */}
      <AnimatePresence>
        {payingOrder && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0e0e11] border border-[#222228] rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-6"
            >
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold uppercase tracking-wider font-['Oswald'] text-white">
                  Pagamento Instantâneo Pix
                </h3>
                <p className="text-xs text-gray-500">Pague no Pix para liberação imediata do seu jogo</p>
              </div>

              {/* Detalhes do Item */}
              <div className="p-4 bg-black/60 border border-[#222226] rounded-2xl flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-gray-200 truncate max-w-[200px]">{payingOrder.name}</p>
                  <span className="text-[10px] text-gray-500">{payingOrder.date}</span>
                </div>
                <span className="font-mono text-green-400 font-bold text-base">
                  R$ {payingOrder.price.toFixed(2).replace(".", ",")}
                </span>
              </div>

              {/* Status de Pagamento */}
              <div className="flex flex-col items-center justify-center p-8 bg-[#1c1c21] rounded-3xl border border-[#2c2c36] w-full mx-auto shadow-inner relative overflow-hidden min-h-[180px]">
                {pixPaid ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 text-white"
                  >
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                      <Check size={32} strokeWidth={3} />
                    </div>
                    <div className="text-center">
                      <span className="font-bold text-lg block">PAGAMENTO APROVADO!</span>
                      <span className="text-xs text-gray-400">Seu jogo está sendo liberado...</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 border border-blue-500/20">
                      <Wallet size={32} />
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-white block uppercase tracking-widest">Aguardando Pagamento</span>
                      <p className="text-[10px] text-gray-400 max-w-[200px]">
                        Clique no botão abaixo para confirmar o pagamento via PIX Copia e Cola.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Ações */}
              <div className="flex gap-3">
                <button
                  disabled={pixPaid}
                  onClick={() => setPayingOrder(null)}
                  className="flex-1 py-2.5 bg-[#17171d] border border-[#2c2c36] text-gray-400 hover:text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  disabled={pixPaid}
                  onClick={handleConfirmPayment}
                  className="flex-1 py-2.5 bg-green-500 hover:bg-green-400 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all disabled:bg-green-700 disabled:text-gray-400 flex items-center justify-center gap-1.5"
                >
                  {pixPaid ? (
                    <span>Processando...</span>
                  ) : (
                    <>
                      <Check size={14} strokeWidth={2.5} />
                      <span>Confirmar PIX</span>
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Carrinho Drawer */}
      <AnimatePresence>
        {showCart && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-end z-50">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full md:w-96 bg-[#0e0e11] border-t border-[#222228] rounded-t-3xl p-6 space-y-6 max-h-[70vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-4 border-b border-[#222228]">
                <h3 className="text-lg font-bold uppercase tracking-wider">Carrinho (3 itens)</h3>
                <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-white text-2xl leading-none">
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-black/40 border border-[#222226] rounded-xl flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">Elden Ring: Shadow</p>
                    <p className="text-xs text-gray-400 mt-1">Chave Steam</p>
                  </div>
                  <p className="font-bold text-green-400">R$ 154,90</p>
                </div>
                
                <div className="p-4 bg-black/40 border border-[#222226] rounded-xl flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">HyperX Cloud II</p>
                    <p className="text-xs text-gray-400 mt-1">Headset Gamer</p>
                  </div>
                  <p className="font-bold text-green-400">R$ 529,90</p>
                </div>
                
                <div className="p-4 bg-black/40 border border-[#222226] rounded-xl flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">Hades II</p>
                    <p className="text-xs text-gray-400 mt-1">Steam Early Access</p>
                  </div>
                  <p className="font-bold text-green-400">R$ 89,99</p>
                </div>
              </div>
              
              <div className="border-t border-[#222228] pt-4 space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Total:</span>
                  <span className="font-bold text-green-400 text-lg">R$ 774,79</span>
                </div>
                <button className="w-full py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl uppercase tracking-wider transition-colors">
                  Ir ao Checkout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Suporte Online Drawer */}
      <AnimatePresence>
        {showChat && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-end z-50">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full md:w-96 bg-[#0e0e11] border-t border-[#222228] rounded-t-3xl p-6 space-y-4 max-h-[70vh] flex flex-col"
            >
              <div className="flex justify-between items-center pb-4 border-b border-[#222228]">
                <h3 className="text-lg font-bold uppercase tracking-wider">Suporte Online</h3>
                <button onClick={() => setShowChat(false)} className="text-gray-400 hover:text-white text-2xl leading-none">
                  ×
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 min-h-[300px]">
                <div className="text-xs text-gray-500 text-center">
                  Conectando com um agente...
                </div>
                
                <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-3 text-xs max-w-[80%]">
                  <p>Oi! Como posso ajudar você hoje?</p>
                  <p className="text-gray-400 text-[10px] mt-1">Agente - 12:45</p>
                </div>
              </div>
              
              <div className="border-t border-[#222228] pt-4 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Digite sua mensagem..."
                  className="flex-1 bg-black border border-[#222226] rounded-lg px-3 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500"
                />
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors">
                  <Send size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
