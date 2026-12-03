import React, { useState, useRef, useEffect } from 'react';
import {
  Shirt,
  Crown,
  Sparkles,
  Palette,
  Check,
  ArrowLeft,
  RotateCcw,
  RotateCw,
  Play,
  Pause
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { WARDROBE_OPTIONS, SERVER_BACKGROUNDS } from '../data/subjectsAndServers';
import { ExplorerAvatar } from './ExplorerAvatar';
import { soundManager } from '../utils/sound';
import { getBackgroundPalette } from '../utils/themePalettes';

type WardrobeCategory = 'hat' | 'outfit' | 'accessory' | 'hair';

const getAngleLabel = (deg: number) => {
  const norm = ((deg % 360) + 360) % 360;
  if (norm <= 35 || norm >= 325) return 'Mặt trước';
  if (norm >= 145 && norm <= 215) return 'Mặt sau';
  if (norm > 35 && norm < 145) return 'Góc phải';
  return 'Góc trái';
};

export const WardrobeView: React.FC = () => {
  const { profile, updateUserProfile, navigateTo } = useGame();
  const [activeCategory, setActiveCategory] = useState<WardrobeCategory>('outfit');
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStateRef = useRef<{ startX: number; startAngle: number } | null>(null);

  useEffect(() => {
    if (!isAutoSpinning) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      setRotationDeg((prev) => (prev + dt * 78) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoSpinning]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsAutoSpinning(false);
    setIsDragging(true);
    dragStateRef.current = { startX: e.clientX, startAngle: rotationDeg };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const nextAngle = (((dragStateRef.current.startAngle + dx * 1.25) % 360) + 360) % 360;
    setRotationDeg(nextAngle);
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStateRef.current = null;
    setIsDragging(false);
  };

  const currentBg =
    SERVER_BACKGROUNDS.find((b) => b.id === profile.activeBackground) || SERVER_BACKGROUNDS[0];
  const palette = getBackgroundPalette(profile.activeBackground);

  const categories: { id: WardrobeCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'outfit', label: 'Trang phục', icon: <Shirt className="w-4 h-4" /> },
    { id: 'hat', label: 'Mũ & Nón', icon: <Crown className="w-4 h-4" /> },
    { id: 'accessory', label: 'Phụ kiện', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'hair', label: 'Màu tóc', icon: <Palette className="w-4 h-4" /> }
  ];

  const items = WARDROBE_OPTIONS.filter((item) => item.category === activeCategory);

  const isEquipped = (itemId: string) => {
    switch (activeCategory) {
      case 'hat':
        return profile.wardrobeHat === itemId;
      case 'outfit':
        return profile.wardrobeOutfit === itemId;
      case 'accessory':
        return profile.wardrobeAccessory === itemId;
      case 'hair':
        return profile.wardrobeHairColor === itemId;
    }
  };

  const handleEquip = async (itemId: string) => {
    soundManager.playCorrect();
    switch (activeCategory) {
      case 'hat':
        await updateUserProfile({ wardrobeHat: itemId });
        break;
      case 'outfit':
        await updateUserProfile({ wardrobeOutfit: itemId });
        break;
      case 'accessory':
        await updateUserProfile({ wardrobeAccessory: itemId });
        break;
      case 'hair':
        await updateUserProfile({ wardrobeHairColor: itemId });
        break;
    }
  };

  const roundedDeg = Math.round(rotationDeg) % 360;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-6">
      <div className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 ${palette.card}`}>
        <div>
          <button
            onClick={() => navigateTo('home')}
            className={`inline-flex items-center gap-1.5 text-xs font-bold ${palette.linkText} mb-2 cursor-pointer`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại Trang chủ</span>
          </button>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 text-slate-900">
            <Shirt className={`w-7 h-7 ${palette.accentText}`} />
            <span>Tủ Quần Áo Thám Hiểm</span>
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1`}>
            Thỏa sức phối đồ, đội mũ và xoay 360° ngắm nhân vật từ mọi góc độ!
          </p>
        </div>

        {/* Quick Gender Switch */}
        <div className={`flex items-center gap-1.5 p-1.5 rounded-xl ${palette.subCard}`}>
          <button
            onClick={() => {
              soundManager.playClick();
              updateUserProfile({ characterGender: 'boy' });
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              profile.characterGender !== 'girl'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-sm'
                : 'text-slate-700 hover:bg-white/80'
            }`}
          >
            Thám hiểm nhí Nam
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              updateUserProfile({ characterGender: 'girl' });
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              profile.characterGender === 'girl'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
                : 'text-slate-700 hover:bg-white/80'
            }`}
          >
            Thám hiểm nhí Nữ
          </button>
        </div>
      </div>

      {/* Two-Zone Dress-up Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Stage: Interactive 360° Character Turntable */}
        <div className={`lg:col-span-5 relative overflow-hidden rounded-2xl border-2 ${palette.heroBorder} bg-gradient-to-br ${palette.heroBg} min-h-[420px] flex flex-col items-center justify-between p-5 text-white shadow-xl`}>
          {currentBg.imageUrl ? (
            <img
              src={currentBg.imageUrl}
              alt={currentBg.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${currentBg.gradientClass} pointer-events-none`} />
          )}
          <div className={`absolute inset-0 bg-gradient-to-t ${palette.heroOverlay} opacity-45 pointer-events-none`} />

          <div className="relative z-10 w-full flex items-center justify-between text-xs">
            <span className="font-bold px-3 py-1 rounded-lg bg-white/90 text-slate-900 shadow-xs">
              {profile.displayName}
            </span>
            <span className={`font-bold px-3 py-1 rounded-lg border ${palette.badgeBg} shadow-xs`}>
              {currentBg.name}
            </span>
          </div>

          {/* Drag-to-Rotate 360° Character Stage */}
          <div
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            title="Kéo ngang để xoay tròn nhân vật 360°"
            className={`relative z-10 my-2 w-full flex-1 flex flex-col items-center justify-center touch-none select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <div className="relative flex flex-col items-center">
              <ExplorerAvatar
                gender={profile.characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                rotationDeg={rotationDeg}
                size="xl"
                className="drop-shadow-xl"
              />
              {/* 360° Turntable Floor Pedestal */}
              <div className="relative -mt-3 w-44 h-6 rounded-[100%] bg-white/35 border border-white/60 shadow-inner flex items-center justify-center pointer-events-none">
                <span className="text-[11px] font-mono font-bold text-slate-900 bg-white/90 px-2.5 py-0.5 rounded-md shadow-xs tabular-nums">
                  {roundedDeg}° · {getAngleLabel(roundedDeg)}
                </span>
              </div>
            </div>
          </div>

          {/* 360° Turntable Control Bar */}
          <div className="relative z-10 w-full bg-white/90 border border-white rounded-xl p-3 backdrop-blur-sm shadow-sm space-y-2.5 text-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsAutoSpinning(false);
                  setRotationDeg((prev) => (((prev - 45) % 360) + 360) % 360);
                }}
                aria-label="Xoay trái 45 độ"
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <input
                type="range"
                min={0}
                max={360}
                step={1}
                value={Math.round(rotationDeg)}
                aria-label="Góc xoay nhân vật 360 độ"
                onChange={(e) => {
                  setIsAutoSpinning(false);
                  setRotationDeg(Number(e.target.value));
                }}
                className="flex-1 accent-rose-500 cursor-pointer h-2"
              />

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsAutoSpinning(false);
                  setRotationDeg((prev) => (prev + 45) % 360);
                }}
                aria-label="Xoay phải 45 độ"
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsAutoSpinning((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isAutoSpinning
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isAutoSpinning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Dừng xoay</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Xoay 360°</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setIsAutoSpinning(false);
                    setRotationDeg(0);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Trước
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setIsAutoSpinning(false);
                    setRotationDeg(180);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sau
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Deck: Wardrobe Categories & Items */}
        <div className={`lg:col-span-7 rounded-2xl p-6 flex flex-col ${palette.card}`}>
          {/* Category Tabs */}
          <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 p-1.5 rounded-xl ${palette.subCard}`}>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveCategory(cat.id);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? palette.navActive
                      : 'text-slate-700 hover:bg-white/80'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Visual Item Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 flex-1 content-start">
            {items.map((item) => {
              const selected = isEquipped(item.id);
              const previewHat =
                activeCategory === 'hat'
                  ? item.id
                  : activeCategory === 'hair' || activeCategory === 'outfit' || activeCategory === 'accessory'
                  ? 'none'
                  : profile.wardrobeHat;
              const previewOutfit = activeCategory === 'outfit' ? item.id : profile.wardrobeOutfit;
              const previewAccessory =
                activeCategory === 'accessory'
                  ? item.id
                  : activeCategory === 'outfit' || activeCategory === 'hat'
                  ? 'none'
                  : profile.wardrobeAccessory;
              const previewHairColor = activeCategory === 'hair' ? item.id : profile.wardrobeHairColor;

              const previewViewBox =
                activeCategory === 'outfit'
                  ? '32 112 136 96'
                  : activeCategory === 'hat'
                  ? '30 2 140 138'
                  : activeCategory === 'hair'
                  ? '22 22 156 150'
                  : '24 44 166 154';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleEquip(item.id)}
                  aria-label={item.name}
                  title={item.name}
                  className={`group relative rounded-2xl p-2.5 transition-all flex flex-col items-center cursor-pointer overflow-hidden ${
                    selected
                      ? `${palette.doneSubCard} ring-2 ring-amber-400 shadow-md`
                      : `${palette.subCard} hover:-translate-y-0.5 hover:shadow-md`
                  }`}
                >
                  {selected && (
                    <span
                      className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-sm"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}

                  <div
                    className="w-full h-28 sm:h-32 rounded-xl flex items-center justify-center overflow-hidden border border-black/5"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${item.previewColor}28, ${item.previewColor}0D 72%)`
                    }}
                  >
                    <ExplorerAvatar
                      gender={profile.characterGender}
                      hat={previewHat}
                      outfit={previewOutfit}
                      accessory={previewAccessory}
                      hairColor={previewHairColor}
                      size="full"
                      viewBox={previewViewBox}
                      className="p-1.5 transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>

                  <span className="mt-2 w-full text-center font-display font-bold text-xs text-slate-900 truncate px-1">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
