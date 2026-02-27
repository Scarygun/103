
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * AIMEDX Logo Component
 * 
 * LOGOTIPNI QO'LDA O'ZGARTIRISH UCHUN:
 * 1. Agar sizda rasm bo'lsa (PNG, SVG, JPG), 'useCustomImage' ni true qiling 
 *    va 'customImageSrc' ga rasm yo'lini yozing.
 * 2. Agar sizda boshqa SVG kod bo'lsa, pastdagi <svg> ichidagi <path> larni almashtiring.
 */
export const Logo: React.FC<LogoProps> = ({ className = "", size = 40 }) => {
  // --- SOZLAMALAR ---
  const useCustomImage = true; // Rasmdan foydalanish uchun buni 'true' qiling
  const customImageSrc = "/logo.png"; // O'zingizning logotipingiz yo'lini yozing
  // ------------------

  if (useCustomImage) {
    return (
      <img 
        src={customImageSrc} 
        width={size} 
        height={size} 
        className={`${className} h-16 w-16 object-contain`} 
        alt="AIMEDX Logo" 
        onError={(e) => {
          // Rasm topilmasa xatolik chiqmasligi uchun
          (e.target as HTMLImageElement).style.display = 'none';
        }}
      />
    );
  }

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 400 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="50" y1="50" x2="350" y2="350" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A3E6D8" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
      </defs>
      
      {/* Crescent Moon Path */}
      <path 
        d="M310,130C285,90,240,65,190,65C115,65,55,125,55,200C55,275,115,335,190,335C240,335,285,310,310,270C280,290,240,305,195,305C135,305,85,255,85,195C85,135,135,85,195,85C240,85,280,100,310,130Z" 
        fill="url(#logoGradient)"
      />
      
      {/* Heartbeat Pulse Line */}
      <path 
        d="M185,200H220L235,150L255,250L275,200H320" 
        stroke="url(#logoGradient)" 
        strokeWidth="14" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};
