"use client";

import React from "react";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`rounded-xl border border-white/5 bg-[#141517] shadow-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/12 hover:shadow-md hover:-translate-y-[1px] overflow-hidden ${className}`}
      {...props}
    >
      <div className="w-full h-full">
        {children}
      </div>
    </div>
  );
};
export default GlowCard;
