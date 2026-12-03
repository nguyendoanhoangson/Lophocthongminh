import React from 'react';
import {
  ArrowLeft,
  Lock,
  Play,
  RotateCcw,
  Star,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { WORLDS, getLevelDifficultyLabel } from '../data/worlds';
import { getBackgroundPalette } from '../utils/themePalettes';

export const WorldLevelsView: React.FC = () => {
  const {
    selectedWorldId,
    profile,
    levels,
    navigateTo,
    selectWorld,
    startLevelQuiz
  } = useGame();

  const world = WORLDS.find((w) => w.id === selectedWorldId) || WORLDS[0];
  const palette = getBackgroundPalette(profile.activeBackground);

  const levelIds = Array.from({ length: 10 }, (_, idx) => world.startLevelId + idx);

  let completedInWorld = 0;
  let starsInWorld = 0;
  for (const id of levelIds) {
    if (levels[id]?.completed) completedInWorld++;
    starsInWorld += levels[id]?.stars ?? 0;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-8">
      {/* Breadcrumb & World Switcher */}
      <div className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 ${palette.card}`}>
        <button
          onClick={() => navigateTo('map')}
          className={`inline-flex items-center gap-2 text-sm font-bold text-slate-700 ${palette.linkText} cursor-pointer`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Bản đồ thế giới</span>
        </button>

        <div className="flex items-center gap-2">
          {world.id > 1 && (
            <button
              onClick={() => selectWorld(world.id - 1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${palette.subCard} cursor-pointer`}
            >
              ← Vùng {world.id - 1}
            </button>
          )}
          {world.id < 10 && (
            <button
              onClick={() => selectWorld(world.id + 1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${palette.subCard} cursor-pointer`}
            >
              Vùng {world.id + 1} →
            </button>
          )}
        </div>
      </div>

      {/* World Header Banner */}
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${palette.heroBg} border-2 ${palette.heroBorder} p-6 sm:p-8 text-white shadow-xl`}>
        <div className="absolute inset-0">
          <img
            src={world.imageUrl}
            alt={world.name}
            className="w-full h-full object-cover opacity-35"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${palette.heroOverlay}`} />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex px-2.5 py-0.5 rounded-md bg-white/25 backdrop-blur-sm text-xs font-mono-num font-bold text-white uppercase tracking-wider">
              Vùng đất {world.id}/10 · Màn {world.startLevelId}–{world.endLevelId}
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl drop-shadow-sm">
              {world.name}
            </h1>
            <p className="text-sm text-white/90 leading-relaxed">{world.description}</p>
          </div>

          <div className="flex items-center gap-6 bg-white/20 backdrop-blur-md border border-white/35 rounded-2xl px-5 py-4 font-mono-num shrink-0 shadow-md">
            <div>
              <div className="text-[11px] text-white/85 font-semibold">Hoàn thành</div>
              <div className="text-xl font-extrabold text-white">
                {completedInWorld}/10
              </div>
            </div>
            <div className="h-8 w-px bg-white/30" />
            <div>
              <div className="text-[11px] text-white/85 font-semibold">Số sao</div>
              <div className="text-xl font-extrabold text-amber-200 flex items-center gap-1">
                <span>{starsInWorld}/30</span>
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Difficulty Tier Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className={`p-3 rounded-xl ${palette.card}`}>
          <div className="font-bold text-teal-600">Màn 1–3 · Nhận biết</div>
          <div className={`${palette.mutedText} mt-0.5`}>Khái niệm & định nghĩa</div>
        </div>
        <div className={`p-3 rounded-xl ${palette.card}`}>
          <div className="font-bold text-sky-600">Màn 4–6 · Thông hiểu</div>
          <div className={`${palette.mutedText} mt-0.5`}>Giải thích & phân loại</div>
        </div>
        <div className={`p-3 rounded-xl ${palette.card}`}>
          <div className="font-bold text-violet-600">Màn 7–9 · Vận dụng</div>
          <div className={`${palette.mutedText} mt-0.5`}>Tính toán & thực tiễn</div>
        </div>
        <div className={`p-3 rounded-xl ${palette.card}`}>
          <div className="font-bold text-amber-600">Màn 10 · Tổng hợp</div>
          <div className={`${palette.mutedText} mt-0.5`}>Thử thách trùm vùng đất</div>
        </div>
      </div>

      {/* 10 Level Nodes Grid with Path Connections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {levelIds.map((levelId, idx) => {
          const levelInWorld = idx + 1;
          const tier = getLevelDifficultyLabel(levelInWorld);
          const progress = levels[levelId];
          const isUnlocked = levelId <= profile.unlockedLevels;
          const isCompleted = Boolean(progress?.completed);
          const stars = progress?.stars ?? 0;

          return (
            <div
              key={levelId}
              className={`relative rounded-2xl p-5 transition-all flex items-center justify-between gap-4 ${
                isCompleted
                  ? palette.doneSubCard
                  : isUnlocked
                  ? palette.card
                  : 'bg-white/75 backdrop-blur-md border-2 border-slate-200/80 text-slate-700 opacity-85'
              }`}
            >
              <div className="flex items-start gap-4 min-w-0">
                {/* Level Number Circle */}
                <div
                  className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-mono-num font-extrabold shrink-0 ${
                    isCompleted
                      ? `${palette.badgeBg} border`
                      : isUnlocked
                      ? palette.navActive
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase opacity-85">Màn</span>
                  <span className="text-base leading-none">{levelId}</span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="font-bold text-slate-900">
                      Ải {levelInWorld}/10
                    </span>
                    <span className="text-slate-400">·</span>
                    <span
                      className={`font-bold ${
                        tier.difficulty === 'nhan_biet'
                          ? 'text-teal-600'
                          : tier.difficulty === 'thong_hieu'
                          ? 'text-sky-600'
                          : tier.difficulty === 'van_dung'
                          ? 'text-violet-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {tier.label}
                    </span>
                    {levelInWorld === 10 && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                  </div>

                  <p className={`text-xs ${palette.mutedText} line-clamp-1`}>
                    {tier.description}
                  </p>

                  {/* Stars & Best Score */}
                  <div className="flex items-center gap-3 mt-2.5">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    {progress && (
                      <span className={`text-[11px] font-mono-num ${palette.mutedText}`}>
                        Tốt nhất: {progress.bestScore}/10 · {progress.attempts} lượt
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0">
                {isUnlocked ? (
                  <button
                    onClick={() => startLevelQuiz(levelId)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                      isCompleted
                        ? palette.ctaBtn
                        : palette.primaryBtn
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Chơi lại</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Bắt đầu</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-200/90 text-slate-600 text-xs font-semibold">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Khóa</span>
                  </div>
                )}
              </div>

              {isCompleted && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 absolute top-3 right-3" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
