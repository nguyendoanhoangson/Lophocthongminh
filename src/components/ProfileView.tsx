import React, { useState } from 'react';
import {
  User,
  Save,
  CheckCircle2,
  LogOut,
  LogIn,
  UserPlus,
  Cloud,
  HardDrive,
  Shirt,
  Sparkles
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { getPlayerRank } from '../data/worlds';
import { SUBJECTS, SERVER_BACKGROUNDS } from '../data/subjectsAndServers';
import { ExplorerAvatar } from './ExplorerAvatar';
import { CharacterGender } from '../types/game';
import { getBackgroundPalette } from '../utils/themePalettes';

export const ProfileView: React.FC = () => {
  const {
    profile,
    levels,
    arcadeRuns,
    firebaseUser,
    isGuest,
    updateUserProfile,
    logoutUser,
    navigateTo,
    openAuthPage
  } = useGame();
  const palette = getBackgroundPalette(profile.activeBackground);

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [characterGender, setCharacterGender] = useState<CharacterGender>(
    profile.characterGender === 'girl' ? 'girl' : 'boy'
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const rank = getPlayerRank(profile.xp);
  const completedCount = Object.values(levels).filter((l) => l.completed).length;
  const levelStars = Object.values(levels).reduce((acc, l) => acc + l.stars, 0);
  const arcadeStars = arcadeRuns.reduce(
    (acc, r) => acc + (r.starsEarned ?? (r.won ? Math.max(1, Math.min(3, r.livesLeft)) : 0)),
    0
  );
  const totalStars = levelStars + arcadeStars;
  const activeSubject = SUBJECTS.find((s) => s.id === profile.activeSubject) || SUBJECTS[0];
  const activeBg =
    SERVER_BACKGROUNDS.find((b) => b.id === profile.activeBackground) || SERVER_BACKGROUNDS[0];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);
    await updateUserProfile({
      displayName: displayName.trim() || 'Nhà Thám Hiểm Nhí',
      characterGender
    });
    setSaving(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-6">
      <div className={`rounded-2xl p-5 ${palette.card}`}>
        <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
          Thông tin nhà thám hiểm
        </p>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 text-slate-900">
          <User className={`w-7 h-7 ${palette.accentText}`} />
          <span>Hồ sơ cá nhân</span>
        </h1>
      </div>

      {/* Sync Mode Banner */}
      <div className={`p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${palette.card}`}>
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isGuest ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
            }`}
          >
            {isGuest ? <HardDrive className="w-5 h-5" /> : <Cloud className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">
              {isGuest ? 'Đang chơi ở Chế độ Khách (LocalStorage)' : 'Đã kết nối tài khoản Cloud Firestore'}
            </div>
            <div className={`text-xs ${palette.mutedText}`}>
              {isGuest
                ? 'Tiến trình được lưu trên trình duyệt này. Đăng nhập để đồng bộ giữa nhiều thiết bị.'
                : `Tài khoản: ${firebaseUser?.email || firebaseUser?.uid}`}
            </div>
          </div>
        </div>

        {isGuest ? (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => openAuthPage('login')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ${palette.primaryBtn} hover:brightness-105 font-bold text-xs cursor-pointer shrink-0 whitespace-nowrap`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Đăng nhập</span>
            </button>
            <button
              onClick={() => openAuthPage('register')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs cursor-pointer shrink-0 whitespace-nowrap"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Đăng ký</span>
            </button>
          </div>
        ) : (
          <button
            onClick={logoutUser}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-600 font-bold text-xs cursor-pointer shrink-0 whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Đăng xuất</span>
          </button>
        )}
      </div>

      {/* Profile Editor Form */}
      <form
        onSubmit={handleSave}
        className={`rounded-2xl p-6 space-y-6 ${palette.card}`}
      >
        {/* Top Character & Stats Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-black/10">
          <div className="flex items-center gap-4">
            <div className={`w-24 h-24 rounded-2xl ${palette.subCard} flex items-center justify-center shrink-0`}>
              <ExplorerAvatar
                gender={characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                size="lg"
              />
            </div>
            <div>
              <div className="text-base font-bold" style={{ color: rank.badgeColor }}>
                {rank.title}
              </div>
              <div className={`text-xs ${palette.mutedText} mt-0.5`}>
                {activeSubject.name} · {activeBg.name}
              </div>
              <div className="text-xs font-mono-num text-amber-600 font-bold mt-1">
                {profile.xp.toLocaleString('vi-VN')} XP · {completedCount} màn · {totalStars} ★
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('wardrobe')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ${palette.ctaBtn} font-bold text-xs transition-all cursor-pointer shrink-0 whitespace-nowrap`}
          >
            <Shirt className="w-4 h-4" />
            <span>Mở Tủ Quần Áo</span>
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-2">
            Tên hiển thị của bạn
          </label>
          <input
            type="text"
            required
            maxLength={64}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full max-w-md px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-400"
          />
          {isGuest && (
            <p className="text-xs font-semibold text-red-600 mt-1.5">
              (Hãy đăng nhập để có trải nghiệm tốt hơn!)
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-3">
            Nhân vật thám hiểm nhí
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
            {[
              { id: 'boy' as CharacterGender, title: 'Bé Minh (Nam)', desc: 'Năng động & dũng cảm' },
              { id: 'girl' as CharacterGender, title: 'Bé Vy (Nữ)', desc: 'Thông minh & sáng tạo' }
            ].map((item) => {
              const active = characterGender === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCharacterGender(item.id)}
                  className={`p-3.5 rounded-xl text-left flex items-center gap-3 transition-all cursor-pointer ${
                    active
                      ? `${palette.doneSubCard} ring-2 ring-amber-400/50`
                      : palette.subCard
                  }`}
                >
                  <ExplorerAvatar
                    gender={item.id}
                    hat={profile.wardrobeHat}
                    outfit={profile.wardrobeOutfit}
                    accessory={profile.wardrobeAccessory}
                    hairColor={profile.wardrobeHairColor}
                    size="sm"
                  />
                  <div>
                    <div className="text-xs font-bold flex items-center gap-1.5 text-slate-900">
                      <span>{item.title}</span>
                      {active && <Sparkles className={`w-3.5 h-3.5 ${palette.accentText}`} />}
                    </div>
                    <div className={`text-[11px] ${palette.mutedText}`}>
                      {item.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl ${palette.primaryBtn} hover:brightness-105 font-bold text-sm transition-all cursor-pointer`}
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
          </button>

          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
              <span>Đã cập nhật hồ sơ!</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
