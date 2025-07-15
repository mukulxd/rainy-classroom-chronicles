import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowing?: boolean;
}

const GlassCard = ({ children, className, glowing = false }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "relative backdrop-blur-md bg-card/40 border border-border/30 rounded-2xl shadow-glass transition-all duration-300 hover:shadow-rain hover:bg-card/50",
        glowing && "animate-pulse-cozy",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-glass rounded-2xl opacity-50" />
      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;