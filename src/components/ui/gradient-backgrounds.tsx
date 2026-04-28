import { cn } from "@/lib/utils";
import React from "react";

export const GradientBackground = ({ children, className }: { children?: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("w-full relative", className)}>
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #6366f1 100%)",
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
};
