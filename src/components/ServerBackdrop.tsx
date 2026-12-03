import React from 'react';
import { BackgroundThemeId } from '../types/game';
import { SERVER_BACKGROUNDS } from '../data/subjectsAndServers';

interface ServerBackdropProps {
  backgroundId: BackgroundThemeId;
  className?: string;
}

export const ServerBackdrop: React.FC<ServerBackdropProps> = ({
  backgroundId,
  className = ''
}) => {
  const bg = SERVER_BACKGROUNDS.find((b) => b.id === backgroundId) || SERVER_BACKGROUNDS[0];

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-amber-300 via-pink-300 to-cyan-300 ${className}`}
    >
      {bg.imageUrl ? (
        <img
          src={bg.imageUrl}
          alt={bg.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90 saturate-135 transition-all duration-500"
        />
      ) : backgroundId === 'meadow' ? (
        <div className="w-full h-full bg-gradient-to-b from-amber-200 via-rose-200 to-lime-300">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rainbowArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.7" />
                <stop offset="25%" stopColor="#F59E0B" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#10B981" stopOpacity="0.7" />
                <stop offset="75%" stopColor="#3B82F6" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path d="M120 480 A480 420 0 0 1 1080 480" fill="none" stroke="url(#rainbowArc)" strokeWidth="42" />
            <circle cx="1020" cy="110" r="64" fill="#FBBF24" />
            <circle cx="1020" cy="110" r="88" fill="#FDE047" fillOpacity="0.35" />
            <path d="M0 410 Q320 310 680 400 T1200 360 L1200 600 L0 600 Z" fill="#22C55E" fillOpacity="0.85" />
            <path d="M0 470 Q420 390 820 460 T1200 440 L1200 600 L0 600 Z" fill="#10B981" fillOpacity="0.9" />
            <circle cx="180" cy="490" r="10" fill="#F43F5E" />
            <circle cx="340" cy="520" r="12" fill="#FBBF24" />
            <circle cx="560" cy="500" r="10" fill="#EC4899" />
            <circle cx="780" cy="525" r="12" fill="#F59E0B" />
            <circle cx="960" cy="485" r="11" fill="#A855F7" />
          </svg>
        </div>
      ) : backgroundId === 'sunset' ? (
        <div className="w-full h-full bg-gradient-to-b from-amber-300 via-orange-400 to-rose-400">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <circle cx="600" cy="250" r="110" fill="#FEF08A" fillOpacity="0.9" />
            <circle cx="600" cy="250" r="150" fill="#FDE047" fillOpacity="0.35" />
            <path d="M0 390 Q320 330 620 380 T1200 350 L1200 600 L0 600 Z" fill="#FB7185" fillOpacity="0.7" />
            <path d="M0 455 Q380 410 780 450 T1200 420 L1200 600 L0 600 Z" fill="#F97316" fillOpacity="0.85" />
            <ellipse cx="600" cy="495" rx="220" ry="18" fill="#FEF08A" fillOpacity="0.55" />
          </svg>
        </div>
      ) : backgroundId === 'candy' ? (
        <div className="w-full h-full bg-gradient-to-br from-pink-300 via-yellow-200 to-teal-300">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <path d="M0 420 Q300 320 600 400 T1200 360 L1200 600 L0 600 Z" fill="#F472B6" fillOpacity="0.65" />
            <path d="M0 480 Q360 420 760 480 T1200 450 L1200 600 L0 600 Z" fill="#2DD4BF" fillOpacity="0.75" />
            <circle cx="200" cy="140" r="46" fill="#F9A8D4" fillOpacity="0.85" />
            <circle cx="245" cy="145" r="36" fill="#FDE047" fillOpacity="0.8" />
            <circle cx="940" cy="150" r="52" fill="#5EEAD4" fillOpacity="0.85" />
            <circle cx="990" cy="155" r="38" fill="#F472B6" fillOpacity="0.8" />
            <circle cx="460" cy="490" r="14" fill="#FEF08A" />
            <circle cx="710" cy="510" r="16" fill="#FB7185" />
            <circle cx="880" cy="480" r="12" fill="#FFFFFF" />
          </svg>
        </div>
      ) : backgroundId === 'sakura' ? (
        <div className="w-full h-full bg-gradient-to-b from-sky-300 via-pink-200 to-rose-300">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <path d="M0 430 Q350 350 720 420 T1200 380 L1200 600 L0 600 Z" fill="#FDA4AF" fillOpacity="0.75" />
            <path d="M0 490 Q420 430 860 490 T1200 460 L1200 600 L0 600 Z" fill="#FB7185" fillOpacity="0.75" />
            <circle cx="150" cy="110" r="78" fill="#F43F5E" fillOpacity="0.55" />
            <circle cx="220" cy="140" r="58" fill="#FDA4AF" fillOpacity="0.85" />
            <circle cx="1050" cy="120" r="82" fill="#F472B6" fillOpacity="0.65" />
            <circle cx="980" cy="155" r="52" fill="#FECDD3" fillOpacity="0.9" />
            <ellipse cx="420" cy="220" rx="10" ry="6" transform="rotate(25 420 220)" fill="#FFF1F2" />
            <ellipse cx="640" cy="170" rx="11" ry="6" transform="rotate(-18 640 170)" fill="#FECDD3" />
            <ellipse cx="800" cy="270" rx="10" ry="5" transform="rotate(35 800 270)" fill="#FFF1F2" />
            <ellipse cx="520" cy="310" rx="9" ry="5" transform="rotate(-30 520 310)" fill="#FDA4AF" />
          </svg>
        </div>
      ) : backgroundId === 'aurora' ? (
        <div className="w-full h-full bg-gradient-to-br from-cyan-400 via-teal-400 to-violet-500">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <path d="M0 180 Q320 90 640 180 T1200 140 L1200 320 Q880 260 580 310 T0 280 Z" fill="#34D399" fillOpacity="0.55" />
            <path d="M0 240 Q360 170 720 250 T1200 200 L1200 380 Q840 330 500 370 T0 340 Z" fill="#A78BFA" fillOpacity="0.55" />
            <path d="M0 450 L220 310 L420 450 L680 290 L920 450 L1200 320 L1200 600 L0 600 Z" fill="#0F766E" fillOpacity="0.7" />
            <circle cx="210" cy="95" r="5" fill="#FEF08A" />
            <circle cx="520" cy="70" r="6" fill="#FFFFFF" />
            <circle cx="880" cy="105" r="5" fill="#A5F3FC" />
            <circle cx="1050" cy="80" r="4" fill="#FDE047" />
          </svg>
        </div>
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-500">
          <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <polygon points="100,600 220,220 340,600" fill="#EC4899" fillOpacity="0.75" />
            <polygon points="280,600 390,310 500,600" fill="#F59E0B" fillOpacity="0.65" />
            <polygon points="860,600 1000,180 1140,600" fill="#06B6D4" fillOpacity="0.8" />
            <polygon points="480,600 600,290 720,600" fill="#A855F7" fillOpacity="0.75" />
            <circle cx="240" cy="140" r="6" fill="#FDE047" />
            <circle cx="610" cy="120" r="8" fill="#F9A8D4" />
            <circle cx="880" cy="150" r="6" fill="#67E8F9" />
          </svg>
        </div>
      )}

      {/* Multi-color joyful glow orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-300/35 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-pink-400/30 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-cyan-400/25 blur-3xl" />

      {/* Vibrant theme tint */}
      <div className={`absolute inset-0 bg-gradient-to-b ${bg.gradientClass}`} />
      <div className="absolute inset-0 bg-white/10" />
    </div>
  );
};
