import React, { useState } from 'react';
import {
  Server,
  Plus,
  Play,
  CheckCircle2,
  Image as ImageIcon,
  Palette,
  X
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import {
  SUBJECTS,
  SERVER_BACKGROUNDS,
  EXTRA_SUBJECT_WORLDS
} from '../data/subjectsAndServers';
import { BackgroundThemeId, SubjectId } from '../types/game';
import { soundManager } from '../utils/sound';
import { getBackgroundPalette } from '../utils/themePalettes';

export const ServersView: React.FC = () => {
  const {
    profile,
    allServers,
    addCustomServer,
    selectServerRoom,
    updateUserProfile,
    navigateTo,
    startLevelQuiz
  } = useGame();

  const [newServerName, setNewServerName] = useState('');
  const [newSubject, setNewSubject] = useState<SubjectId>(profile.activeSubject);
  const [newBg, setNewBg] = useState<BackgroundThemeId>(profile.activeBackground);
  const [createdNotice, setCreatedNotice] = useState(false);
  const [isBgPickerOpen, setIsBgPickerOpen] = useState(false);
  const palette = getBackgroundPalette(profile.activeBackground);
  const currentBgMeta =
    SERVER_BACKGROUNDS.find((b) => b.id === profile.activeBackground) || SERVER_BACKGROUNDS[0];

  const handleCreateServer = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjectMeta = SUBJECTS.find((s) => s.id === newSubject);
    const bgMeta = SERVER_BACKGROUNDS.find((b) => b.id === newBg);
    const fallbackName = `${bgMeta?.badgeText || 'Server'} · ${subjectMeta?.shortName || 'Học tập'}`;
    await addCustomServer(newServerName.trim() || fallbackName, newSubject, newBg);
    setNewServerName('');
    setCreatedNotice(true);
    setTimeout(() => setCreatedNotice(false), 3000);
  };

  const handlePlaySubject = (subjectId: SubjectId) => {
    if (subjectId === 'science') {
      navigateTo('map');
    } else {
      const worlds = EXTRA_SUBJECT_WORLDS[subjectId];
      if (worlds && worlds.length > 0) {
        startLevelQuiz(worlds[0].startLevelId);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-8">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 rounded-2xl p-5 ${palette.card}`}>
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
            Phòng phiêu lưu đa môn học & đa phông nền
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 text-slate-900">
            <Server className={`w-7 h-7 ${palette.accentText}`} />
            <span>Chọn Môn Học & Máy Chủ (Server)</span>
          </h1>
          <p className={`text-xs sm:text-sm ${palette.mutedText} mt-1`}>
            Đang ở:{' '}
            <span className="font-bold text-slate-900">
              {profile.activeServerName}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setIsBgPickerOpen(true);
            }}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl ${palette.ctaBtn} hover:brightness-105 font-display font-bold text-sm shadow-md transition-all cursor-pointer whitespace-nowrap`}
          >
            <Palette className="w-4 h-4" />
            <span>Đổi Phông Nền ({currentBgMeta.name})</span>
          </button>

          <button
            onClick={() => handlePlaySubject(profile.activeSubject)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl ${palette.primaryBtn} hover:brightness-105 font-display font-bold text-sm transition-all cursor-pointer whitespace-nowrap`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Vào chơi môn đang chọn ngay</span>
          </button>
        </div>
      </div>

      {/* Background Scenes Gallery */}
      <div className={`rounded-2xl p-6 space-y-4 ${palette.card}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg flex items-center gap-2 text-slate-900">
            <ImageIcon className={`w-5 h-5 ${palette.accentText}`} />
            <span>Kho Phông nền Thế giới ({SERVER_BACKGROUNDS.length} phong cách)</span>
          </h2>
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setIsBgPickerOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ${palette.ctaBtn} text-xs font-bold shadow-sm cursor-pointer`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Mở bảng chọn nhanh</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {SERVER_BACKGROUNDS.map((bg) => {
            const active = profile.activeBackground === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  updateUserProfile({ activeBackground: bg.id });
                }}
                className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all h-36 flex flex-col justify-end p-4 cursor-pointer ${
                  active
                    ? 'border-amber-400 ring-4 ring-amber-400/35 shadow-lg'
                    : 'border-white/70 hover:border-amber-300 shadow-sm'
                }`}
              >
                {bg.imageUrl ? (
                  <img
                    src={bg.imageUrl}
                    alt={bg.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${bg.gradientClass}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

                <div className="relative z-10 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base drop-shadow-sm">{bg.name}</span>
                    {active && (
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${palette.navActive}`}>
                        Đang dùng
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/90 mt-0.5">{bg.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 3: Create New Custom Server + Server Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleCreateServer}
          className={`lg:col-span-5 rounded-2xl p-6 space-y-4 ${palette.card}`}
        >
          <h2 className="font-display font-bold text-lg flex items-center gap-2 text-slate-900">
            <Plus className={`w-5 h-5 ${palette.accentText}`} />
            <span>Tạo Server Phiêu Lưu Mới</span>
          </h2>
          <p className={`text-xs ${palette.mutedText}`}>
            Tạo phòng chơi riêng theo môn học và phông nền bạn yêu thích.
          </p>

          <div>
            <label className="block text-xs font-bold mb-1.5 text-slate-800">Tên Server</label>
            <input
              type="text"
              maxLength={60}
              value={newServerName}
              onChange={(e) => setNewServerName(e.target.value)}
              placeholder="Ví dụ: Đảo Biển Xanh · Toán Lớp 7"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-800">Môn học</label>
              <select
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value as SubjectId)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-amber-400"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5 text-slate-800">Phông nền</label>
              <select
                value={newBg}
                onChange={(e) => setNewBg(e.target.value as BackgroundThemeId)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border-2 border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-amber-400"
              >
                {SERVER_BACKGROUNDS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full py-3 px-4 rounded-xl ${palette.primaryBtn} hover:brightness-105 font-bold text-sm transition-all cursor-pointer`}
          >
            Tạo & Chuyển sang Server này
          </button>

          {createdNotice && (
            <div className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Đã tạo Server mới và kích hoạt thành công!</span>
            </div>
          )}
        </form>

        {/* Server Room Directory */}
        <div className={`lg:col-span-7 rounded-2xl p-6 space-y-4 ${palette.card}`}>
          <h2 className="font-display font-bold text-lg text-slate-900">Danh sách Server có sẵn</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allServers.map((room) => {
              const sub = SUBJECTS.find((s) => s.id === room.subjectId);
              const bg = SERVER_BACKGROUNDS.find((b) => b.id === room.backgroundId);
              const isCurrent =
                profile.activeSubject === room.subjectId &&
                profile.activeBackground === room.backgroundId &&
                profile.activeServerName === room.name;

              return (
                <div
                  key={room.id}
                  className={`p-4 rounded-xl flex flex-col justify-between gap-3 transition-all ${
                    isCurrent
                      ? palette.doneSubCard
                      : palette.subCard
                  }`}
                >
                  <div>
                    <div className={`flex items-center justify-between gap-2 text-[11px] font-semibold ${palette.mutedText} mb-1`}>
                      <span>{sub?.shortName}</span>
                      <span>·</span>
                      <span>{bg?.name}</span>
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900">
                      {room.name}
                    </h3>
                    <p className={`text-xs ${palette.mutedText} mt-0.5`}>
                      {room.playersOnlineLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await selectServerRoom(room);
                        handlePlaySubject(room.subjectId);
                      }}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isCurrent ? palette.primaryBtn : palette.ctaBtn
                      }`}
                    >
                      {isCurrent ? 'Chơi tiếp' : 'Vào Server & Chơi'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Dedicated Background Picker Modal */}
      {isBgPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4"
          onClick={() => setIsBgPickerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 space-y-5 ${palette.card}`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl text-slate-900 flex items-center gap-2">
                  <Palette className={`w-5 h-5 ${palette.accentText}`} />
                  <span>Chọn Phông Nền Thế Giới ({SERVER_BACKGROUNDS.length} mẫu)</span>
                </h2>
                <p className={`text-xs ${palette.mutedText} mt-0.5`}>
                  Toàn bộ giao diện trò chơi sẽ đổi sắc màu rực rỡ theo phông nền bạn chọn.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBgPickerOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {SERVER_BACKGROUNDS.map((bg) => {
                const active = profile.activeBackground === bg.id;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      updateUserProfile({ activeBackground: bg.id });
                      setIsBgPickerOpen(false);
                    }}
                    className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all h-32 flex flex-col justify-end p-4 cursor-pointer ${
                      active
                        ? 'border-amber-400 ring-4 ring-amber-400/35 shadow-lg'
                        : 'border-white/70 hover:border-amber-300 shadow-sm'
                    }`}
                  >
                    {bg.imageUrl ? (
                      <img
                        src={bg.imageUrl}
                        alt={bg.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${bg.gradientClass}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

                    <div className="relative z-10 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm drop-shadow-sm">{bg.name}</span>
                        {active && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${palette.navActive}`}>
                            Đang dùng
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-white/90 mt-0.5 line-clamp-1">{bg.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
