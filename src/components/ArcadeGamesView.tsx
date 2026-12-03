import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gamepad2,
  Trophy,
  Heart,
  Flame,
  Zap,
  Target,
  Rocket,
  Gem,
  Footprints,
  Play,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Crown,
  Medal,
  CheckCircle2,
  XCircle,
  Sparkles,
  Flag,
  ShieldAlert,
  Star,
  Lock
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import {
  LeaderboardEntry,
  MiniGameId,
  Question,
  SubjectId
} from '../types/game';
import { SUBJECTS, EXTRA_SUBJECT_WORLDS } from '../data/subjectsAndServers';
import { getQuestionsByLevel } from '../data/questions';
import { ExplorerAvatar } from './ExplorerAvatar';
import { getBackgroundPalette } from '../utils/themePalettes';
import { soundManager } from '../utils/sound';

type ArcadeTab = 'lobby' | 'leaderboard';
type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'VICTORY' | 'GAME_OVER';
type ArenaFxState = 'idle' | 'hit' | 'miss';

interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  subtitle: string;
  gradient: string;
  badgeBg: string;
  icon: React.ReactNode;
  guestLocked?: boolean;
}

const MAX_LIVES = 3;
const TOTAL_QUESTIONS = 10;
const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

const MINI_GAMES: MiniGameMeta[] = [
  {
    id: 'obstacle_run',
    title: 'Chạy Vượt Chướng Ngại Vật',
    subtitle: 'Trả lời đúng để bật nhảy qua hố lửa, đá tảng & tia laser về đích!',
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    badgeBg: 'bg-orange-100 text-orange-700',
    icon: <Footprints className="w-6 h-6" />
  },
  {
    id: 'target_shooter',
    title: 'Bắn Súng Tri Thức',
    subtitle: 'Ngắm chuẩn đĩa bay mang đáp án đúng và khai hỏa tia laser siêu sáng!',
    gradient: 'from-cyan-400 via-sky-500 to-indigo-600',
    badgeBg: 'bg-sky-100 text-sky-700',
    icon: <Target className="w-6 h-6" />
  },
  {
    id: 'treasure_leap',
    title: 'Nhảy Đá Săn Kho Báu',
    subtitle: 'Nhảy qua 10 phiến đá phát sáng trên dòng sông ngọc để mở rương kho báu!',
    gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    badgeBg: 'bg-emerald-100 text-emerald-700',
    icon: <Gem className="w-6 h-6" />,
    guestLocked: true
  },
  {
    id: 'rocket_race',
    title: 'Đua Tên Lửa Siêu Tốc',
    subtitle: 'Nạp nhiên liệu tri thức để tên lửa bứt tốc vượt Robot Tia Chớp!',
    gradient: 'from-fuchsia-500 via-purple-500 to-amber-400',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-700',
    icon: <Rocket className="w-6 h-6" />,
    guestLocked: true
  }
];

const OBSTACLE_LABELS = [
  'Hàng rào',
  'Hố lửa',
  'Tảng đá',
  'Tia laser',
  'Bẫy gió',
  'Cầu gãy',
  'Bụi gai',
  'Sấm sét',
  'Vách băng',
  'Cổng đích'
];

function shuffleList<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function buildArcadeQuestions(subjectId: SubjectId, count = TOTAL_QUESTIONS): Question[] {
  if (subjectId === 'science') {
    const levelPool = shuffleList(Array.from({ length: 100 }, (_, i) => i + 1));
    const collected: Question[] = [];
    const seenIds = new Set<string>();
    for (const lvlId of levelPool) {
      const qs = getQuestionsByLevel(lvlId, true);
      if (qs.length > 0 && !seenIds.has(qs[0].id)) {
        seenIds.add(qs[0].id);
        collected.push(qs[0]);
      }
      if (collected.length >= count) break;
    }
    return collected;
  }

  const worlds = EXTRA_SUBJECT_WORLDS[subjectId] || [];
  const pool: Question[] = [];
  for (const w of worlds) {
    pool.push(...getQuestionsByLevel(w.startLevelId, true));
  }
  return shuffleList(pool).slice(0, count);
}

function getGameMeta(id: MiniGameId): MiniGameMeta {
  return MINI_GAMES.find((g) => g.id === id) || MINI_GAMES[0];
}

