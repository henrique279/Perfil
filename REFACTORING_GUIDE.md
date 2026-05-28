# Guia de Refatoração - Perfil Design Premium

## Visão Geral

Este projeto foi refatorado seguindo os princípios da disciplina **FRONT-END 3**, com foco em:

- **Componentização**: Divisão do código em componentes reutilizáveis
- **Gestão de Estados**: Uso de hooks customizados para gerenciar estados
- **Controle de Rotas**: Estrutura preparada para roteamento com `wouter`
- **Ciclo de Vida**: Hooks para gerenciar efeitos colaterais
- **Estilização**: Componentes estilizados com TailwindCSS

## Estrutura de Componentes

### Componentes Principais

#### `SecurityModal.tsx`
Componente base reutilizável para todas as modais de segurança. Fornece:
- Header com ícone e título
- Área de conteúdo flexível
- Footer com botões de ação
- Estilo consistente com o design premium

**Uso:**
```tsx
<SecurityModal
  isOpen={isOpen}
  onClose={onClose}
  title="Título"
  subtitle="Subtítulo"
  icon={<IconComponent />}
  iconBgGradient="bg-gradient-to-br from-color-500/20 to-color-500/20"
  iconBorderColor="border-color-500/30"
  footer={<ButtonsComponent />}
>
  {/* Conteúdo */}
</SecurityModal>
```

#### `SettingItem.tsx`
Componente para itens de configuração com toggle. Inclui:
- Ícone opcional
- Título e descrição
- Switch para ativar/desativar

**Uso:**
```tsx
<SettingItem
  title="Título da Configuração"
  description="Descrição detalhada"
  checked={value}
  onCheckedChange={handleChange}
  icon={<IconComponent />}
/>
```

#### `SettingSection.tsx`
Componente para agrupar itens de configuração em seções. Fornece:
- Título com indicador de cor
- Separador visual
- Espaçamento consistente

**Uso:**
```tsx
<SettingSection title="Nome da Seção" dotColor="bg-blue-400">
  {/* SettingItems */}
</SettingSection>
```

#### `MenuButton.tsx`
Componente para botões de menu com ícone e seta. Inclui:
- Ícone customizável
- Animação ao hover
- Estilo consistente

**Uso:**
```tsx
<MenuButton
  icon={<IconComponent />}
  label="Rótulo"
  onClick={handleClick}
/>
```

### Modais Específicas

#### `SecurityPrivacyModal.tsx`
Modal para configurações de segurança e privacidade. Contém:
- Seção de Segurança da Conta (2FA, Alertas)
- Seção de Privacidade do Perfil
- Seção de Dados e Rastreamento

#### `NotificationsModal.tsx`
Modal para preferências de notificações. Contém:
- Canais de Notificação (Email, SMS)
- Tipos de Notificação
- Avisos importantes

#### `ChangePasswordModal.tsx`
Modal para alterar senha. Inclui:
- Campo de nova senha com toggle de visibilidade
- Campo de confirmação
- Dicas de segurança

## Hooks Customizados

### `useModalState.ts`
Gerencia o estado de abertura/fechamento de modais.

**API:**
```tsx
const {
  showPasswordModal,
  showSecurityModal,
  showNotificationModal,
  openModal,
  closeModal,
  setShowPasswordModal,
  setShowSecurityModal,
  setShowNotificationModal,
} = useModalState();
```

### `useSecuritySettings.ts`
Gerencia configurações de segurança com valores padrão.

**API:**
```tsx
const {
  securitySettings,
  setSecuritySettings,
  updateSetting,
  resetSettings,
} = useSecuritySettings();
```

### `useNotificationSettings.ts`
Gerencia configurações de notificações com valores padrão.

**API:**
```tsx
const {
  notifSettings,
  setNotifSettings,
  updateSetting,
  resetSettings,
} = useNotificationSettings();
```

### `useNotification.ts`
Gerencia notificações com timeout automático.

**API:**
```tsx
const {
  notification,
  notificationType,
  showNotification,
} = useNotification();
```

## Benefícios da Refatoração

### 1. **Reutilização de Código**
- Componentes genéricos podem ser usados em diferentes contextos
- Redução de duplicação de código

### 2. **Manutenibilidade**
- Código mais organizado e estruturado
- Fácil localizar e corrigir bugs
- Mudanças em um componente não afetam outros

### 3. **Escalabilidade**
- Fácil adicionar novas funcionalidades
- Estrutura preparada para crescimento
- Padrões consistentes facilitam onboarding

### 4. **Testabilidade**
- Componentes isolados são mais fáceis de testar
- Hooks customizados podem ser testados independentemente

### 5. **Performance**
- Componentes menores carregam mais rápido
- Melhor otimização de re-renders

## Padrões de Desenvolvimento

### Nomenclatura
- Componentes: PascalCase (ex: `SecurityModal.tsx`)
- Hooks: camelCase com prefixo `use` (ex: `useModalState.ts`)
- Props: camelCase (ex: `isOpen`, `onClose`)

### Estrutura de Pastas
```
client/src/
├── components/
│   ├── SecurityModal.tsx
│   ├── SecurityPrivacyModal.tsx
│   ├── NotificationsModal.tsx
│   ├── ChangePasswordModal.tsx
│   ├── SettingItem.tsx
│   ├── SettingSection.tsx
│   └── MenuButton.tsx
├── hooks/
│   ├── useModalState.ts
│   ├── useSecuritySettings.ts
│   ├── useNotificationSettings.ts
│   └── useNotification.ts
└── pages/
    └── Login.tsx
```

### Tipagem TypeScript
Todos os componentes e hooks utilizam TypeScript para melhor type-safety:
```tsx
interface ComponentProps {
  isOpen: boolean;
  onClose: () => void;
  // ...
}
```

## Como Estender

### Adicionar Nova Modal
1. Crie um novo componente que estenda `SecurityModal`
2. Defina as seções usando `SettingSection`
3. Use `SettingItem` para cada configuração
4. Importe e use em `Login.tsx`

### Adicionar Novo Hook
1. Crie o arquivo em `hooks/`
2. Defina as interfaces de estado
3. Implemente a lógica de gerenciamento
4. Exporte as funções e estados

### Adicionar Novo Componente
1. Crie o arquivo em `components/`
2. Defina as props com TypeScript
3. Implemente a lógica e estilo
4. Exporte o componente

## Próximos Passos

- [ ] Implementar persistência de estado (localStorage/API)
- [ ] Adicionar validações mais robustas
- [ ] Criar testes unitários
- [ ] Implementar animações com Framer Motion
- [ ] Adicionar suporte a temas (dark/light)
- [ ] Integrar com backend real

## Referências

- [React Hooks Documentation](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Components](https://www.radix-ui.com/)
