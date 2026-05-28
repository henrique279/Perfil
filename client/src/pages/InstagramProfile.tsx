import { useState } from "react";
import { useProfile, Post, Comment } from "@/contexts/ProfileContext";
import { useLocation } from "wouter";
import {
  Home as HomeIcon,
  Search,
  Compass,
  MessageSquare,
  Heart,
  PlusSquare,
  User,
  Settings,
  Grid,
  Bookmark,
  Tag,
  X,
  Send,
  Link2,
  Check,
  MoreHorizontal,
  ChevronLeft,
  Menu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InstagramProfile() {
  const { profile, posts, toggleLikePost, toggleBookmarkPost, addCommentToPost } = useProfile();
  const [, setLocation] = useLocation();

  // Estados locais
  const [activeTab, setActiveTab] = useState<"posts" | "saved" | "tagged">("posts");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [commentText, setCommentText] = useState("");
  const [followed, setFollowed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Iniciais do Avatar
  const avatarInitials = profile.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Redireciona para edição
  const handleEditProfile = () => {
    setLocation("/edit");
  };

  // Abre modal de post
  const handleOpenPost = (post: Post) => {
    setSelectedPost(post);
  };

  // Fecha modal de post
  const handleClosePost = () => {
    setSelectedPost(null);
    setCommentText("");
  };

  // Adiciona comentário
  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPost || !commentText.trim()) return;

    addCommentToPost(selectedPost.id, commentText);
    
    // Atualiza a modal localmente
    const updatedPost = posts.find(p => p.id === selectedPost.id);
    if (updatedPost) {
      // Cria o novo comentário temporário para exibição imediata na modal
      const newComment: Comment = {
        id: `temp-${Date.now()}`,
        username: profile.username,
        avatar: profile.avatarImage || undefined,
        text: commentText.trim(),
        time: "1s"
      };
      setSelectedPost({
        ...selectedPost,
        comments: [...selectedPost.comments, newComment],
        commentsCount: selectedPost.commentsCount + 1
      });
    }
    setCommentText("");
  };

  // Filtra posts baseado na aba ativa
  const filteredPosts = posts.filter(post => {
    if (activeTab === "posts") return true;
    if (activeTab === "saved") return post.bookmarked;
    if (activeTab === "tagged") return post.id === "post-2" || post.id === "post-5"; // mock tagged posts
    return true;
  });

  // Destaques mock
  const highlights = [
    { id: "h1", emoji: "✈️", title: "Viagens" },
    { id: "h2", emoji: "💻", title: "Projetos" },
    { id: "h3", emoji: "🎨", title: "Design" },
    { id: "h4", emoji: "☕", title: "Café" },
    { id: "h5", emoji: "🐕", title: "Pets" },
    { id: "h6", emoji: "📚", title: "Leituras" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row relative font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-[#222222] bg-[#000000] p-6 h-screen sticky top-0 justify-between shrink-0">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3 py-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent italic tracking-wider font-serif">
              Instagram
            </span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-mono font-semibold tracking-wider text-purple-300 border border-purple-500/20">
              PREMIUM
            </span>
          </div>

          {/* Nav Links */}
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <HomeIcon size={22} className="group-hover:scale-110 transition-transform" />
              <span>Página Inicial</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <Search size={22} className="group-hover:scale-110 transition-transform" />
              <span>Pesquisa</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <Compass size={22} className="group-hover:scale-110 transition-transform" />
              <span>Explorar</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <MessageSquare size={22} className="group-hover:scale-110 transition-transform" />
              <span>Mensagens</span>
              <span className="ml-auto w-5 h-5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                2
              </span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <Heart size={22} className="group-hover:scale-110 transition-transform" />
              <span>Notificações</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <PlusSquare size={22} className="group-hover:scale-110 transition-transform" />
              <span>Criar</span>
            </button>
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/5 shadow-lg shadow-white/5">
              <User size={22} className="text-pink-500" />
              <span>Perfil</span>
            </button>
            <button onClick={handleEditProfile} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white font-medium text-sm group">
              <Settings size={22} className="group-hover:rotate-45 transition-transform duration-300" />
              <span>Configurações</span>
            </button>
          </nav>
        </div>

        {/* User Card */}
        <div className="border-t border-[#222222] pt-6 flex items-center gap-3">
          {profile.avatarImage ? (
            <img src={profile.avatarImage} alt="Avatar" className="w-10 h-10 rounded-full object-cover border border-purple-500/30" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-sm">
              {avatarInitials}
            </div>
          )}
          <div className="overflow-hidden">
            <p className="font-semibold text-xs truncate">{profile.name}</p>
            <p className="text-[10px] text-gray-400 truncate">@{profile.username}</p>
          </div>
        </div>
      </aside>

      {/* Header - Mobile */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-[#000000] border-b border-[#222222] z-30 sticky top-0">
        <span className="text-xl font-bold bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent italic tracking-wider font-serif">
          Instagram
        </span>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-gray-400 hover:text-white transition-colors">
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="md:hidden fixed right-0 top-0 bottom-0 w-64 bg-[#0a0a0a] border-l border-[#222222] z-50 p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#222222] pb-4">
                  <span className="font-bold text-lg text-pink-500">Menu</span>
                  <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
                    <X size={20} />
                  </button>
                </div>
                <nav className="space-y-3">
                  <button className="w-full flex items-center gap-3 py-2 text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
                    <HomeIcon size={20} />
                    <span>Início</span>
                  </button>
                  <button className="w-full flex items-center gap-3 py-2 text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
                    <Search size={20} />
                    <span>Pesquisar</span>
                  </button>
                  <button className="w-full flex items-center gap-3 py-2 text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
                    <MessageSquare size={20} />
                    <span>Mensagens</span>
                  </button>
                  <button className="w-full flex items-center gap-3 py-2 text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
                    <Heart size={20} />
                    <span>Notificações</span>
                  </button>
                  <button className="w-full flex items-center gap-3 py-2 text-gray-300 hover:text-white" onClick={handleEditProfile}>
                    <Settings size={20} />
                    <span>Editar Perfil</span>
                  </button>
                </nav>
              </div>

              <div className="flex items-center gap-3 border-t border-[#222222] pt-4">
                {profile.avatarImage ? (
                  <img src={profile.avatarImage} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                    {avatarInitials}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-sm">{profile.name}</p>
                  <p className="text-xs text-gray-400">@{profile.username}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 md:px-12 py-8 max-w-4xl mx-auto w-full">
        
        {/* Profile Info Container */}
        <div className="flex flex-col sm:flex-row items-center gap-8 md:gap-16 border-b border-[#222222] pb-10">
          
          {/* Avatar com Anel Neon Estilo Stories */}
          <div className="relative flex-shrink-0 group">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] shadow-xl group-hover:rotate-45 transition-transform duration-700">
              <div className="w-full h-full rounded-full bg-black p-[2px]">
                {profile.avatarImage ? (
                  <img
                    src={profile.avatarImage}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-600 via-purple-900 to-pink-700 flex items-center justify-center text-white text-3xl sm:text-4xl font-semibold shadow-inner">
                    {avatarInitials}
                  </div>
                )}
              </div>
            </div>
            
            {/* Live Indicator Badge */}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-black animate-pulse">
              LIVE
            </span>
          </div>

          {/* Profile Details */}
          <div className="flex-1 space-y-5 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <h2 className="text-xl sm:text-2xl font-light tracking-wide truncate">
                @{profile.username}
              </h2>
              
              <div className="flex gap-2">
                <button
                  onClick={handleEditProfile}
                  className="px-6 py-1.5 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white border border-[#333333] rounded-lg text-sm font-semibold transition-all hover:border-[#555555] active:scale-95"
                >
                  Editar Perfil
                </button>
                <button
                  onClick={() => setFollowed(!followed)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all active:scale-95 flex items-center gap-1 ${
                    followed
                      ? "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                      : "bg-blue-600 hover:bg-blue-500 text-white"
                  }`}
                >
                  {followed ? (
                    <>
                      <Check size={14} />
                      <span>Seguindo</span>
                    </>
                  ) : (
                    "Seguir"
                  )}
                </button>
                <button className="p-1.5 bg-[#1a1a1a] border border-[#333333] rounded-lg hover:bg-[#2a2a2a] transition-all text-gray-300">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>

            {/* Stats Block */}
            <div className="flex justify-between sm:justify-start gap-8 py-2 border-y sm:border-none border-[#1f1f1f] text-sm">
              <div>
                <span className="font-bold text-white">{posts.length}</span>{" "}
                <span className="text-gray-400">publicações</span>
              </div>
              <div>
                <span className="font-bold text-white">1,420</span>{" "}
                <span className="text-gray-400">seguidores</span>
              </div>
              <div>
                <span className="font-bold text-white">942</span>{" "}
                <span className="text-gray-400">seguindo</span>
              </div>
            </div>

            {/* Bio Block */}
            <div className="space-y-1">
              <h1 className="font-bold text-sm text-white">{profile.name}</h1>
              <p className="text-xs text-purple-400 font-medium">UX/UI & Creative Developer</p>
              <p className="text-sm font-light text-gray-300 leading-relaxed whitespace-pre-line">
                {profile.bio}
              </p>
              {profile.website && (
                <a
                  href={`https://${profile.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-blue-400 hover:underline text-sm font-medium pt-1"
                >
                  <Link2 size={14} />
                  <span>{profile.website}</span>
                </a>
              )}
              
              {/* Social Proof */}
              <div className="text-xs text-gray-400 pt-2 flex items-center gap-1.5">
                <div className="flex -space-x-2">
                  <span className="w-5 h-5 rounded-full bg-blue-500 border border-black flex items-center justify-center text-[7px] font-bold">D</span>
                  <span className="w-5 h-5 rounded-full bg-pink-500 border border-black flex items-center justify-center text-[7px] font-bold">A</span>
                </div>
                <p>Seguido por <span className="font-semibold text-gray-300">deivid.design</span>, <span className="font-semibold text-gray-300">antigravity</span> e mais 15 pessoas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Row */}
        <div className="flex gap-6 overflow-x-auto py-8 no-scrollbar scroll-smooth">
          {highlights.map(h => (
            <div key={h.id} className="flex flex-col items-center gap-2 flex-shrink-0 group cursor-pointer">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[2px] bg-[#222222] group-hover:bg-gradient-to-tr group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-300">
                <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center border-2 border-black group-hover:scale-95 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">{h.emoji}</span>
                </div>
              </div>
              <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{h.title}</span>
            </div>
          ))}
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center border-t border-[#222222]">
          <div className="flex gap-16">
            <button
              onClick={() => setActiveTab("posts")}
              className={`flex items-center gap-2 py-4 border-t-2 text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === "posts"
                  ? "border-white text-white"
                  : "border-transparent text-gray-500 hover:text-gray-300"
              }`}
            >
              <Grid size={16} />
              <span>Publicações</span>
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={`flex items-center gap-2 py-4 border-t-2 text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === "saved"
                  ? "border-white text-white"
                  : "border-transparent text-gray-500 hover:text-gray-300"
              }`}
            >
              <Bookmark size={16} />
              <span>Salvos</span>
            </button>
            <button
              onClick={() => setActiveTab("tagged")}
              className={`flex items-center gap-2 py-4 border-t-2 text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === "tagged"
                  ? "border-white text-white"
                  : "border-transparent text-gray-500 hover:text-gray-300"
              }`}
            >
              <Tag size={16} />
              <span>Marcados</span>
            </button>
          </div>
        </div>

        {/* Posts Grid Layout */}
        {filteredPosts.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500">
              <Grid size={28} />
            </div>
            <p className="text-gray-400 font-medium">Nenhuma publicação encontrada nesta aba</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:gap-6 py-4">
            {filteredPosts.map(post => (
              <div
                key={post.id}
                onClick={() => handleOpenPost(post)}
                className="aspect-square relative overflow-hidden group cursor-pointer bg-neutral-900 border border-[#1f1f1f] rounded-md sm:rounded-lg"
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-sm sm:text-base font-bold text-white z-10">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Heart size={20} className="fill-white text-white" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <MessageSquare size={20} className="fill-white text-white" />
                    <span>{post.commentsCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Post Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-6 overflow-y-auto">
            
            {/* Fechar botão fora da modal no desktop */}
            <button
              onClick={handleClosePost}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors hover:bg-white/10 rounded-full hidden sm:block"
            >
              <X size={26} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-[#0c0c0c] border border-[#222222] rounded-xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row h-auto md:h-[600px] shadow-2xl relative"
            >
              {/* Botão fechar para Mobile */}
              <button
                onClick={handleClosePost}
                className="absolute top-3 right-3 p-1.5 bg-black/50 hover:bg-black/75 rounded-full text-white sm:hidden z-30"
              >
                <X size={20} />
              </button>

              {/* Lado Esquerdo - Imagem do Post */}
              <div className="w-full md:w-3/5 bg-black flex items-center justify-center h-80 md:h-full relative overflow-hidden group">
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.caption}
                  className="w-full h-full object-cover md:object-contain"
                />
                
                {/* Like animation overlay (Double tap style trigger mock) */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Lado Direito - Detalhes e Comentários */}
              <div className="w-full md:w-2/5 flex flex-col h-[400px] md:h-full bg-[#080808]">
                
                {/* Header do Post */}
                <div className="flex items-center justify-between p-4 border-b border-[#1f1f1f]">
                  <div className="flex items-center gap-3">
                    {profile.avatarImage ? (
                      <img src={profile.avatarImage} alt="Avatar" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xs">
                        {avatarInitials}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-sm">@{profile.username}</p>
                      <p className="text-[10px] text-gray-500">Original Creator</p>
                    </div>
                  </div>
                  
                  <button className="text-blue-400 hover:text-white text-xs font-bold px-2 py-1 rounded hover:bg-white/5 transition-all">
                    Seguindo
                  </button>
                </div>

                {/* Comentários Roláveis */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                  
                  {/* Legenda Original do Post */}
                  <div className="flex items-start gap-3 pb-2">
                    {profile.avatarImage ? (
                      <img src={profile.avatarImage} alt="Avatar" className="w-8 h-8 rounded-full object-cover shrink-0" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xs shrink-0">
                        {avatarInitials}
                      </div>
                    )}
                    <div className="text-sm">
                      <span className="font-bold mr-2 text-white">@{profile.username}</span>
                      <span className="text-gray-300 font-light leading-relaxed">{selectedPost.caption}</span>
                      <p className="text-[10px] text-gray-500 mt-1">{selectedPost.date}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#1a1a1a] pt-3" />

                  {/* Lista de Comentários */}
                  {selectedPost.comments.map(c => (
                    <div key={c.id} className="flex items-start gap-3">
                      {c.avatar ? (
                        <img src={c.avatar} alt="Avatar" className="w-7 h-7 rounded-full object-cover shrink-0" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center font-bold text-[10px] text-white shrink-0 uppercase">
                          {c.username.slice(0, 2)}
                        </div>
                      )}
                      <div className="text-sm">
                        <span className="font-bold mr-2 text-white">@{c.username}</span>
                        <span className="text-gray-300 font-light">{c.text}</span>
                        <p className="text-[10px] text-gray-500 mt-0.5 flex items-center gap-2">
                          <span>{c.time}</span>
                          <span className="cursor-pointer hover:text-white">Responder</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Painel de Interação */}
                <div className="p-4 border-t border-[#1f1f1f] bg-[#0c0c0c] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleLikePost(selectedPost.id)}
                        className="text-white hover:scale-110 active:scale-95 transition-transform"
                      >
                        <Heart
                          size={24}
                          className={`${
                            selectedPost.liked || posts.find(p => p.id === selectedPost.id)?.liked
                              ? "fill-red-500 text-red-500 animate-bounce"
                              : "text-white"
                          }`}
                        />
                      </button>
                      <button className="text-white hover:scale-110 active:scale-95 transition-transform">
                        <MessageSquare size={24} />
                      </button>
                      <button className="text-white hover:scale-110 active:scale-95 transition-transform">
                        <Compass size={24} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => toggleBookmarkPost(selectedPost.id)}
                      className="text-white hover:scale-110 active:scale-95 transition-transform"
                    >
                      <Bookmark
                        size={24}
                        className={`${
                          selectedPost.bookmarked || posts.find(p => p.id === selectedPost.id)?.bookmarked
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-white"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Informações Curtidas */}
                  <div>
                    <p className="text-sm font-bold">
                      {posts.find(p => p.id === selectedPost.id)?.likes} curtidas
                    </p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                      {selectedPost.date}
                    </p>
                  </div>
                </div>

                {/* Formulário de Input de Comentário */}
                <form
                  onSubmit={handleSendComment}
                  className="flex items-center gap-2 p-3 bg-[#080808] border-t border-[#1f1f1f]"
                >
                  <input
                    type="text"
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Adicione um comentário..."
                    className="flex-1 bg-transparent text-sm border-none focus:outline-none text-white font-light px-2"
                  />
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className={`text-blue-400 font-bold text-xs px-3 py-1.5 rounded hover:bg-blue-500/10 transition-colors ${
                      !commentText.trim() ? "opacity-30 cursor-not-allowed" : "hover:text-blue-300"
                    }`}
                  >
                    Publicar
                  </button>
                </form>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