export const ArcadeGamesView: React.FC = () => {
  const {
    profile,
    isGuest,
    arcadeRuns,
    leaderboard,
    isLoadingLeaderboard,
    refreshLeaderboard,
    submitArcadeResult,
    recordMistake,
    requireLoginForFeature
  } = useGame();

  const palette = getBackgroundPalette(profile.activeBackground);

  const [activeTab, setActiveTab] = useState<ArcadeTab>('lobby');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(profile.activeSubject);
  const [selectedGameId, setSelectedGameId] = useState<MiniGameId>('obstacle_run');
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');

  // Active game session state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [stepsCleared, setStepsCleared] = useState(0);
  const [rivalProgress, setRivalProgress] = useState(0);
  const [arenaFx, setArenaFx] = useState<ArenaFxState>('idle');
  const [shotTargetIdx, setShotTargetIdx] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    gainedPoints: number;
    explanation: string;
    correctText: string;
  } | null>(null);
  const [earnedXpThisRun, setEarnedXpThisRun] = useState(0);
  const [earnedStarsThisRun, setEarnedStarsThisRun] = useState(0);
  const [leaderboardFilter, setLeaderboardFilter] = useState<'all' | MiniGameId>('all');

  const autoAdvanceTimerRef = useRef<number | null>(null);
  const fxTimerRef = useRef<number | null>(null);
  const submittedRunRef = useRef(false);

  const clearTimers = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    if (fxTimerRef.current !== null) {
      window.clearTimeout(fxTimerRef.current);
      fxTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const startGame = (gameId: MiniGameId) => {
    const meta = getGameMeta(gameId);
    if (isGuest && meta.guestLocked) {
      requireLoginForFeature(`Trò chơi "${meta.title}"`);
      return;
    }
    clearTimers();
    soundManager.playClick();
    const qs = buildArcadeQuestions(selectedSubject, TOTAL_QUESTIONS);
    setSelectedGameId(gameId);
    setQuestions(qs);
    setQuestionIndex(0);
    setLives(MAX_LIVES);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setMaxStreak(0);
    setStepsCleared(0);
    setRivalProgress(0);
    setArenaFx('idle');
    setShotTargetIdx(null);
    setSelectedOption(null);
    setFeedback(null);
    setEarnedXpThisRun(0);
    setEarnedStarsThisRun(0);
    submittedRunRef.current = false;
    setActiveTab('lobby');
    setPhase('PLAYING');
  };

  const exitToLobby = () => {
    clearTimers();
    soundManager.playClick();
    setPhase('TITLE_MENU');
    setFeedback(null);
    setSelectedOption(null);
    setArenaFx('idle');
  };

  const finishGameSession = (
    won: boolean,
    finalScore: number,
    finalCorrect: number,
    finalAnswered: number,
    finalMaxStreak: number,
    finalLivesLeft: number
  ) => {
    clearTimers();
    const xp = finalCorrect * 10 + (won ? finalLivesLeft * 15 + 25 : 5);
    const stars = won
      ? Math.max(1, Math.min(3, finalLivesLeft))
      : finalCorrect >= 5
      ? 1
      : 0;
    setEarnedXpThisRun(xp);
    setEarnedStarsThisRun(stars);
    setPhase(won ? 'VICTORY' : 'GAME_OVER');
    if (won) {
      soundManager.playVictory();
    } else {
      soundManager.playWrong();
    }

    if (!submittedRunRef.current) {
      submittedRunRef.current = true;
      void submitArcadeResult({
        gameId: selectedGameId,
        gameTitle: getGameMeta(selectedGameId).title,
        subjectId: selectedSubject,
        score: finalScore,
        correctCount: finalCorrect,
        totalAnswered: finalAnswered,
        maxStreak: finalMaxStreak,
        livesLeft: finalLivesLeft,
        won,
        xpEarned: xp,
        starsEarned: stars
      });
    }
  };

  const advanceOrFinish = (
    nextIdx: number,
    currLives: number,
    currScore: number,
    currCorrect: number,
    currMaxStreak: number
  ) => {
    clearTimers();
    if (currLives <= 0) {
      finishGameSession(false, currScore, currCorrect, nextIdx, currMaxStreak, 0);
      return;
    }
    if (nextIdx >= questions.length) {
      finishGameSession(true, currScore, currCorrect, questions.length, currMaxStreak, currLives);
      return;
    }
    setQuestionIndex(nextIdx);
    setSelectedOption(null);
    setFeedback(null);
    setShotTargetIdx(null);
    setArenaFx('idle');
  };

  const handleSelectOption = (optionIdx: number) => {
    if (phase !== 'PLAYING' || feedback !== null) return;
    const currentQ = questions[questionIndex];
    if (!currentQ) return;

    const isCorrect = optionIdx === currentQ.correctAnswer;
    setSelectedOption(optionIdx);
    setShotTargetIdx(optionIdx);

    if (isCorrect) {
      soundManager.playCorrect();
      const nextStreak = streak + 1;
      const nextMaxStreak = Math.max(maxStreak, nextStreak);
      const gained = 100 + nextStreak * 25;
      const nextScore = score + gained;
      const nextCorrect = correctCount + 1;
      const nextSteps = stepsCleared + 1;

      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);
      setScore(nextScore);
      setCorrectCount(nextCorrect);
      setStepsCleared(nextSteps);
      setRivalProgress((prev) => Math.min(questions.length - 1, prev + (Math.random() > 0.45 ? 1 : 0)));
      setArenaFx('hit');
      setFeedback({
        isCorrect: true,
        gainedPoints: gained,
        explanation: currentQ.explanation,
        correctText: currentQ.options[currentQ.correctAnswer]
      });

      fxTimerRef.current = window.setTimeout(() => setArenaFx('idle'), 650);
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        advanceOrFinish(questionIndex + 1, lives, nextScore, nextCorrect, nextMaxStreak);
      }, 1050);
    } else {
      soundManager.playWrong();
      const nextLives = Math.max(0, lives - 1);
      setLives(nextLives);
      setStreak(0);
      setRivalProgress((prev) => Math.min(questions.length, prev + 1));
      setArenaFx('miss');
      void recordMistake(currentQ, optionIdx);

      setFeedback({
        isCorrect: false,
        gainedPoints: 0,
        explanation: currentQ.explanation,
        correctText: currentQ.options[currentQ.correctAnswer]
      });

      fxTimerRef.current = window.setTimeout(() => setArenaFx('idle'), 650);
      if (nextLives <= 0) {
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          advanceOrFinish(questionIndex + 1, 0, score, correctCount, maxStreak);
        }, 1600);
      }
    }
  };

  const currentQuestion = questions[questionIndex];
  const currentGameMeta = getGameMeta(selectedGameId);
  const currentSubjectMeta = SUBJECTS.find((s) => s.id === selectedSubject) || SUBJECTS[0];

  const filteredLeaderboard = useMemo(() => {
    const base =
      leaderboardFilter === 'all'
        ? leaderboard
        : leaderboard.filter((entry) => entry.favoriteGameId === leaderboardFilter);
    return [...base].sort((a, b) => b.bestScore - a.bestScore);
  }, [leaderboard, leaderboardFilter]);

  const isCurrentUserRow = (entry: LeaderboardEntry) => {
    if (!isGuest && entry.uid === profile.uid) return true;
    if (isGuest && entry.isLocalGuest) {
      const normalized = `guest_${profile.displayName.trim().toLowerCase().replace(/\s+/g, '_') || 'player'}`;
      return entry.uid === normalized || entry.displayName === profile.displayName;
    }
    return false;
  };

  const renderArena = () => {
    const progressPct =
      questions.length > 0 ? Math.min(100, Math.round((stepsCleared / questions.length) * 100)) : 0;
    const rivalPct =
      questions.length > 0 ? Math.min(100, Math.round((rivalProgress / questions.length) * 100)) : 0;

    if (selectedGameId === 'obstacle_run') {
      const nextObstacle = OBSTACLE_LABELS[Math.min(OBSTACLE_LABELS.length - 1, stepsCleared)];
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-amber-300/85 bg-gradient-to-b from-sky-300 via-amber-100 to-emerald-200 p-4 sm:p-5 shadow-inner">
          {/* Decorative Sun & Clouds */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 shadow-xs">
              <Footprints className="w-4 h-4 text-orange-500" />
              <span>Chướng ngại phía trước: {nextObstacle}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 font-mono-num shadow-xs">
              <Flag className="w-4 h-4 text-rose-500" />
              <span>{stepsCleared}/{questions.length} chướng ngại</span>
            </span>
          </div>

          <div className="relative h-36 sm:h-40 rounded-xl bg-gradient-to-b from-sky-200/70 to-emerald-300/60 border border-white/70 overflow-hidden px-4 flex flex-col justify-end pb-4">
            {/* Obstacle markers along track */}
            <div className="relative w-full h-16 flex items-end justify-between px-2">
              {Array.from({ length: questions.length }).map((_, idx) => {
                const cleared = idx < stepsCleared;
                const isNext = idx === stepsCleared;
                return (
                  <div key={idx} className="flex flex-col items-center z-10">
                    <div
                      className={`w-5 h-7 sm:w-6 sm:h-8 rounded-t-lg border-2 transition-all flex items-center justify-center text-[10px] font-bold ${
                        cleared
                          ? 'bg-emerald-400/50 border-emerald-500/50 text-emerald-900 scale-75 opacity-60'
                          : isNext
                          ? 'bg-gradient-to-t from-rose-500 to-amber-400 border-white text-white shadow-md scale-110'
                          : 'bg-orange-400/80 border-orange-600/50 text-white'
                      }`}
                    >
                      {idx === questions.length - 1 ? '🏁' : cleared ? '✓' : '⚡'}
                    </div>
                  </div>
                );
              })}

              {/* Animated Player Runner */}
              <motion.div
                className="absolute bottom-2 z-20"
                animate={{
                  left: `calc(${Math.min(90, progressPct * 0.88)}% )`,
                  y: arenaFx === 'hit' ? [0, -44, 0] : 0,
                  x: arenaFx === 'miss' ? [0, -10, 10, -8, 8, 0] : 0,
                  rotate: arenaFx === 'hit' ? [0, -8, 6, 0] : 0
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                <div className="relative">
                  <ExplorerAvatar
                    gender={profile.characterGender}
                    hat={profile.wardrobeHat}
                    outfit={profile.wardrobeOutfit}
                    accessory={profile.wardrobeAccessory}
                    hairColor={profile.wardrobeHairColor}
                    size="sm"
                    className="!w-14 !h-14 drop-shadow-md"
                  />
                  {arenaFx === 'hit' && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-extrabold text-emerald-700 bg-white/95 px-2 py-0.5 rounded-md shadow-sm whitespace-nowrap">
                      Nhảy qua!
                    </span>
                  )}
                  {arenaFx === 'miss' && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-extrabold text-rose-600 bg-white/95 px-2 py-0.5 rounded-md shadow-sm whitespace-nowrap">
                      Vấp rồi! -1 ❤️
                    </span>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Ground strip */}
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-emerald-500 via-lime-500 to-amber-400 border border-white/60 shadow-xs" />
          </div>
        </div>
      );
    }

    if (selectedGameId === 'target_shooter') {
      const targetColors = [
        'from-rose-400 to-pink-500 border-rose-200',
        'from-amber-400 to-orange-500 border-amber-200',
        'from-emerald-400 to-teal-500 border-emerald-200',
        'from-violet-400 to-fuchsia-500 border-violet-200'
      ];
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-cyan-300/85 bg-gradient-to-b from-indigo-900 via-sky-800 to-cyan-700 p-4 sm:p-5 text-white shadow-inner">
          <div className="flex items-center justify-between text-xs font-bold mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-sm">
              <Target className="w-4 h-4 text-cyan-300" />
              <span>Bấm thẳng vào đĩa bay mục tiêu để bắn!</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 font-mono-num">
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Đã bắn hạ: {correctCount} mục tiêu</span>
            </span>
          </div>

          {/* 4 Clickable Flying Targets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 relative z-10">
            {(currentQuestion?.options || []).map((optText, idx) => {
              const isShot = shotTargetIdx === idx;
              const isRight = currentQuestion?.correctAnswer === idx;
              const answered = feedback !== null;

              let targetStyle = `bg-gradient-to-br ${targetColors[idx]}`;
              if (answered && isRight) {
                targetStyle = 'bg-gradient-to-br from-emerald-400 to-teal-500 ring-4 ring-emerald-300';
              } else if (answered && isShot && !isRight) {
                targetStyle = 'bg-gradient-to-br from-rose-600 to-red-700 ring-4 ring-rose-300';
              } else if (answered) {
                targetStyle = 'bg-slate-700/60 opacity-60';
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  animate={
                    isShot && arenaFx === 'hit'
                      ? { scale: [1, 1.15, 0.88, 1], rotate: [0, -6, 6, 0] }
                      : isShot && arenaFx === 'miss'
                      ? { x: [0, -7, 7, -5, 5, 0] }
                      : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                  }
                  transition={
                    isShot
                      ? { duration: 0.4 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className={`relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default shadow-lg ${targetStyle}`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-white/25 font-display font-extrabold text-xs flex items-center justify-center">
                      {OPTION_LABELS[idx]}
                    </span>
                    <Target className="w-4 h-4 text-white/90" />
                  </div>
                  <p className="text-xs font-bold leading-snug line-clamp-2 text-white">
                    {optText}
                  </p>
                  {isShot && feedback && (
                    <span className="mt-1.5 inline-block text-[10px] font-extrabold px-2 py-0.5 rounded bg-white text-slate-900">
                      {feedback.isCorrect ? 'BÙM! +Điểm' : 'Trượt! -1 ❤️'}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Shooter Avatar & Laser Beam */}
          <div className="relative flex items-center justify-center pt-1">
            {shotTargetIdx !== null && arenaFx !== 'idle' && (
              <motion.div
                initial={{ scaleY: 0, opacity: 0.9 }}
                animate={{ scaleY: 1, opacity: [1, 0.9, 0] }}
                transition={{ duration: 0.45 }}
                className={`absolute -top-6 w-2 h-10 rounded-full origin-bottom ${
                  arenaFx === 'hit'
                    ? 'bg-gradient-to-t from-cyan-300 to-emerald-300 shadow-[0_0_16px_#5eead4]'
                    : 'bg-gradient-to-t from-rose-400 to-amber-300 shadow-[0_0_16px_#fb7185]'
                }`}
              />
            )}
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-sm">
              <ExplorerAvatar
                gender={profile.characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                size="sm"
                className="!w-11 !h-11"
              />
              <div className="text-xs">
                <div className="font-bold text-cyan-200">Xạ thủ {profile.displayName}</div>
                <div className="text-white/85">Súng Laser Tri Thức · Sẵn sàng khai hỏa</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedGameId === 'treasure_leap') {
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-teal-300/85 bg-gradient-to-b from-cyan-200 via-teal-300 to-emerald-300 p-4 sm:p-5 shadow-inner">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 shadow-xs">
              <Gem className="w-4 h-4 text-emerald-600" />
              <span>Dòng Sông Ngọc · Đá số {Math.min(questions.length, stepsCleared + 1)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 font-mono-num shadow-xs">
              <span>Kho báu: {progressPct}%</span>
            </span>
          </div>

          <div className="relative h-36 rounded-xl bg-gradient-to-r from-cyan-400/70 via-teal-400/70 to-sky-400/70 border border-white/70 px-3 flex items-center justify-between overflow-hidden">
            {Array.from({ length: questions.length }).map((_, idx) => {
              const reached = idx < stepsCleared;
              const isCurrent = idx === stepsCleared;
              return (
                <div key={idx} className="relative flex flex-col items-center z-10">
                  <div
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-[11px] font-bold transition-all ${
                      reached
                        ? 'bg-amber-300 border-white text-amber-950 shadow-sm'
                        : isCurrent
                        ? 'bg-white border-emerald-500 text-emerald-700 scale-115 shadow-md'
                        : 'bg-teal-100/80 border-white/80 text-teal-800'
                    }`}
                  >
                    {idx === questions.length - 1 ? '💎' : reached ? '★' : idx + 1}
                  </div>
                </div>
              );
            })}

            {/* Treasure Chest at End */}
            <div className="z-10 text-2xl sm:text-3xl drop-shadow-md" title="Rương kho báu">
              🧰
            </div>

            {/* Jumping Explorer */}
            <motion.div
              className="absolute bottom-4 z-20"
              animate={{
                left: `calc(${Math.min(84, progressPct * 0.84)}% + 4px)`,
                y: arenaFx === 'hit' ? [0, -38, 0] : 0,
                x: arenaFx === 'miss' ? [0, -8, 8, -5, 5, 0] : 0
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <ExplorerAvatar
                gender={profile.characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                size="sm"
                className="!w-13 !h-13 drop-shadow-md"
              />
            </motion.div>
          </div>
        </div>
      );
    }

    // rocket_race
    return (
      <div className="relative overflow-hidden rounded-2xl border-2 border-fuchsia-300/85 bg-gradient-to-r from-indigo-900 via-purple-800 to-fuchsia-800 p-4 sm:p-5 text-white shadow-inner">
        <div className="flex items-center justify-between text-xs font-bold mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15">
            <Rocket className="w-4 h-4 text-amber-300" />
            <span>Đường Đua Vũ Trụ</span>
          </span>
          <span className="font-mono-num px-2.5 py-1 rounded-lg bg-white/15">
            Tốc độ của bạn: {progressPct}% · Đối thủ: {rivalPct}%
          </span>
        </div>

        <div className="space-y-3">
          {/* Player Rocket Lane */}
          <div className="relative h-14 rounded-xl bg-white/10 border border-white/25 px-3 flex items-center overflow-hidden">
            <span className="text-[11px] font-bold text-amber-200 z-10">Bạn</span>
            <motion.div
              className="absolute z-20 flex items-center gap-1.5"
              animate={{
                left: `calc(${Math.min(82, progressPct * 0.8 + 8)}%)`,
                scale: arenaFx === 'hit' ? [1, 1.15, 1] : 1,
                x: arenaFx === 'miss' ? [0, -8, 8, 0] : 0
              }}
              transition={{ duration: 0.45 }}
            >
              <span className="text-xl">{arenaFx === 'hit' ? '🔥🚀' : '🚀'}</span>
              <ExplorerAvatar
                gender={profile.characterGender}
                hat={profile.wardrobeHat}
                outfit={profile.wardrobeOutfit}
                accessory={profile.wardrobeAccessory}
                hairColor={profile.wardrobeHairColor}
                size="sm"
                className="!w-9 !h-9"
              />
            </motion.div>
            <span className="ml-auto text-lg z-10">🏁</span>
          </div>

          {/* Rival Bot Lane */}
          <div className="relative h-12 rounded-xl bg-white/5 border border-white/15 px-3 flex items-center overflow-hidden">
            <span className="text-[11px] font-bold text-cyan-200 z-10">Bot Tia Chớp</span>
            <motion.div
              className="absolute z-20 flex items-center gap-1"
              animate={{
                left: `calc(${Math.min(82, rivalPct * 0.8 + 10)}%)`
              }}
              transition={{ duration: 0.45 }}
            >
              <span className="text-lg">🛸</span>
            </motion.div>
            <span className="ml-auto text-lg z-10">🏁</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-6">
      {/* Top Header & Tab Switcher */}
      <div className={`rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${palette.card}`}>
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
            Đấu trường mini-game tri thức · 3 mạng thử thách
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 text-slate-900">
            <Gamepad2 className={`w-7 h-7 ${palette.accentText}`} />
            <span>Khu Trò Chơi & Bảng Xếp Hạng</span>
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1`}>
            Trả lời đúng để nhân vật hành động vượt thử thách. Sai mất 1 mạng (tối đa 3 mạng/lượt).
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setActiveTab('lobby');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'lobby'
                ? palette.navActive
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Sảnh Trò Chơi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!requireLoginForFeature('Bảng Xếp Hạng Toàn Cầu')) return;
              soundManager.playClick();
              setActiveTab('leaderboard');
              void refreshLeaderboard();
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'leaderboard'
                ? palette.navActive
                : isGuest
                ? 'text-slate-500 hover:bg-rose-50 hover:text-rose-600'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            {isGuest ? <Lock className="w-4 h-4 text-rose-500" /> : <Trophy className="w-4 h-4" />}
            <span>Bảng Xếp Hạng</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ARCADE LOBBY OR ACTIVE GAME */}
      {activeTab === 'lobby' && phase === 'TITLE_MENU' && (
        <div className="space-y-6">
          {/* Subject Picker for Mini-Games */}
          <div className={`rounded-2xl p-5 space-y-3 ${palette.card}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-base text-slate-900">
                Chọn bộ câu hỏi môn học cho lượt chơi
              </h2>
              <span className={`text-xs font-bold ${palette.accentText}`}>
                Đang chọn: {currentSubjectMeta.name}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((sub) => {
                const active = selectedSubject === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setSelectedSubject(sub.id);
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active ? palette.navActive : `${palette.subCard}`
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: active ? '#FFFFFF' : sub.accentColor }}
                    />
                    <span>{sub.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Mini-Game Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MINI_GAMES.map((game) => {
              const locked = isGuest && Boolean(game.guestLocked);
              return (
                <div
                  key={game.id}
                  className={`group rounded-3xl overflow-hidden transition-all flex flex-col justify-between ${palette.card} ${
                    locked ? 'opacity-90' : ''
                  }`}
                >
                  <div className={`relative p-5 bg-gradient-to-r ${game.gradient} text-white`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-sm border border-white/40 flex items-center justify-center shrink-0">
                        {game.icon}
                      </div>
                      {locked ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/65 text-amber-300 text-xs font-bold">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Cần đăng nhập</span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/35 text-xs font-bold">
                          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-300" />
                          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-300" />
                          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-300" />
                          <span className="ml-1">3 mạng</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-display font-extrabold text-xl mt-3 drop-shadow-xs">
                      {game.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/95 mt-1 leading-relaxed">
                      {game.subtitle}
                    </p>
                  </div>

                  <div className="p-4 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => startGame(game.id)}
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        locked
                          ? 'bg-slate-200 hover:bg-rose-100 text-slate-700 hover:text-rose-700 border border-slate-300'
                          : `${palette.primaryBtn} hover:brightness-105`
                      }`}
                    >
                      {locked ? (
                        <>
                          <Lock className="w-4 h-4 text-rose-500" />
                          <span>Đăng nhập để chơi</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>Chơi ngay</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE GAMEPLAY STAGE */}
      {activeTab === 'lobby' && phase === 'PLAYING' && currentQuestion && (
        <div className="space-y-5">
          {/* Unobtrusive HUD */}
          <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 ${palette.card}`}>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={exitToLobby}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Thoát</span>
              </button>
              <div>
                <div className="font-display font-extrabold text-sm sm:text-base text-slate-900">
                  {currentGameMeta.title}
                </div>
                <div className={`text-[11px] font-semibold ${palette.mutedText}`}>
                  {currentSubjectMeta.name} · Câu {questionIndex + 1}/{questions.length}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* 3 Lives Display */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200">
                <div className="flex items-center gap-1">
                  {Array.from({ length: MAX_LIVES }).map((_, idx) => {
                    const alive = idx < lives;
                    return (
                      <Heart
                        key={idx}
                        className={`w-4 h-4 transition-transform ${
                          alive
                            ? 'fill-rose-500 text-rose-500 scale-100'
                            : 'fill-slate-200 text-slate-300 scale-90'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="text-xs font-mono-num font-extrabold text-rose-700 ml-1">
                  Mạng: {lives}/{MAX_LIVES}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-mono-num font-extrabold text-amber-700">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>Chuỗi: {streak}</span>
              </div>

              <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl ${palette.badgeBg} border text-xs font-mono-num font-extrabold`}>
                <Trophy className="w-4 h-4" />
                <span>{score.toLocaleString('vi-VN')} điểm</span>
              </div>
            </div>
          </div>

          {/* 2D Animated Mini-Game Stage */}
          {renderArena()}

          {/* Question & 4 Option Controls */}
          <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${palette.card}`}>
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className={palette.accentText}>{currentQuestion.topic}</span>
              <span className={`font-mono-num ${palette.mutedText}`}>
                Câu {questionIndex + 1} / {questions.length}
              </span>
            </div>

            <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRight = idx === currentQuestion.correctAnswer;
                const answered = feedback !== null;

                let btnStyle = `${palette.subCard} hover:brightness-98`;
                if (answered) {
                  if (isRight) {
                    btnStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 shadow-sm';
                  } else if (isSelected && !isRight) {
                    btnStyle = 'bg-rose-50 border-2 border-rose-500 text-rose-950 shadow-sm';
                  } else {
                    btnStyle = 'bg-slate-50/80 border border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 rounded-xl text-left transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-display font-extrabold text-xs flex items-center justify-center shrink-0 ${
                        answered && isRight
                          ? 'bg-emerald-500 text-white'
                          : answered && isSelected && !isRight
                          ? 'bg-rose-500 text-white'
                          : 'bg-white border border-slate-200 text-slate-800'
                      }`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="text-sm font-semibold leading-snug pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    feedback.isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-display font-extrabold text-sm">
                      {feedback.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span>Chính xác! +{feedback.gainedPoints} điểm</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          <span>
                            Chưa đúng! Mất 1 mạng (còn {lives}/{MAX_LIVES} mạng) — Đáp án đúng:{' '}
                            {feedback.correctText}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-xs opacity-90 leading-relaxed">{feedback.explanation}</p>
                    {!feedback.isCorrect && (
                      <p className="text-[11px] font-bold text-rose-700">
                        Đã ghi lại câu này vào Sổ tay lỗi sai để bạn ôn tập.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      advanceOrFinish(
                        questionIndex + 1,
                        lives,
                        score,
                        correctCount,
                        maxStreak
                      )
                    }
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                      feedback.isCorrect
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-rose-600 hover:bg-rose-700 text-white'
                    }`}
                  >
                    <span>{lives <= 0 ? 'Xem kết quả' : 'Tiếp tục'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* VICTORY OR GAME OVER SUMMARY */}
      {activeTab === 'lobby' && (phase === 'VICTORY' || phase === 'GAME_OVER') && (
        <div className={`rounded-3xl p-6 sm:p-8 text-center space-y-6 ${palette.card}`}>
          <div className="flex justify-center">
            <div
              className={`w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl bg-gradient-to-br ${
                phase === 'VICTORY'
                  ? 'from-amber-400 via-orange-500 to-rose-500'
                  : 'from-slate-500 via-rose-500 to-orange-500'
              }`}
            >
              {phase === 'VICTORY' ? (
                <Trophy className="w-10 h-10" />
              ) : (
                <ShieldAlert className="w-10 h-10" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-7 h-7 ${
                    s <= earnedStarsThisRun
                      ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {phase === 'VICTORY'
                ? 'Chiến Thắng Rực Rỡ!'
                : 'Hết Mạng Rồi! Thử Lại Nhé!'}
            </h2>
            <p className={`text-sm ${palette.mutedText}`}>
              {currentGameMeta.title} · {currentSubjectMeta.name}
              {earnedStarsThisRun > 0 ? ` · +${earnedStarsThisRun} ★` : ''}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            <div className={`p-4 rounded-2xl ${palette.subCard}`}>
              <div className={`text-[11px] font-bold ${palette.mutedText}`}>Tổng điểm</div>
              <div className="font-mono-num font-extrabold text-xl text-slate-900 mt-1">
                {score.toLocaleString('vi-VN')}
              </div>
            </div>
            <div className={`p-4 rounded-2xl ${palette.subCard}`}>
              <div className={`text-[11px] font-bold ${palette.mutedText}`}>Câu đúng</div>
              <div className="font-mono-num font-extrabold text-xl text-emerald-600 mt-1">
                {correctCount}/{questions.length}
              </div>
            </div>
            <div className={`p-4 rounded-2xl ${palette.subCard}`}>
              <div className={`text-[11px] font-bold ${palette.mutedText}`}>Chuỗi cao nhất</div>
              <div className="font-mono-num font-extrabold text-xl text-orange-600 mt-1">
                {maxStreak}
              </div>
            </div>
            <div className={`p-4 rounded-2xl ${palette.subCard}`}>
              <div className={`text-[11px] font-bold ${palette.mutedText}`}>Kinh nghiệm</div>
              <div className="font-mono-num font-extrabold text-xl text-violet-600 mt-1">
                +{earnedXpThisRun} XP
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startGame(selectedGameId)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl ${palette.primaryBtn} font-display font-bold text-sm cursor-pointer whitespace-nowrap`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chơi lại</span>
            </button>
            <button
              type="button"
              onClick={exitToLobby}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border-2 border-slate-200 hover:border-amber-400 text-slate-800 font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Chọn trò khác</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (!requireLoginForFeature('Bảng Xếp Hạng Toàn Cầu')) return;
                soundManager.playClick();
                setPhase('TITLE_MENU');
                setActiveTab('leaderboard');
                void refreshLeaderboard();
              }}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm cursor-pointer whitespace-nowrap ${
                isGuest
                  ? 'bg-slate-200 hover:bg-rose-100 text-slate-700 hover:text-rose-700'
                  : palette.ctaBtn
              }`}
            >
              {isGuest ? <Lock className="w-4 h-4 text-rose-500" /> : <Trophy className="w-4 h-4" />}
              <span>{isGuest ? 'Đăng nhập xem Bảng Xếp Hạng' : 'Xem Bảng Xếp Hạng'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6">
          {/* Controls & Filter */}
          <div className={`rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 ${palette.card}`}>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLeaderboardFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap ${
                  leaderboardFilter === 'all' ? palette.navActive : palette.subCard
                }`}
              >
                Tất cả trò chơi
              </button>
              {MINI_GAMES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setLeaderboardFilter(g.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap ${
                    leaderboardFilter === g.id ? palette.navActive : palette.subCard
                  }`}
                >
                  {g.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                void refreshLeaderboard();
              }}
              disabled={isLoadingLeaderboard}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ${palette.ctaBtn} text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeaderboard ? 'animate-spin' : ''}`} />
              <span>Làm mới</span>
            </button>
          </div>

          {filteredLeaderboard.length === 0 ? (
            <div className={`rounded-2xl p-10 text-center space-y-4 ${palette.card}`}>
              <Trophy className={`w-12 h-12 mx-auto ${palette.accentText}`} />
              <div>
                <h2 className="font-display font-extrabold text-xl text-slate-900">
                  Bảng Xếp Hạng đang chờ nhà vô địch đầu tiên!
                </h2>
                <p className={`text-sm ${palette.mutedText} mt-1`}>
                  Hãy chơi một lượt trong Khu Vui Chơi Trò Chơi để ghi danh thành tích của bạn lên bảng vàng.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('lobby');
                  setPhase('TITLE_MENU');
                }}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl ${palette.primaryBtn} font-bold text-sm cursor-pointer`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Chơi ngay để ghi điểm</span>
              </button>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredLeaderboard.slice(0, 3).map((entry, idx) => {
                  const isFirst = idx === 0;
                  const gameMeta = getGameMeta(entry.favoriteGameId);
                  return (
                    <div
                      key={entry.uid}
                      className={`rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden ${
                        isFirst
                          ? 'bg-gradient-to-br from-amber-300 via-yellow-200 to-orange-200 border-2 border-amber-400 shadow-lg text-slate-900'
                          : palette.card
                      }`}
                    >
                      <div className="relative shrink-0">
                        <ExplorerAvatar
                          gender={entry.characterGender}
                          hat={entry.wardrobeHat}
                          outfit={entry.wardrobeOutfit}
                          size="md"
                          className="!w-16 !h-16"
                        />
                        <span
                          className={`absolute -top-2 -left-2 w-7 h-7 rounded-xl flex items-center justify-center font-mono-num font-extrabold text-xs shadow-md ${
                            idx === 0
                              ? 'bg-amber-500 text-white'
                              : idx === 1
                              ? 'bg-slate-400 text-white'
                              : 'bg-orange-400 text-white'
                          }`}
                        >
                          {idx === 0 ? <Crown className="w-4 h-4" /> : `#${idx + 1}`}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-display font-extrabold text-base truncate">
                            {entry.displayName}
                          </span>
                          {isCurrentUserRow(entry) && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white shrink-0">
                              Bạn
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-semibold opacity-80 truncate">
                          {gameMeta.title}
                        </div>
                        <div className="mt-2 flex items-baseline gap-3 font-mono-num">
                          <span className="text-lg font-extrabold text-rose-600">
                            {entry.bestScore.toLocaleString('vi-VN')} đ
                          </span>
                          <span className="text-[11px] font-bold opacity-80">
                            Chuỗi {entry.bestStreak} · {entry.gamesPlayed} lượt
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Full Ranked Table */}
              <div className={`rounded-2xl overflow-hidden ${palette.card}`}>
                <div className="px-5 py-4 border-b border-black/10 flex items-center justify-between">
                  <h3 className="font-display font-extrabold text-base flex items-center gap-2 text-slate-900">
                    <Medal className={`w-5 h-5 ${palette.accentText}`} />
                    <span>Bảng Xếp Hạng Chi Tiết</span>
                  </h3>
                  <span className={`text-xs font-mono-num font-bold ${palette.mutedText}`}>
                    {filteredLeaderboard.length} người chơi
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`text-[11px] uppercase tracking-wider ${palette.mutedText} border-b border-black/10`}>
                        <th className="py-3 px-4">Hạng</th>
                        <th className="py-3 px-4">Người chơi</th>
                        <th className="py-3 px-4">Trò chơi nổi bật</th>
                        <th className="py-3 px-4 text-right">Điểm cao nhất</th>
                        <th className="py-3 px-4 text-right">Chuỗi đúng</th>
                        <th className="py-3 px-4 text-right">Số lượt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 text-sm">
                      {filteredLeaderboard.map((entry, idx) => {
                        const mine = isCurrentUserRow(entry);
                        const gameMeta = getGameMeta(entry.favoriteGameId);
                        return (
                          <tr
                            key={entry.uid}
                            className={mine ? 'bg-amber-100/75 font-bold' : 'hover:bg-white/60'}
                          >
                            <td className="py-3 px-4 font-mono-num font-extrabold text-slate-700">
                              #{idx + 1}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <ExplorerAvatar
                                  gender={entry.characterGender}
                                  hat={entry.wardrobeHat}
                                  outfit={entry.wardrobeOutfit}
                                  size="sm"
                                  className="!w-8 !h-8 shrink-0"
                                />
                                <span className="truncate max-w-[160px]">{entry.displayName}</span>
                                {mine && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                                    Bạn
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className={`py-3 px-4 text-xs font-semibold ${palette.mutedText}`}>
                              {gameMeta.title}
                            </td>
                            <td className="py-3 px-4 text-right font-mono-num font-extrabold text-rose-600">
                              {entry.bestScore.toLocaleString('vi-VN')}
                            </td>
                            <td className="py-3 px-4 text-right font-mono-num font-semibold text-orange-600">
                              {entry.bestStreak}
                            </td>
                            <td className="py-3 px-4 text-right font-mono-num text-slate-600">
                              {entry.gamesPlayed}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Personal Recent Arcade Runs */}
          {arcadeRuns.length > 0 && (
            <div className={`rounded-2xl p-5 space-y-3 ${palette.card}`}>
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Lịch sử lượt chơi mini-game gần đây của bạn
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {arcadeRuns.slice(0, 6).map((run) => {
                  const meta = getGameMeta(run.gameId);
                  return (
                    <div
                      key={run.id}
                      className={`p-3.5 rounded-xl flex items-center justify-between gap-3 ${palette.subCard}`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {meta.title}
                        </div>
                        <div className={`text-[11px] font-mono-num ${palette.mutedText}`}>
                          Đúng {run.correctCount}/{run.totalAnswered} · Chuỗi {run.maxStreak}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-num font-extrabold text-sm text-rose-600">
                          {run.score.toLocaleString('vi-VN')} đ
                        </div>
                        <div className={`text-[10px] font-bold ${run.won ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {run.won
                            ? `Thắng · ${run.starsEarned ?? Math.max(1, Math.min(3, run.livesLeft))} ★`
                            : (run.starsEarned ?? 0) > 0
                            ? `${run.starsEarned} ★`
                            : 'Hết mạng'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
