import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* CSS-only representation of the QR POS logo style */}
      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white shadow-inner flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0055FF] via-[#00AACC] to-[#66CC33] opacity-20"></div>
        <div className="font-black text-xl tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#004e92] via-[#00c6ff] to-[#96e6a1] italic transform -skew-x-6">
          QR
        </div>
      </div>
      <span className="font-bold text-xl tracking-wide text-white drop-shadow-md">
        QR <span className="text-[#96e6a1]">POS</span>
      </span>
    </div>
  );
}
