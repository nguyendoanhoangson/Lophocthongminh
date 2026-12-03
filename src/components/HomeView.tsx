import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Map,
  BookOpen,
  Star,
  Flame,
  CheckCircle2,
  Circle,
  ArrowRight,
  Sparkles,
  History,
  Shirt,
  Globe2,
  ChevronDown,
  ChevronUp,
  Server,
  Gamepad2,
  X,
  Award,
  Lock
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import {
  WORLDS,
  QUESTS,
  getPlayerRank,
  getNextPlayerRank
} from '../data/worlds';
import {
  SUBJECTS,
  SERVER_BACKGROUNDS,
  EXTRA_SUBJECT_WORLDS,
  getWorldById
} from '../data/subjectsAndServers';
import { ExplorerAvatar } from './ExplorerAvatar';
import { getBackgroundPalette } from '../utils/themePalettes';
import { soundManager } from '../utils/sound';

export const HomeView: React.FC = () => {
  const {
    profile,
    levels,
    mistakes,
    history,
    arcadeRuns,
    isGuest,
    navigateTo,
    selectWorld,
    startLevelQuiz,
    startMistakeReviewQuiz,
    updateUserProfile
  } = useGame();
  const [isSubjectSliderOpen, setIsSubjectSliderOpen] = useState(false);
  const [isStarsModalOpen, setIsStarsModalOpen] = useState(false);

  const currentRank = getPlayerRank(profile.xp);
  const nextRank = getNextPlayerRank(profile.xp);
  const activeSubject =
    SUBJECTS.find((s) => s.id === profile.activeSubject) || SUBJECTS[0];
  const activeBg =
    SERVER_BACKGROUNDS.find((b) => b.id === profile.activeBackground) ||
    SERVER_BACKGROUNDS[0];
  const palette = getBackgroundPalette(profile.activeBackground);

  const levelStars = Object.values(levels).reduce((acc, l) => acc + l.stars, 0);
  const arcadeStars = arcadeRuns.reduce(
    (acc, r) => acc + (r.starsEarned ?? (r.won ? Math.max(1, Math.min(3, r.livesLeft)) : 0)),
    0
  );
  const totalStars = levelStars + arcadeStars;
  const unmasteredMistakes = Object.values(mistakes).filter((m) => !m.mastered);

  const isScience = profile.activeSubject === 'science';
  const nextLevelId = Math.min(100, profile.unlockedLevels);
  const nextWorldId = Math.floor((nextLevelId - 1) / 10) + 1;
  const currentScienceWorld = WORLDS.find((w) => w.id === nextWorldId) || WORLDS[0];

  const extraSubjectWorlds =
    profile.activeSubject !== 'science'
      ? EXTRA_SUBJECT_WORLDS[profile.activeSubject]
      : [];
  const nextExtraWorld =
    extraSubjectWorlds.find((w) => !levels[w.startLevelId]?.completed) ||
    extraSubjectWorlds[0];

  const heroBgImage = activeBg.imageUrl || currentScienceWorld.imageUrl;

  const xpProgressPercent = nextRank
    ? Math.min(
        100,
        Math.round(((profile.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100)
      )
    : 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-8">
      {/* Top Hero Expedition Banner (Compact & Centered) */}
      <div className={`w-full max-w-3xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r ${palette.heroBg} border-2 ${palette.heroBorder} p-6 sm:p-7 text-white shadow-2xl`}>
        <div className="absolute inset-0">
          <img
            src={heroBgImage}
            alt={activeBg.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 saturate-150"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${palette.heroOverlay}`} />
        </div>

        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
            {/* Live Customizable Kid Explorer Stage */}
            <button
              type="button"
              onClick={() => navigateTo('wardrobe')}
              title="Mở tủ quần áo để thay đồ cho nhân vật"
              className="group relative w-32 h-32 sm:w-36 sm:h-36 pb-5 rounded-3xl bg-gradient-to-b from-sky-200/35 via-rose-200/25 to-amber-200/30 border-2 border-amber-300/60 hover:border-amber-300 flex items-center justify-center shrink-0 overflow-hidden shadow-lg transition-all cursor-pointer"
            >
              <ExplorerAvatar
                gender={profile.characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                size="lg"
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute bottom-1.5 inset-x-3 py-0.5 rounded-lg bg-slate-950/75 backdrop-blur-sm text-[10px] font-bold text-amber-300 text-center opacity-95 group-hover:opacity-100">
                Đổi đồ
              </span>
            </button>

            <div className="space-y-2.5 flex-1 min-w-0">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl drop-shadow-xs whitespace-nowrap truncate">
                Xin chào, {profile.displayName}!
              </h1>

              <p className="text-sm text-white/95 leading-snug whitespace-nowrap truncate">
                {isScience ? (
                  <>
                    Chặng kế tiếp:{' '}
                    <span className="font-bold text-yellow-200">
                      Màn {nextLevelId} ({currentScienceWorld.name})
                    </span>
                  </>
                ) : (
                  <>
                    Thử thách môn {activeSubject.shortName}:{' '}
                    <span className="font-bold text-yellow-200">
                      {nextExtraWorld?.name}
                    </span>
                  </>
                )}
              </p>

              {/* XP Bar to Next Rank */}
              <div className="pt-1 w-full">
                <div className="flex items-center justify-between gap-3 text-xs font-mono-num mb-1.5 whitespace-nowrap">
                  <span className="text-yellow-200 font-bold shrink-0">
                    {profile.xp.toLocaleString('vi-VN')} XP
                  </span>
                  <span className="text-white/90 truncate">
                    {nextRank
                      ? `Còn ${(nextRank.minXp - profile.xp).toLocaleString('vi-VN')} XP lên ${nextRank.title}`
                      : 'Đã đạt cấp bậc tối đa!'}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-amber-300 to-cyan-300 transition-all duration-500"
                    style={{ width: `${xpProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => navigateTo('games')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/25 hover:bg-white/35 text-white font-bold text-sm border border-white/45 backdrop-blur-sm transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Trò chơi</span>
              </button>

              <button
                onClick={() => navigateTo('wardrobe')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/25 hover:bg-white/35 text-white font-bold text-sm border border-white/45 backdrop-blur-sm transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Shirt className="w-4 h-4" />
                <span>Tủ quần áo</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsSubjectSliderOpen((prev) => !prev);
                }}
                aria-expanded={isSubjectSliderOpen}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/25 hover:bg-white/35 text-white font-bold text-sm border border-white/45 backdrop-blur-sm transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Globe2 className="w-4 h-4" />
                <span>Đổi môn: {activeSubject.shortName}</span>
                {isSubjectSliderOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => navigateTo('map')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/25 hover:bg-white/35 text-white font-bold text-sm border border-white/45 backdrop-blur-sm transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Map className="w-4 h-4" />
                <span>Bản đồ</span>
              </button>
            </div>

            {/* Compact Up/Down Slide-Toggle Subject Drawer */}
            <AnimatePresence initial={false}>
              {isSubjectSliderOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden w-full sm:w-[440px]"
                >
                  <div className="mt-1 rounded-2xl bg-white/95 backdrop-blur-md border-2 border-white/80 p-3 shadow-xl text-slate-900 space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${palette.accentText}`}>
                        Chọn nhanh môn học
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsSubjectSliderOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        <span>Thu gọn</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="max-h-48 overflow-y-auto pr-1 space-y-1.5">
                      {SUBJECTS.map((sub) => {
                        const selected = profile.activeSubject === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              soundManager.playClick();
                              updateUserProfile({ activeSubject: sub.id });
                              setIsSubjectSliderOpen(false);
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-bold transition-all cursor-pointer ${
                              selected ? palette.navActive : `${palette.subCard} hover:brightness-98`
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: selected ? '#FFFFFF' : sub.accentColor }}
                              />
                              <span className="truncate">{sub.name}</span>
                            </span>
                            <span className={`text-[11px] font-mono-num shrink-0 ${selected ? 'opacity-90' : palette.mutedText}`}>
                              {sub.shortName}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-1 border-t border-black/10 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubjectSliderOpen(false);
                          navigateTo('servers');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                          isGuest ? 'text-rose-600' : palette.linkText
                        } hover:underline cursor-pointer`}
                      >
                        {isGuest ? <Lock className="w-3.5 h-3.5" /> : <Server className="w-3.5 h-3.5" />}
                        <span>{isGuest ? 'Đổi Server & Phông nền (Đăng nhập)' : 'Đổi Server & Phông nền →'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Quick Interactive Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            setIsStarsModalOpen(true);
          }}
          className={`p-5 rounded-2xl text-left transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer ${palette.card}`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold ${palette.mutedText} mb-2`}>
            <span>Tổng số sao</span>
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-mono-num font-extrabold text-2xl text-slate-900">
              {totalStars} <span className="text-sm font-bold text-amber-500">★</span>
            </div>
            <span className={`text-xs font-bold ${palette.linkText} whitespace-nowrap`}>
              Xem chi tiết →
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('analytics')}
          className={`p-5 rounded-2xl text-left transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer ${palette.card} ${
            isGuest ? 'opacity-85' : ''
          }`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold ${palette.mutedText} mb-2`}>
            <span>Chuỗi đúng kỷ lục</span>
            {isGuest ? (
              <Lock className="w-4 h-4 text-rose-500" />
            ) : (
              <Flame className="w-4 h-4 text-orange-500" />
            )}
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-mono-num font-extrabold text-2xl text-slate-900">
              {profile.bestStreak} <span className="text-sm font-normal text-slate-500">câu</span>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold ${
                isGuest ? 'text-rose-600' : palette.linkText
              } whitespace-nowrap`}
            >
              {isGuest ? (
                <>
                  <Lock className="w-3 h-3" />
                  <span>Đăng nhập →</span>
                </>
              ) : (
                <span>Thống kê →</span>
              )}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            unmasteredMistakes.length > 0 ? startMistakeReviewQuiz() : navigateTo('mistakes')
          }
          className={`p-5 rounded-2xl text-left transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer ${palette.card}`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold ${palette.mutedText} mb-2`}>
            <span>Câu cần ôn tập</span>
            <BookOpen className="w-4 h-4 text-rose-500" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-mono-num font-extrabold text-2xl text-slate-900">
              {unmasteredMistakes.length}
            </div>
            <span className={`text-xs font-bold ${palette.linkText} whitespace-nowrap`}>
              {unmasteredMistakes.length > 0 ? 'Ôn ngay →' : 'Mở sổ tay →'}
            </span>
          </div>
        </button>
      </div>

      {/* Main 2-Column Content: Quests & Current World + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Expedition Quests */}
        <div className="lg:col-span-2 space-y-6">
          <div className={`${palette.card} rounded-2xl p-6`}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display font-extrabold text-lg flex items-center gap-2">
                  <Sparkles className={`w-5 h-5 ${palette.accentText}`} />
                  <span>Nhiệm vụ thám hiểm</span>
                </h2>
                <p className={`text-xs ${palette.mutedText}`}>
                  Hoàn thành theo tốc độ của riêng bạn, không giới hạn thời gian hay ép đăng nhập hằng ngày.
                </p>
              </div>
              <button
                onClick={() => navigateTo('badges')}
                className={`inline-flex items-center gap-1 text-xs font-bold ${
                  isGuest ? 'text-rose-600' : palette.linkText
                } hover:underline cursor-pointer shrink-0`}
              >
                {isGuest && <Lock className="w-3.5 h-3.5" />}
                <span>Xem huy hiệu</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUESTS.map((q) => {
                const progress = q.getCurrentProgress(profile, levels, mistakes);
                const done = progress >= q.target;
                const pct = Math.min(100, Math.round((progress / q.target) * 100));
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl transition-all ${
                      done ? palette.doneSubCard : palette.subCard
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className={`w-4 h-4 ${palette.accentText} opacity-70 shrink-0`} />
                        )}
                        <span>{q.title}</span>
                      </h3>
                      <span className={`font-mono-num text-xs font-extrabold ${palette.accentText}`}>
                        {progress}/{q.target}
                      </span>
                    </div>
                    <p className={`text-xs ${palette.mutedText} mb-3 leading-relaxed`}>
                      {q.description}
                    </p>
                    <div className={`h-2 w-full rounded-full ${palette.progressTrack} overflow-hidden mb-2`}>
                      <div
                        className={`h-full rounded-full transition-all ${
                          done ? 'bg-emerald-500' : palette.progressFill
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className={`text-[11px] font-bold ${palette.accentText}`}>
                      {done ? 'Đã hoàn thành!' : q.rewardText}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Subject Worlds Quick Access */}
          <div className={`${palette.card} rounded-2xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-extrabold text-lg">
                {isScience ? 'Vùng đất KHTN 7 đang khám phá' : `Vùng đất ${activeSubject.name}`}
              </h2>
              <button
                onClick={() => navigateTo('map')}
                className={`inline-flex items-center gap-1 text-xs font-bold ${palette.linkText} hover:underline cursor-pointer`}
              >
                <span>{isScience ? 'Tất cả 10 vùng đất' : 'Xem bản đồ môn học'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-3">
              {isScience
                ? WORLDS.filter((w) => profile.unlockedLevels >= w.startLevelId)
                    .slice(-3)
                    .reverse()
                    .map((w) => {
                      let doneInWorld = 0;
                      let starsInWorld = 0;
                      for (let id = w.startLevelId; id <= w.endLevelId; id++) {
                        if (levels[id]?.completed) doneInWorld++;
                        starsInWorld += levels[id]?.stars ?? 0;
                      }
                      return (
                        <div
                          key={w.id}
                          onClick={() => selectWorld(w.id)}
                          className={`flex items-center justify-between gap-4 p-4 rounded-xl ${palette.subCard} transition-all cursor-pointer`}
                        >
                          <div className="min-w-0">
                            <div className={`text-xs font-mono-num ${palette.accentText} font-bold`}>
                              Vùng {w.id} · Màn {w.startLevelId}–{w.endLevelId}
                            </div>
                            <h3 className="font-display font-bold text-base truncate">{w.name}</h3>
                            <p className={`text-xs ${palette.mutedText} truncate`}>
                              {w.topic}
                            </p>
                          </div>
                          <div className="text-right shrink-0 font-mono-num">
                            <div className="text-xs font-bold text-amber-500 flex items-center justify-end gap-1">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>{starsInWorld}/30</span>
                            </div>
                            <div className={`text-[11px] ${palette.mutedText}`}>
                              {doneInWorld}/10 màn
                            </div>
                          </div>
                        </div>
                      );
                    })
                : extraSubjectWorlds.map((w) => {
                    const lvl = levels[w.startLevelId];
                    const starsInWorld = lvl?.stars ?? 0;
                    return (
                      <div
                        key={w.id}
                        onClick={() => startLevelQuiz(w.startLevelId)}
                        className={`flex items-center justify-between gap-4 p-4 rounded-xl ${palette.subCard} transition-all cursor-pointer`}
                      >
                        <div className="min-w-0">
                          <div className={`text-xs font-mono-num ${palette.accentText} font-bold`}>
                            {activeSubject.shortName} · Màn {w.startLevelId}
                          </div>
                          <h3 className="font-display font-bold text-base truncate">{w.name}</h3>
                          <p className={`text-xs ${palette.mutedText} truncate`}>
                            {w.subtitle}
                          </p>
                        </div>
                        <div className="text-right shrink-0 font-mono-num">
                          <div className="text-xs font-bold text-amber-500 flex items-center justify-end gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{starsInWorld}/3</span>
                          </div>
                          <div className={`text-[11px] ${palette.accentText} font-bold`}>
                            {lvl?.completed ? 'Đã vượt ải →' : 'Chơi ngay →'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>

        {/* Right Col: Recent Match History & Mistake Notebook CTA */}
        <div className="space-y-6">
          <div className={`${palette.card} rounded-2xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-extrabold text-base flex items-center gap-2">
                <History className={`w-4 h-4 ${palette.accentText}`} />
                <span>Lịch sử gần đây</span>
              </h2>
              <button
                onClick={() => navigateTo('analytics')}
                className={`inline-flex items-center gap-1 text-xs font-bold ${
                  isGuest ? 'text-rose-600' : palette.linkText
                } hover:underline cursor-pointer`}
              >
                {isGuest && <Lock className="w-3.5 h-3.5" />}
                <span>Chi tiết</span>
              </button>
            </div>

            {history.length === 0 ? (
              <div className={`py-8 text-center text-xs ${palette.mutedText}`}>
                Chưa có lượt chơi nào. Hãy chọn môn học và bắt đầu thử thách đầu tiên!
              </div>
            ) : (
              <div className="space-y-2.5">
                {history.slice(0, 5).map((h) => {
                  const w = getWorldById(h.worldId);
                  return (
                    <div
                      key={h.id}
                      onClick={() => startLevelQuiz(h.levelId)}
                      className={`p-3 rounded-xl ${palette.subCard} flex items-center justify-between gap-3 cursor-pointer transition-all`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          Màn {h.levelId} · {w.name}
                        </div>
                        <div className={`text-[11px] ${palette.mutedText} font-mono-num`}>
                          {h.score}/{h.totalQuestions} câu đúng · +{h.xpEarned} XP
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div
                          className={`text-xs font-bold ${
                            h.passed ? 'text-emerald-600' : 'text-rose-500'
                          }`}
                        >
                          {h.passed ? `${h.starsEarned} ★` : 'Chưa đạt'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className={`${palette.ctaCard} rounded-2xl p-6 shadow-md`}>
            <h3 className="font-display font-extrabold text-base mb-2 flex items-center gap-2">
              <BookOpen className={`w-4 h-4 ${palette.accentText}`} />
              <span>Sổ tay lỗi sai thông minh</span>
            </h3>
            <p className={`text-xs ${palette.mutedText} leading-relaxed mb-4`}>
              {unmasteredMistakes.length > 0
                ? `Bạn đang có ${unmasteredMistakes.length} câu hỏi chưa nắm vững. Ôn tập lại ngay để biến lỗi sai thành kiến thức chắc chắn!`
                : 'Tuyệt vời! Hiện bạn không còn câu hỏi lỗi sai nào chưa ôn tập.'}
            </p>
            <button
              onClick={() => navigateTo('mistakes')}
              className={`w-full py-2.5 px-4 rounded-xl ${palette.ctaBtn} font-bold text-xs shadow-sm transition-all cursor-pointer`}
            >
              Mở Sổ tay lỗi sai
            </button>
          </div>
        </div>
      </div>
      {/* Stars Detail Modal */}
      {isStarsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4"
          onClick={() => setIsStarsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl p-6 space-y-5 ${palette.card}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                  <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-lg text-slate-900">
                    Tổng Số Sao Thành Tích: {totalStars} ★
                  </h2>
                  <p className={`text-xs ${palette.mutedText}`}>
                    Tích lũy sao khi chiến thắng mini-game hoặc vượt ải trên bản đồ.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsStarsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`p-4 rounded-2xl ${palette.subCard}`}>
                <div className={`text-xs font-semibold ${palette.mutedText}`}>Từ Trò chơi</div>
                <div className="font-mono-num font-extrabold text-2xl text-amber-500 mt-1">
                  {arcadeStars} ★
                </div>
                <div className={`text-[11px] ${palette.mutedText} mt-0.5`}>
                  Tối đa 3★ mỗi lượt thắng
                </div>
              </div>
              <div className={`p-4 rounded-2xl ${palette.subCard}`}>
                <div className={`text-xs font-semibold ${palette.mutedText}`}>Từ Bản đồ</div>
                <div className="font-mono-num font-extrabold text-2xl text-amber-500 mt-1">
                  {levelStars} ★
                </div>
                <div className={`text-[11px] ${palette.mutedText} mt-0.5`}>
                  Đạt 7–10/10 câu mỗi ải
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsStarsModalOpen(false);
                  navigateTo('badges');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ${palette.subCard} text-xs font-bold cursor-pointer ${
                  isGuest ? 'text-rose-600' : ''
                }`}
              >
                {isGuest ? <Lock className="w-4 h-4 text-rose-500" /> : <Award className="w-4 h-4" />}
                <span>Xem Huy hiệu</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsStarsModalOpen(false);
                  navigateTo('map');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ${palette.ctaBtn} text-xs font-bold cursor-pointer`}
              >
                <Map className="w-4 h-4" />
                <span>Mở Bản đồ</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsStarsModalOpen(false);
                  navigateTo('games');
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl ${palette.primaryBtn} text-xs font-bold cursor-pointer`}
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Chơi Trò chơi kiếm sao</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
