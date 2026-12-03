import React, { useState } from 'react';
import {
  Home,
  Map,
  Shirt,
  Server,
  BookOpen,
  BarChart3,
  Award,
  Settings,
  Volume2,
  VolumeX,
  LogIn,
  UserPlus,
  Pencil,
  Gamepad2,
  Lock
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { AppPage } from '../types/game';
import { ExplorerAvatar } from './ExplorerAvatar';
import { BrandLogoBadge } from './BrandLogo';
import { BrandEditorModal } from './BrandEditorModal';
import { getBackgroundPalette } from '../utils/themePalettes';

export const Navbar: React.FC = () => {
  const {
    profile,
    mistakes,
    currentPage,
    isGuest,
    customBrandAvatar,
    navigateTo,
    openAuthPage,
    updateUserProfile,
    updateGameBranding
  } = useGame();
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const brandName = profile.gameName?.trim() || 'EduQuest';
  const palette = getBackgroundPalette(profile.activeBackground);

  const unmasteredCount = Object.values(mistakes).filter((m) => !m.mastered).length;

  const navItems: {
    id: AppPage;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    guestLocked?: boolean;
  }[] = [
    { id: 'home', label: 'Trang chủ', icon: <Home className="w-4 h-4" /> },
    { id: 'games', label: 'Trò chơi', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'map', label: 'Bản đồ', icon: <Map className="w-4 h-4" /> },
    { id: 'servers', label: 'Server', icon: <Server className="w-4 h-4" />, guestLocked: true },
    { id: 'wardrobe', label: 'Tủ đồ', icon: <Shirt className="w-4 h-4" /> },
    {
      id: 'mistakes',
      label: 'Sổ tay',
      icon: <BookOpen className="w-4 h-4" />,
      badge: unmasteredCount > 0 ? unmasteredCount : undefined
    },
    { id: 'analytics', label: 'Thống kê', icon: <BarChart3 className="w-4 h-4" />, guestLocked: true }
  ];

  const toggleSound = () => {
    updateUserProfile({ soundEnabled: !profile.soundEnabled });
  };

  return (
    <>
      <header className={`sticky top-0 z-40 ${palette.navbar} backdrop-blur-md transition-colors text-slate-900`}>
        <div className={`h-1.5 w-full bg-gradient-to-r ${palette.topStripe}`} />
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Zone 1: Brand + Hover Pencil Inside Avatar */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsBrandModalOpen(true)}
              title="Bấm để sửa ảnh avatar & đổi tên trò chơi"
              aria-label="Sửa ảnh avatar & đổi tên trò chơi"
              className="group relative w-9 h-9 rounded-xl overflow-hidden shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <BrandLogoBadge
                logoId={profile.gameLogoId || 'compass'}
                customImage={customBrandAvatar}
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-slate-950/55 backdrop-blur-[1px] flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                <Pencil className="w-4 h-4" strokeWidth={2.3} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo(currentPage === 'welcome' ? 'welcome' : 'home')}
              title="Về trang chủ"
              className="text-left cursor-pointer focus:outline-none whitespace-nowrap"
            >
              <span className="font-display font-extrabold text-lg tracking-tight text-slate-900 max-w-[155px] sm:max-w-[205px] truncate leading-none block hover:text-rose-500 transition-colors">
                {brandName}
              </span>
            </button>
          </div>

          {/* Zone 2: Center Navigation (Desktop) */}
          {currentPage !== 'welcome' && currentPage !== 'auth' && (
            <nav className="hidden lg:flex items-center gap-1 bg-white/80 p-1 rounded-xl border border-amber-200/80 shadow-xs">
              {navItems.map((item) => {
                const lockedForGuest = isGuest && Boolean(item.guestLocked);
                const isActive =
                  !lockedForGuest &&
                  (currentPage === item.id ||
                    (item.id === 'map' && currentPage === 'world_levels'));
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    title={lockedForGuest ? `${item.label} (Cần đăng nhập để mở khóa)` : item.label}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? palette.navActive
                        : lockedForGuest
                        ? 'text-slate-400 hover:text-rose-600 hover:bg-rose-50/70'
                        : 'text-slate-700 hover:text-rose-600 hover:bg-amber-50'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {lockedForGuest && (
                      <Lock className="w-3 h-3 text-rose-500 shrink-0" aria-label="Khóa ở chế độ khách" />
                    )}
                    {item.badge !== undefined && (
                      <span
                        className={`ml-0.5 px-1.5 py-0.2 text-[10px] font-mono-num font-bold rounded-md ${
                          isActive ? 'bg-white/25 text-white' : 'bg-rose-500/15 text-rose-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Zone 3: Player Actions & Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {currentPage !== 'welcome' && currentPage !== 'auth' && (
              <button
                onClick={() => navigateTo('badges')}
                title={isGuest ? 'Huy hiệu & Danh hiệu (Đăng nhập để mở khóa)' : 'Huy hiệu & Danh hiệu'}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                  isGuest ? 'border-slate-200 bg-slate-100/80 text-slate-500 hover:border-rose-300 hover:text-rose-600' : palette.badgeBg
                }`}
              >
                {isGuest ? <Lock className="w-3.5 h-3.5 text-rose-500" /> : <Award className="w-3.5 h-3.5" />}
                <span className="text-xs font-bold font-mono-num">
                  {profile.xp.toLocaleString('vi-VN')} XP
                </span>
              </button>
            )}

            <button
              onClick={toggleSound}
              title={profile.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="p-2 rounded-xl text-slate-600 hover:bg-amber-100/80 transition-colors cursor-pointer"
            >
              {profile.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-teal-600" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {currentPage !== 'welcome' && currentPage !== 'auth' ? (
              <div className="flex items-center gap-1.5">
                {isGuest && (
                  <>
                    <button
                      type="button"
                      onClick={() => openAuthPage('login')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:brightness-105 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Đăng nhập</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuthPage('register')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Đăng ký</span>
                    </button>
                  </>
                )}
                <button
                  onClick={() => navigateTo('profile')}
                  title="Hồ sơ cá nhân"
                  className={`flex items-center gap-2 px-2 py-1 rounded-xl border transition-colors cursor-pointer ${
                    currentPage === 'profile'
                      ? 'border-rose-400 bg-rose-50 text-rose-600'
                      : 'border-amber-200 bg-white/80 hover:bg-amber-50'
                  }`}
                >
                  <ExplorerAvatar
                    gender={profile.characterGender}
                    hat={profile.wardrobeHat}
                    outfit={profile.wardrobeOutfit}
                    accessory={profile.wardrobeAccessory}
                    hairColor={profile.wardrobeHairColor}
                    size="sm"
                    className="!w-7 !h-7"
                  />
                  <span className="text-xs font-bold hidden sm:inline max-w-[90px] truncate text-slate-800">
                    {profile.displayName}
                  </span>
                </button>

                <button
                  onClick={() => navigateTo('settings')}
                  title="Cài đặt"
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    currentPage === 'settings'
                      ? 'border-rose-400 bg-rose-50 text-rose-600'
                      : 'border-amber-200 bg-white/80 text-slate-600 hover:bg-amber-50'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            ) : isGuest ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => openAuthPage('login')}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm shadow-sm shadow-teal-500/25 transition-all cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </button>
                <button
                  type="button"
                  onClick={() => openAuthPage('register')}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-bold text-xs sm:text-sm shadow-sm shadow-rose-500/25 transition-all cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Đăng ký</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => navigateTo('profile')}
                  title="Hồ sơ cá nhân"
                  className="flex items-center gap-2 px-2 py-1 rounded-xl border border-amber-200 bg-white/80 hover:bg-amber-50 transition-colors cursor-pointer"
                >
                  <ExplorerAvatar
                    gender={profile.characterGender}
                    hat={profile.wardrobeHat}
                    outfit={profile.wardrobeOutfit}
                    accessory={profile.wardrobeAccessory}
                    hairColor={profile.wardrobeHairColor}
                    size="sm"
                    className="!w-7 !h-7"
                  />
                  <span className="text-xs font-bold hidden sm:inline max-w-[90px] truncate text-slate-800">
                    {profile.displayName}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Vào game</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      {currentPage !== 'welcome' && currentPage !== 'auth' && currentPage !== 'quiz' && (
        <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 ${palette.bottomNav} backdrop-blur-md px-1 py-1.5 flex items-center justify-around`}>
          {navItems.map((item) => {
            const lockedForGuest = isGuest && Boolean(item.guestLocked);
            const isActive =
              !lockedForGuest &&
              (currentPage === item.id ||
                (item.id === 'map' && currentPage === 'world_levels'));
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  isActive
                    ? palette.navActive
                    : lockedForGuest
                    ? 'text-slate-400 hover:text-rose-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {lockedForGuest && (
                  <span className="absolute top-0 right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white flex items-center justify-center">
                    <Lock className="w-2.5 h-2.5" />
                  </span>
                )}
                {!lockedForGuest && item.badge !== undefined && (
                  <span className="absolute top-0 right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[9px] font-mono-num font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
      {isBrandModalOpen && (
        <BrandEditorModal
          isOpen={isBrandModalOpen}
          initialGameName={brandName}
          initialLogoId={profile.gameLogoId || 'compass'}
          initialCustomAvatar={customBrandAvatar}
          onClose={() => setIsBrandModalOpen(false)}
          onSave={updateGameBranding}
        />
      )}
    </>
  );
};
