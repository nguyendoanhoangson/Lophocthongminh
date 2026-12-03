import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Play,
  LogIn,
  UserPlus,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  User
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import {
  BOY_EXPLORER_IMAGE,
  GIRL_EXPLORER_IMAGE,
  SUBJECTS,
  SERVER_BACKGROUNDS
} from '../data/subjectsAndServers';
import { BackgroundThemeId, CharacterGender, SubjectId } from '../types/game';
import { soundManager } from '../utils/sound';

type OnboardingStep = 'name' | 'character' | 'server';

export const WelcomeView: React.FC = () => {
  const {
    profile,
    firebaseUser,
    draftExplorerName,
    draftCharacterGender,
    setDraftExplorerName,
    setDraftCharacterGender,
    completeOnboarding,
    navigateTo,
    openAuthPage
  } = useGame();

  const [step, setStep] = useState<OnboardingStep>('name');
  const [explorerName, setExplorerName] = useState(
    draftExplorerName ||
      (profile.displayName &&
      profile.displayName !== 'Nhà Thám Hiểm Trẻ' &&
      profile.displayName !== 'Nhà Thám Hiểm Nhí'
        ? profile.displayName
        : '')
  );
  const [nameError, setNameError] = useState('');
  const [selectedGender, setSelectedGender] = useState<CharacterGender>(
    draftCharacterGender ||
      (profile.characterGender !== 'unset' ? profile.characterGender : 'boy')
  );
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(
    profile.activeSubject || 'science'
  );
  const [selectedBg, setSelectedBg] = useState<BackgroundThemeId>(
    profile.activeBackground || 'ocean'
  );

  const activeBgMeta =
    SERVER_BACKGROUNDS.find((b) => b.id === selectedBg) || SERVER_BACKGROUNDS[0];

  const handleConfirmName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = explorerName.trim();
    if (cleaned.length < 2) {
      setNameError('Hãy nhập tên của bạn (ít nhất 2 ký tự) nhé!');
      return;
    }
    setNameError('');
    soundManager.playClick();
    setStep('character');
  };

  const handleSelectGenderAndNext = (gender: CharacterGender) => {
    soundManager.playCorrect();
    setSelectedGender(gender);
    setDraftCharacterGender(gender);
    setStep('server');
  };

  const handleStartAdventure = async () => {
    await completeOnboarding({
      displayName: explorerName.trim() || 'Nhà Thám Hiểm Nhí',
      characterGender: selectedGender,
      subjectId: selectedSubject,
      backgroundId: selectedBg
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden text-slate-900">
      {/* Vivid Multi-Color Scenic Live Preview Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-amber-300 via-pink-300 to-cyan-300">
        {activeBgMeta.imageUrl ? (
          <img
            src={activeBgMeta.imageUrl}
            alt={activeBgMeta.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-92 saturate-135 transition-all duration-700"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${activeBgMeta.gradientClass}`} />
        )}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-300/45 blur-3xl" />
        <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-pink-400/35 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-cyan-300/35 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-300/15 via-pink-300/15 to-violet-400/20" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Top Greeting Card */}
        <div className="text-center max-w-5xl mx-auto mb-8 bg-white/94 backdrop-blur-md rounded-3xl px-5 sm:px-8 py-5 border-2 border-amber-300/85 shadow-2xl shadow-rose-500/15">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-orange-600 mb-2">
            <Compass className="w-4 h-4 text-rose-500 shrink-0" />
            <span>
              Thế Giới Phiêu Lưu Học Tập {profile.gameName?.trim() || 'EduQuest'} · Dành Cho Học Sinh
            </span>
          </div>

          <h1 className="font-display font-extrabold text-[clamp(1.1rem,3.8vw,2.75rem)] tracking-tight leading-tight whitespace-nowrap truncate bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">
            {step === 'name' && 'Chào mừng Nhà Thám Hiểm Nhí!'}
            {step === 'character' && `Xin chào ${explorerName.trim()}! Hãy chọn nhân vật của bạn`}
            {step === 'server' && 'Chọn Môn Học & Phông Nền Server'}
          </h1>
        </div>

        {/* STEP 1: Choose Name */}
        {step === 'name' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto bg-white/95 backdrop-blur-md border-2 border-pink-300/85 rounded-3xl overflow-hidden shadow-2xl shadow-violet-500/20"
          >
            <div className="h-2 w-full bg-gradient-to-r from-amber-400 via-rose-500 via-violet-500 to-cyan-400" />
            <div className="p-6 sm:p-8">
              <form onSubmit={handleConfirmName} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">
                    Tên Nhà Thám Hiểm của bạn là gì?
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-rose-500 absolute left-4 top-3.5" />
                    <input
                      type="text"
                      autoFocus
                      maxLength={40}
                      value={explorerName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setExplorerName(val);
                        setDraftExplorerName(val);
                        if (nameError) setNameError('');
                      }}
                      placeholder="Ví dụ: Bé Bông, Minh Khôi, Sóc Nhí..."
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-amber-50/75 border-2 border-amber-300 focus:border-rose-500 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors"
                    />
                  </div>
                  {!firebaseUser && (
                    <p className="text-xs font-semibold text-red-600 mt-1.5">
                      (Hãy đăng nhập để có trải nghiệm tốt hơn!)
                    </p>
                  )}
                  {nameError && (
                    <p className="text-xs font-semibold text-rose-500 mt-2">{nameError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-display font-extrabold text-base shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Tiếp theo: Chọn nhân vật Nam / Nữ</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                {profile.characterGender !== 'unset' ? (
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="font-bold text-teal-600 hover:underline cursor-pointer"
                  >
                    Tiếp tục hành trình cũ ({profile.displayName}) →
                  </button>
                ) : (
                  <span className="text-slate-500 font-medium">
                    Có thể đổi tên & quần áo sau này
                  </span>
                )}

                {!firebaseUser && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftExplorerName(explorerName);
                        openAuthPage('login');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-50 border border-cyan-300 font-bold text-teal-700 hover:bg-cyan-100 cursor-pointer transition-colors"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Đăng nhập</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftExplorerName(explorerName);
                        openAuthPage('register');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-300 font-bold text-rose-600 hover:bg-rose-100 cursor-pointer transition-colors"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Đăng ký</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Two Cute Kid Explorers (1 Boy, 1 Girl) */}
        {step === 'character' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cute Boy Explorer */}
              <div
                onClick={() => handleSelectGenderAndNext('boy')}
                className={`group relative overflow-hidden rounded-3xl bg-white/95 border-2 transition-all p-5 sm:p-6 cursor-pointer shadow-xl hover:-translate-y-1 ${
                  selectedGender === 'boy'
                    ? 'border-cyan-500 ring-2 ring-cyan-400/40'
                    : 'border-cyan-200 hover:border-cyan-400'
                }`}
              >
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-5 bg-gradient-to-br from-sky-100 to-teal-100">
                  <img
                    src={BOY_EXPLORER_IMAGE}
                    alt="Thám hiểm nhí Nam - Bé Minh"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 text-slate-950 font-bold text-xs shadow">
                    Thám hiểm nhí Nam
                  </div>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-xl text-slate-900">
                    Bé Minh Năng Động
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Luôn mang theo chiếc kính lúp phát sáng để giải mã bí ẩn thiên nhiên, con số và vũ trụ!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectGenderAndNext('boy');
                  }}
                  className="mt-5 w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:brightness-105 text-slate-950 font-display font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Chọn Bé Minh để bắt đầu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Cute Girl Explorer */}
              <div
                onClick={() => handleSelectGenderAndNext('girl')}
                className={`group relative overflow-hidden rounded-3xl bg-white/95 border-2 transition-all p-5 sm:p-6 cursor-pointer shadow-xl hover:-translate-y-1 ${
                  selectedGender === 'girl'
                    ? 'border-pink-500 ring-2 ring-pink-400/40'
                    : 'border-pink-200 hover:border-pink-400'
                }`}
              >
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-5 bg-gradient-to-br from-pink-100 to-amber-100">
                  <img
                    src={GIRL_EXPLORER_IMAGE}
                    alt="Thám hiểm nhí Nữ - Bé Vy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xs shadow">
                    Thám hiểm nhí Nữ
                  </div>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-xl text-slate-900">
                    Bé Vy Thông Thái
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Cầm la bàn vàng lấp lánh dẫn đường qua rừng rậm, biển xanh và những tòa tháp tri thức!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectGenderAndNext('girl');
                  }}
                  className="mt-5 w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:brightness-105 text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Chọn Bé Vy để bắt đầu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setStep('name')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 text-xs font-bold text-slate-700 hover:text-rose-500 shadow cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Đổi lại tên của bạn</span>
              </button>
              {!firebaseUser && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftExplorerName(explorerName);
                      openAuthPage('login');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-50 border border-cyan-300 text-xs font-bold text-teal-700 hover:bg-cyan-100 shadow cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Đăng nhập</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftExplorerName(explorerName);
                      openAuthPage('register');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-600 hover:bg-rose-100 shadow cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Đăng ký</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 3: Choose Subject & Server Background */}
        {step === 'server' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto bg-white/95 backdrop-blur-md border-2 border-violet-300/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
          >
            {/* Subject Selection */}
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 mb-3">
                1. Chọn Môn học cho Server của bạn
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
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
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-amber-400 bg-gradient-to-br from-amber-50 to-rose-50 ring-2 ring-amber-400/35'
                          : 'border-slate-200 bg-white hover:border-amber-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-display font-bold text-sm text-slate-900">
                          {sub.shortName}
                        </span>
                        {active && <CheckCircle2 className="w-4 h-4 text-rose-500" />}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-2">{sub.tagline}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Background Selection */}
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 mb-3">
                2. Chọn Phông nền Server (Biển, Rừng, Vũ Trụ, Hoàng Hôn, Anh Đào...)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {SERVER_BACKGROUNDS.map((bg) => {
                  const active = selectedBg === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setSelectedBg(bg.id);
                      }}
                      className={`relative overflow-hidden rounded-2xl h-28 border-2 text-left p-3.5 flex flex-col justify-end transition-all cursor-pointer ${
                        active
                          ? 'border-amber-400 ring-2 ring-amber-400/45'
                          : 'border-white hover:border-amber-300'
                      }`}
                    >
                      {bg.imageUrl ? (
                        <img
                          src={bg.imageUrl}
                          alt={bg.name}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover saturate-125"
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${bg.gradientClass}`} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/75 via-transparent to-transparent" />
                      <div className="relative z-10 text-white">
                        <div className="font-display font-bold text-sm flex items-center justify-between">
                          <span>{bg.name}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-amber-300" />}
                        </div>
                        <div className="text-[11px] text-white/90 truncate">{bg.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Start Adventure CTA */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-amber-100">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('character')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-500 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Chọn lại nhân vật</span>
                </button>
                {!firebaseUser && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftExplorerName(explorerName);
                        setDraftCharacterGender(selectedGender);
                        openAuthPage('login');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-50 border border-cyan-300 text-xs font-bold text-teal-700 hover:bg-cyan-100 cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Đăng nhập</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftExplorerName(explorerName);
                        setDraftCharacterGender(selectedGender);
                        openAuthPage('register');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-300 text-xs font-bold text-rose-600 hover:bg-rose-100 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Đăng ký</span>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleStartAdventure}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-500 to-violet-600 hover:brightness-105 text-white font-display font-extrabold text-base shadow-lg shadow-rose-500/30 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Bắt đầu cuộc phiêu lưu!</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
