import type { ReactNode } from "react";

type ActionButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  icon: ReactNode;
  inverse?: boolean;
  onClick: () => void;
};

export function ActionButton({ children, disabled, icon, inverse, onClick }: ActionButtonProps) {
  const baseClass =
    "flex items-center justify-center gap-2 rounded-lg border px-4 py-3 font-mono text-sm tracking-[0.08em] transition disabled:cursor-not-allowed disabled:opacity-45";
  const darkClass = "border-white/20 bg-white/5 text-white hover:bg-white/10";
  const lightClass = "border-white/20 bg-white text-black hover:bg-zinc-200";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${inverse ? lightClass : darkClass}`}
    >
      {icon}
      {children}
    </button>
  );
}
