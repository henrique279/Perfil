import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface MenuButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}

export function MenuButton({ icon, label, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-3 bg-[#0b0b0b] border border-[#383838] rounded-lg text-white hover:border-white transition-all font-semibold text-sm flex items-center justify-between group"
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
    </button>
  );
}
