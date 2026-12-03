import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Lock,
  CheckCircle2,
  Star,
  Play,
  Atom,
  Grid,
  Hexagon,
  Gauge,
  Volume2,
  Sun,
  Compass,
  Leaf,
  Sprout,
  Crown,
  Calculator,
  BookHeart,
  Globe2,
  Cpu,
  RotateCcw
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { WORLDS } from '../data/worlds';
import { SUBJECTS, EXTRA_SUBJECT_WORLDS } from '../data/subjectsAndServers';
import { SubjectId, WorldMetadata } from '../types/game';
import { getBackgroundPalette } from '../utils/themePalettes';

type DomainFilter = 'all' | 'chemistry' | 'physics' | 'biology' | 'synthesis';

export const WorldMapView: React.FC = () => {
  const { profile, levels, selectWorld, startLevelQuiz, updateUserProfile, navigateTo } = useGame();
  const [filter, setFilter] = useState<DomainFilter>('all');
  const palette = getBackgroundPalette(profile.activeBackground);

  const activeSubjectId = profile.activeSubject || 'science';
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0];
  const isScience = activeSubjectId === 'science';

  const getSubjectIcon = (iconName: string) => {
    const cls = 'w-4 h-4 shrink-0';
    switch (iconName) {
      case 'Calculator':
        return <Calculator className={cls} />;
      case 'BookHeart':
        return <BookHeart className={cls} />;
      case 'Globe2':
        return <Globe2 className={cls} />;
      case 'Cpu':
        return <Cpu className={cls} />;
      default:
        return <Atom className={cls} />;
    }
  };

  const getWorldIcon = (iconName: string) => {
    const cls = 'w-5 h-5';
    switch (iconName) {
      case 'Atom':
        return <Atom className={cls} />;
      case 'Grid':
        return <Grid className={cls} />;
      case 'Hexagon':
        return <Hexagon className={cls} />;
      case 'Gauge':
        return <Gauge className={cls} />;
      case 'Volume2':
        return <Volume2 className={cls} />;
      case 'Sun':
        return <Sun className={cls} />;
      case 'Compass':
        return <Compass className={cls} />;
      case 'Leaf':
        return <Leaf className={cls} />;
      case 'Sprout':
        return <Sprout className={cls} />;
      default:
        return <Crown className={cls} />;
    }
  };

  const getWorldStatus = (world: WorldMetadata) => {
    if (world.id > 10) {
      const progress = levels[world.startLevelId];
      const isCompleted = Boolean(progress?.completed);
      return {
        isUnlocked: true,
        isCompleted,
        completedLevels: isCompleted ? 1 : 0,
        totalLevels: 1,
        totalStars: progress?.stars ?? 0,
        maxStars: 3,
        nextPlayableLevel: world.startLevelId
      };
    }

    const isUnlocked = profile.unlockedLevels >= world.startLevelId;
    let completedLevels = 0;
    let totalStars = 0;
    let nextPlayableLevel = world.startLevelId;

    for (let id = world.startLevelId; id <= world.endLevelId; id++) {
      if (levels[id]?.completed) {
        completedLevels++;
      }
      totalStars += levels[id]?.stars ?? 0;
      if (id <= profile.unlockedLevels && !levels[id]?.completed) {
        nextPlayableLevel = id;
      }
    }
    if (completedLevels === 10) {
      nextPlayableLevel = world.endLevelId;
    }

    const isCompleted = completedLevels === 10;
    return {
      isUnlocked,
      isCompleted,
      completedLevels,
      totalLevels: 10,
      totalStars,
      maxStars: 30,
      nextPlayableLevel
    };
  };

  const scienceFilteredWorlds =
    filter === 'all' ? WORLDS : WORLDS.filter((w) => w.domain === filter);
  const displayedWorlds: WorldMetadata[] = isScience
    ? scienceFilteredWorlds
    : EXTRA_SUBJECT_WORLDS[activeSubjectId as Exclude<SubjectId, 'science'>] || [];

  const scienceCompleted = Object.entries(levels)
    .filter(([id, l]) => Number(id) <= 100 && l.completed)
    .length;
  const scienceStars = Object.entries(levels)
    .filter(([id]) => Number(id) <= 100)
    .reduce((s, [, l]) => s + l.stars, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12">
      {/* Subject Switcher Bar */}
      <div className={`flex flex-wrap items-center justify-between gap-3 mb-6 p-2 rounded-2xl ${palette.card}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          {SUBJECTS.map((subj) => {
            const active = subj.id === activeSubjectId;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => updateUserProfile({ activeSubject: subj.id })}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? palette.navActive
                    : 'text-slate-700 hover:bg-white/80'
                }`}
              >
                {getSubjectIcon(subj.iconName)}
                <span>{subj.shortName}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigateTo('servers')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${palette.linkText} hover:bg-white/70 transition-colors cursor-pointer whitespace-nowrap shrink-0`}
        >
          <Globe2 className="w-4 h-4" />
          <span>Chọn Server & Phông nền</span>
        </button>
      </div>

      {/* Map Header */}
      <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 rounded-2xl p-5 ${palette.card}`}>
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
            Bản đồ phiêu lưu · {activeSubject.name}
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            {isScience
              ? 'Hành trình qua 10 Vùng đất KHTN 7'
              : `Khám phá ${activeSubject.name}`}
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1 font-mono-num`}>
            {isScience
              ? `Tiến trình bản đồ: ${scienceCompleted}/100 màn · Tổng sao: ${scienceStars}/300 ★ · Màn đã mở: Màn 1–${profile.unlockedLevels}`
              : `${activeSubject.tagline} · Đã mở sẵn toàn bộ ${displayedWorlds.length} vùng đất thử thách`}
          </p>
        </div>

        {/* Domain Filter (for Science) */}
        {isScience && (
          <div className={`flex flex-wrap gap-1.5 p-1.5 rounded-xl ${palette.subCard}`}>
            {[
              { id: 'all', label: 'Tất cả (10)' },
              { id: 'chemistry', label: 'Hóa học (1–3)' },
              { id: 'physics', label: 'Vật lý (4–7)' },
              { id: 'biology', label: 'Sinh học (8–9)' },
              { id: 'synthesis', label: 'Tổng hợp (10)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as DomainFilter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? palette.navActive
                    : 'text-slate-700 hover:bg-white/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Expedition Map Trail */}
      <div className="relative">
        {/* Decorative Adventure SVG Route Background on Desktop */}
        <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-1 -translate-x-1/2 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <line
              x1="50%"
              y1="0"
              x2="50%"
              y2="100%"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="8 8"
              className="text-white/75 drop-shadow"
            />
          </svg>
        </div>

        <div className="space-y-6">
          {displayedWorlds.map((world, idx) => {
            const status = getWorldStatus(world);
            const isLeft = idx % 2 === 0;
            const isExtraWorld = world.id > 10;
            const progressPct = Math.round(
              (status.completedLevels / status.totalLevels) * 100
            );

            return (
              <motion.div
                key={world.id}
                initial={profile.reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: profile.reducedMotion ? 0 : idx * 0.04 }}
                className={`relative flex flex-col lg:flex-row items-center gap-6 ${
                  isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* World Card */}
                <div
                  className={`w-full lg:w-[46%] rounded-2xl overflow-hidden transition-all ${
                    status.isCompleted
                      ? palette.doneSubCard
                      : status.isUnlocked
                      ? palette.card
                      : 'bg-white/75 backdrop-blur-md border-2 border-slate-200/80 text-slate-700 opacity-85 shadow-sm'
                  }`}
                >
                  {/* Artwork Header */}
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={world.imageUrl}
                      alt={world.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        status.isUnlocked ? 'hover:scale-105' : 'grayscale opacity-50'
                      }`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${palette.heroOverlay}`} />

                    {/* Top Status Indicator */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs">
                      <span className="px-2.5 py-1 rounded-lg font-mono-num font-bold text-slate-900 backdrop-blur-md bg-white/85 border border-white/60 shadow-xs">
                        {isExtraWorld
                          ? `Chặng ${idx + 1}/3 · Màn ${world.startLevelId}`
                          : `Vùng ${world.id} · Màn ${world.startLevelId}–${world.endLevelId}`}
                      </span>

                      {status.isCompleted ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-400 text-slate-950 font-bold shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Đã chinh phục</span>
                        </span>
                      ) : status.isUnlocked ? (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold shadow-xs ${palette.navActive}`}>
                          <span>Đang mở khóa</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 text-slate-700 font-semibold border border-white">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Chưa mở khóa</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-950 shadow-md border border-white/60"
                          style={{ backgroundColor: world.accentColor }}
                        >
                          {getWorldIcon(world.iconName)}
                        </div>
                        <div>
                          <h2 className="font-display font-extrabold text-lg leading-tight drop-shadow-sm">
                            {world.name}
                          </h2>
                          <p className="text-[11px] text-white/90">{world.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-4">
                    <div>
                      <div className={`text-xs font-bold ${palette.accentText} mb-1`}>
                        Chủ đề: {world.topic}
                      </div>
                      <p className={`text-xs ${palette.mutedText} leading-relaxed`}>
                        {world.description}
                      </p>
                    </div>

                    {/* Progress & Stars */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono-num mb-1.5">
                        <span className="text-slate-700 font-semibold">
                          Tiến trình: {status.completedLevels}/{status.totalLevels} màn ({progressPct}%)
                        </span>
                        <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>
                            {status.totalStars}/{status.maxStars} ★
                          </span>
                        </span>
                      </div>
                      <div className={`h-2.5 w-full rounded-full ${palette.progressTrack} overflow-hidden`}>
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${palette.progressFill}`}
                          style={{
                            width: `${progressPct}%`
                          }}
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2.5 pt-1">
                      {!isExtraWorld && (
                        <button
                          onClick={() => selectWorld(world.id)}
                          className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                            status.isUnlocked
                              ? palette.ctaBtn
                              : 'bg-slate-200/90 text-slate-600 hover:bg-slate-300'
                          }`}
                        >
                          Xem 10 màn chơi
                        </button>
                      )}

                      {status.isUnlocked ? (
                        <button
                          onClick={() => startLevelQuiz(status.nextPlayableLevel)}
                          className={`${
                            isExtraWorld ? 'w-full' : ''
                          } inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl ${palette.primaryBtn} hover:brightness-105 font-bold text-xs transition-all cursor-pointer`}
                        >
                          {status.isCompleted ? (
                            <RotateCcw className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current" />
                          )}
                          <span>
                            {status.isCompleted
                              ? 'Chơi lại'
                              : isExtraWorld
                              ? 'Khám phá ngay (10 câu)'
                              : `Thử thách Màn ${status.nextPlayableLevel}`}
                          </span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-slate-200/90 text-slate-600 text-xs font-semibold">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Cần qua Màn {world.startLevelId - 1}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Center Waypoint Node (Desktop) */}
                <div
                  className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border-4 border-white z-10 shadow-md font-mono-num font-bold text-sm shrink-0"
                  style={{
                    backgroundColor: status.isCompleted
                      ? '#10B981'
                      : status.isUnlocked
                      ? world.accentColor
                      : '#CBD5E1',
                    color: status.isUnlocked ? '#0F172A' : '#475569'
                  }}
                >
                  {isExtraWorld ? idx + 1 : world.id}
                </div>

                {/* Spacer for Alternating Layout */}
                <div className="hidden lg:block w-[46%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
