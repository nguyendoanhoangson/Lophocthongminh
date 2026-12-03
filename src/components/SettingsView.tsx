import React, { useState } from 'react';
import {
  Settings,
  Palette,
  Volume2,
  Sparkles,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { SERVER_BACKGROUNDS } from '../data/subjectsAndServers';
import { getBackgroundPalette } from '../utils/themePalettes';
import { soundManager } from '../utils/sound';

export const SettingsView: React.FC = () => {
  const { profile, isGuest, updateUserProfile, resetGuestProgress } = useGame();
  const [confirmReset, setConfirmReset] = useState(false);
  const palette = getBackgroundPalette(profile.activeBackground);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12 space-y-6">
      <div className={`rounded-2xl p-5 ${palette.card}`}>
        <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText} mb-1`}>
          Tùy chỉnh trải nghiệm
        </p>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-2.5 text-slate-900">
          <Settings className={`w-7 h-7 ${palette.accentText}`} />
          <span>Cài đặt</span>
        </h1>
      </div>

      <div className={`rounded-2xl divide-y divide-black/10 ${palette.card}`}>
        {/* Background & Palette Picker */}
        <div className="p-5 space-y-3">
          <div className="flex items-start gap-3.5">
            <div className={`w-10 h-10 rounded-xl ${palette.badgeBg} border flex items-center justify-center shrink-0`}>
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-slate-900">Phông nền & Bảng màu giao diện</div>
              <div className={`text-xs ${palette.mutedText} mt-0.5`}>
                Toàn bộ khung thẻ và thanh điều hướng sẽ tự động đổi màu tươi sáng theo nền bạn chọn.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pl-0 sm:pl-13">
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active ? palette.navActive : palette.subCard
                  }`}
                >
                  {bg.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sound Effects Toggle */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-10 h-10 rounded-xl ${palette.badgeBg} border flex items-center justify-center shrink-0`}>
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-slate-900">Hiệu ứng âm thanh</div>
              <div className={`text-xs ${palette.mutedText} mt-0.5`}>
                Phát âm thanh phản hồi nhẹ khi trả lời đúng, sai hoặc hoàn thành màn chơi.
              </div>
            </div>
          </div>

          <button
            onClick={() => updateUserProfile({ soundEnabled: !profile.soundEnabled })}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all shrink-0 ${
              profile.soundEnabled
                ? palette.primaryBtn
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {profile.soundEnabled ? 'Đang bật' : 'Đã tắt'}
          </button>
        </div>

        {/* Reduced Motion Toggle */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-10 h-10 rounded-xl ${palette.badgeBg} border flex items-center justify-center shrink-0`}>
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-slate-900">Giảm chuyển động</div>
              <div className={`text-xs ${palette.mutedText} mt-0.5`}>
                Hạn chế hiệu ứng pháo hoa và chuyển động trang để tập trung hoặc tiết kiệm pin.
              </div>
            </div>
          </div>

          <button
            onClick={() => updateUserProfile({ reducedMotion: !profile.reducedMotion })}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all shrink-0 ${
              profile.reducedMotion
                ? palette.ctaBtn
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {profile.reducedMotion ? 'Đang bật' : 'Đang tắt'}
          </button>
        </div>
      </div>

      {/* Guest Progress Reset */}
      {isGuest && (
        <div className={`rounded-2xl p-5 ${palette.card}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-display font-bold text-sm text-rose-600">
                  Đặt lại tiến trình Chế độ Khách
                </div>
                <div className={`text-xs ${palette.mutedText} mt-0.5`}>
                  Xóa toàn bộ XP, sao, huy hiệu và sổ tay lỗi sai lưu cục bộ trên trình duyệt này.
                </div>
              </div>
            </div>

            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-600 font-bold text-xs cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa tiến trình</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    resetGuestProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-rose-500 text-white font-bold text-xs cursor-pointer"
                >
                  Xác nhận xóa
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-3.5 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
