import { ReactNode } from "react";
import { X } from "lucide-react";

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  icon: ReactNode;
  iconBgGradient: string;
  iconBorderColor: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function SecurityModal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  iconBgGradient,
  iconBorderColor,
  children,
  footer,
}: SecurityModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#0b0b0b] border border-[#383838] rounded-[25px] p-8 max-w-2xl w-full space-y-8 my-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl ${iconBgGradient} flex items-center justify-center border ${iconBorderColor}`}>
              {icon}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">{title}</h2>
              <p className="text-[#646464] text-sm mt-1">{subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#646464] hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div>{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex gap-3 pt-4 border-t border-[#383838]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
