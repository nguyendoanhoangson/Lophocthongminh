import React from 'react';
import { Lock, LogIn, UserPlus, X } from 'lucide-react';
import { GameProvider, useGame } from './context/GameContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { WelcomeView } from './components/WelcomeView';
import { AuthView } from './components/AuthView';
import { HomeView } from './components/HomeView';
import { WorldMapView } from './components/WorldMapView';
import { WorldLevelsView } from './components/WorldLevelsView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { MistakesView } from './components/MistakesView';
import { AnalyticsView } from './components/AnalyticsView';
import { BadgesView } from './components/BadgesView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { WardrobeView } from './components/WardrobeView';
import { ServersView } from './components/ServersView';
import { ArcadeGamesView } from './components/ArcadeGamesView';
import { ServerBackdrop } from './components/ServerBackdrop';

const EduQuestRouter: React.FC = () => {
  const {
    currentPage,
    isAuthReady,
    profile,
    authGateFeature,
    closeAuthGate,
    openAuthPage
  } = useGame();

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-100 via-rose-100 to-sky-100 text-slate-900 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
        <p className="text-sm font-bold text-slate-700">
          Đang khởi tạo thế giới EduQuest...
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-amber-50 text-slate-900 transition-colors">
      {currentPage !== 'welcome' && (
        <ServerBackdrop backgroundId={profile.activeBackground} />
      )}
      <div className="relative z-10">
        <Navbar />
        <main>
          {currentPage === 'welcome' && <WelcomeView />}
          {currentPage === 'auth' && <AuthView />}
          {currentPage === 'home' && <HomeView />}
          {currentPage === 'map' && <WorldMapView />}
          {currentPage === 'world_levels' && <WorldLevelsView />}
          {currentPage === 'quiz' && <QuizView />}
          {currentPage === 'result' && <ResultView />}
          {currentPage === 'mistakes' && <MistakesView />}
          {currentPage === 'analytics' && <AnalyticsView />}
          {currentPage === 'badges' && <BadgesView />}
          {currentPage === 'wardrobe' && <WardrobeView />}
          {currentPage === 'servers' && <ServersView />}
          {currentPage === 'games' && <ArcadeGamesView />}
          {currentPage === 'profile' && <ProfileView />}
          {currentPage === 'settings' && <SettingsView />}
        </main>
      </div>

      {authGateFeature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4"
          onClick={closeAuthGate}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white border-2 border-amber-200 p-6 shadow-2xl space-y-5 text-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-lg text-slate-900">
                    Cần đăng nhập để mở khóa
                  </h2>
                  <p className="text-xs font-semibold text-rose-600">
                    {authGateFeature}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAuthGate}
                aria-label="Đóng"
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Tính năng <span className="font-bold text-slate-900">{authGateFeature}</span> đang được khóa ở Chế độ Khách. Hãy đăng nhập hoặc tạo tài khoản để chơi đầy đủ và lưu tiến trình trên đám mây!
            </p>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={closeAuthGate}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Để sau
              </button>
              <button
                type="button"
                onClick={() => openAuthPage('register')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Đăng ký</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthPage('login')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white text-xs font-bold shadow-md shadow-rose-500/25 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập ngay</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <GameProvider>
        <EduQuestRouter />
      </GameProvider>
    </ErrorBoundary>
  );
}
