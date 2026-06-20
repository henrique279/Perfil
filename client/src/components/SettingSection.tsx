import { ReactNode } from "react";

interface SettingSectionProps {
  title: string;
  dotColor: string;
  children: ReactNode;
}

export function SettingSection({ title, dotColor, children }: SettingSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-4 border-b border-[#383838]">
        <div className={`w-2 h-2 rounded-full ${dotColor}`}></div>
        <h3 className="text-white font-bold text-lg">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
