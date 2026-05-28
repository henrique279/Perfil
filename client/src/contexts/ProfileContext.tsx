import React, { createContext, useContext, useState, ReactNode } from "react";

export interface GameOrder {
  id: string;
  name: string;
  price: number;
  type: "digital" | "physical";
  status: "a_pagar" | "preparando" | "a_caminho" | "a_avaliar" | "concluido";
  date: string;
  trackingNumber?: string;
  trackingStatus?: string;
  rating?: number;
  reviewText?: string;
  reviewed?: boolean;
}

interface ProfileData {
  name: string;
  username: string;
  email: string;
  bio: string;
  website: string;
  avatarImage: string | null;
  gender: string;
}

interface ProfileContextType {
  profile: ProfileData;
  orders: GameOrder[];
  updateProfile: (newData: Partial<ProfileData>) => void;
  payOrder: (orderId: string) => void;
  rateOrder: (orderId: string, rating: number, reviewText: string) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

const initialOrders: GameOrder[] = [
  // A Pagar
  {
    id: "ord-1",
    name: "Elden Ring: Shadow of the Erdtree (Chave Steam)",
    price: 154.90,
    type: "digital",
    status: "a_pagar",
    date: "28 de Mai de 2026"
  },
  {
    id: "ord-2",
    name: "Headset Gamer HyperX Cloud II Wireless",
    price: 529.90,
    type: "physical",
    status: "a_pagar",
    date: "27 de Mai de 2026"
  },
  // Preparando
  {
    id: "ord-3",
    name: "Cyberpunk 2077: Ultimate Edition (Chave Steam)",
    price: 120.00,
    type: "digital",
    status: "preparando",
    date: "25 de Mai de 2026"
  },
  {
    id: "ord-4",
    name: "Mouse Gamer Razer DeathAdder V3",
    price: 389.90,
    type: "physical",
    status: "preparando",
    date: "26 de Mai de 2026"
  },
  // A Caminho
  {
    id: "ord-5",
    name: "PlayStation 5 Slim 1TB + Returnal",
    price: 3799.00,
    type: "physical",
    status: "a_caminho",
    date: "22 de Mai de 2026",
    trackingNumber: "BR987654321BR",
    trackingStatus: "Objeto em rota de entrega para o destinatário"
  },
  {
    id: "ord-6",
    name: "Resident Evil 4 Remake (Mídia Física PS5)",
    price: 199.90,
    type: "physical",
    status: "a_caminho",
    date: "24 de Mai de 2026",
    trackingNumber: "BR123456789BR",
    trackingStatus: "Objeto postado nos Correios - São Paulo/SP"
  },
  // A Avaliar
  {
    id: "ord-7",
    name: "Hades II (Steam Early Access Key)",
    price: 89.99,
    type: "digital",
    status: "a_avaliar",
    date: "15 de Mai de 2026",
    reviewed: false
  },
  {
    id: "ord-8",
    name: "Nintendo Switch OLED - White Edition",
    price: 1980.00,
    type: "physical",
    status: "a_avaliar",
    date: "10 de Mai de 2026",
    reviewed: false
  }
];

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>({
    name: "FULano",
    username: "fulano_gameplay",
    email: "fulano@accessgame.com",
    bio: "Jogador apaixonado por RPGs, novidades tecnológicas e jogos competitivos. 🎮👾✨",
    website: "accessgame.com.br",
    avatarImage: null,
    gender: "Não informar"
  });

  const [orders, setOrders] = useState<GameOrder[]>(initialOrders);

  const updateProfile = (newData: Partial<ProfileData>) => {
    setProfile(prev => ({ ...prev, ...newData }));
  };

  const payOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            status: "preparando"
          };
        }
        return order;
      })
    );
  };

  const rateOrder = (orderId: string, rating: number, reviewText: string) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            reviewed: true,
            rating,
            reviewText,
            status: "concluido"
          };
        }
        return order;
      })
    );
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        orders,
        updateProfile,
        payOrder,
        rateOrder
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
}
