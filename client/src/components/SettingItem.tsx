import { ReactNode } from "react";
import { Switch } from "@/components/ui/switch";

interface SettingItemProps {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  icon?: ReactNode;
}

export function SettingItem({
  title,
  description,
  checked,
  onCheckedChange,
  icon,
}: SettingItemProps) {
  return (
    <div className="flex items-center justify-between p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl hover:border-[#383838] transition-all group">
      <div className="flex-1">
        {icon && <div className="flex items-center gap-2 mb-1">{icon}</div>}
        <p className="text-white font-semibold text-base">{title}</p>
        <p className="text-[#646464] text-xs mt-2">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
