import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/logo.jpeg"
        alt="QR POS"
        className="w-10 h-10 rounded-lg object-cover shadow-inner"
      />
      <span className="font-bold text-xl tracking-wide text-white drop-shadow-md">
        QR <span className="text-[#96e6a1]">POS</span>
      </span>
    </div>
  );
}
