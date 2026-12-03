import React, { useState, useEffect, useRef } from 'react';
import {
  LogIn,
  UserPlus,
  KeyRound,
  Mail,
  Lock,
  User,
  Play,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { firebaseProjectId } from '../firebase/config';
import { ExplorerAvatar } from './ExplorerAvatar';
import { CharacterGender } from '../types/game';
import { soundManager } from '../utils/sound';

type AuthTab = 'login' | 'register' | 'reset';

interface ParsedAuthError {
  message: string;
  isEmailProviderDisabled?: boolean;
}

export const AuthView: React.FC = () => {
  const {
    authTab,
    profile,
    draftExplorerName,
    draftCharacterGender,
    setDraftExplorerName,
    setDraftCharacterGender,
    loginWithGoogle,
    loginWithEmail,
    registerWithEmail,
    sendResetPassword,
    continueAsGuest,
    navigateTo
  } = useGame();

  const [tab, setTab] = useState<AuthTab>(authTab);

  useEffect(() => {
    setTab(authTab);
    setAuthError(null);
    setSuccessMsg(null);
  }, [authTab]);

  const didInitDraftRef = useRef(false);
  useEffect(() => {
    if (didInitDraftRef.current) return;
    didInitDraftRef.current = true;
    if (
      !draftExplorerName &&
      profile.displayName &&
      profile.displayName !== 'Nhà Thám Hiểm Nhí' &&
      profile.displayName !== 'Nhà Thám Hiểm Trẻ'
    ) {
      setDraftExplorerName(profile.displayName);
    }
  }, [draftExplorerName, profile.displayName, setDraftExplorerName]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<ParsedAuthError | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const firebaseProvidersUrl = `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/providers`;

  const formatAuthError = (err: unknown): ParsedAuthError => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code || '')
        : '';
    const msg = err instanceof Error ? err.message : String(err);
    const combined = `${code} ${msg}`;

    if (
      combined.includes('auth/operation-not-allowed') ||
      combined.includes('PASSWORD_LOGIN_DISABLED') ||
      combined.includes('OPERATION_NOT_ALLOWED') ||
      combined.includes('auth/admin-restricted-operation')
    ) {
      return {
        message: `Phương thức Email/Mật khẩu hiện vẫn đang tắt trên dự án Firebase "${firebaseProjectId}". Nếu bạn đã bật ở dự án khác, hãy cung cấp Project ID đó hoặc bật Email/Password + bấm Save trong Firebase Console của "${firebaseProjectId}".`,
        isEmailProviderDisabled: true
      };
    }
    if (combined.includes('auth/invalid-credential') || combined.includes('auth/wrong-password')) {
      return { message: 'Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.' };
    }
    if (combined.includes('auth/user-not-found')) {
      return { message: 'Không tìm thấy tài khoản với địa chỉ email này.' };
    }
    if (combined.includes('auth/email-already-in-use')) {
      return { message: 'Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập.' };
    }
    if (combined.includes('auth/invalid-email')) {
      return { message: 'Địa chỉ email không hợp lệ. Vui lòng kiểm tra lại.' };
    }
    if (combined.includes('auth/weak-password')) {
      return { message: 'Mật khẩu cần có ít nhất 6 ký tự.' };
    }
    if (combined.includes('auth/popup-blocked')) {
      return { message: 'Trình duyệt đang chặn cửa sổ đăng nhập Google. Vui lòng cho phép popup rồi thử lại.' };
    }
    if (
      combined.includes('auth/popup-closed-by-user') ||
      combined.includes('auth/cancelled-popup-request')
    ) {
      return { message: 'Cửa sổ đăng nhập Google đã bị đóng trước khi hoàn tất.' };
    }
    if (combined.includes('auth/unauthorized-domain')) {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      return {
        message: `Tên miền hiện tại (${host}) chưa được thêm vào Authorized domains trong Firebase Console của dự án "${firebaseProjectId}".`
      };
    }
    if (combined.includes('auth/too-many-requests')) {
      return { message: 'Bạn đã thử quá nhiều lần. Vui lòng đợi vài phút rồi thử lại.' };
    }
    if (combined.includes('auth/network-request-failed')) {
      return { message: 'Lỗi kết nối mạng tới máy chủ xác thực. Vui lòng kiểm tra Internet và thử lại.' };
    }
    return { message: `Không thể xác thực: ${msg}` };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSuccessMsg(null);
    setLoading(true);

    const authOptions = {
      displayName: draftExplorerName.trim() || undefined,
      characterGender: draftCharacterGender
    };

    try {
      if (tab === 'login') {
        await loginWithEmail(email, password, authOptions);
        navigateTo('home');
      } else if (tab === 'register') {
        if (!draftExplorerName.trim()) {
          setAuthError({ message: 'Vui lòng nhập tên nhân vật của nhà thám hiểm.' });
          setLoading(false);
          return;
        }
        await registerWithEmail(draftExplorerName, email, password, authOptions);
        navigateTo('home');
      } else if (tab === 'reset') {
        await sendResetPassword(email);
        setSuccessMsg(
          'Đã gửi liên kết đặt lại mật khẩu tới email của bạn. Vui lòng kiểm tra hộp thư.'
        );
      }
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      await loginWithGoogle({
        displayName: draftExplorerName.trim() || undefined,
        characterGender: draftCharacterGender
      });
      navigateTo('home');
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCharacterGender = (gender: CharacterGender) => {
    soundManager.playClick();
    setDraftCharacterGender(gender);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-gradient-to-br from-amber-200 via-pink-200 to-cyan-200">
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-300/50 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-pink-400/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-violet-400/35 blur-3xl" />

      <div className="relative z-10 max-w-md w-full bg-white/95 backdrop-blur-md border-2 border-white rounded-3xl shadow-2xl shadow-rose-500/15 overflow-hidden text-slate-900">
        <div className="h-2 w-full bg-gradient-to-r from-amber-400 via-rose-500 via-violet-500 to-cyan-400" />
        <div className="p-6 sm:p-8">
        <button
          onClick={() => navigateTo('welcome')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-500 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay lại trang giới thiệu</span>
        </button>

        <div className="mb-5">
          <h1 className="font-display font-extrabold text-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent mb-1">
            {tab === 'login' && 'Đăng nhập trạm thám hiểm'}
            {tab === 'register' && 'Đăng ký nhà thám hiểm mới'}
            {tab === 'reset' && 'Khôi phục mật khẩu'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Đồng bộ tiến trình học tập, sao, huy hiệu và sổ tay lỗi sai trên đám mây.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-amber-50 border border-amber-200/80 mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setAuthError(null);
              setSuccessMsg(null);
            }}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              tab === 'login'
                ? 'bg-gradient-to-r from-cyan-400 to-teal-500 text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setAuthError(null);
              setSuccessMsg(null);
            }}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              tab === 'register'
                ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Đăng ký
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('reset');
              setAuthError(null);
              setSuccessMsg(null);
            }}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              tab === 'reset'
                ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Quên MK
          </button>
        </div>

        {/* Preserved Character Name + Female/Male Character Picker for Login & Register */}
        {tab !== 'reset' && (
          <div className="mb-5 p-4 rounded-2xl bg-gradient-to-br from-amber-50/90 via-rose-50/70 to-sky-50/80 border border-amber-200/80 space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Tên nhân vật {tab === 'register' && <span className="text-rose-500">*</span>}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-rose-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  maxLength={60}
                  value={draftExplorerName}
                  onChange={(e) => setDraftExplorerName(e.target.value)}
                  placeholder="Ví dụ: Bé Bông, Minh Khoa..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-amber-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-800 mb-2">
                Chọn nhân vật của bạn
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectCharacterGender('girl')}
                  className={`p-2.5 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                    draftCharacterGender === 'girl'
                      ? 'bg-pink-50 border-pink-500 ring-2 ring-pink-300/60 shadow-sm'
                      : 'bg-white border-amber-200/80 hover:border-pink-300'
                  }`}
                >
                  <div className="shrink-0">
                    <ExplorerAvatar
                      gender="girl"
                      hat={profile.wardrobeHat}
                      outfit={profile.wardrobeOutfit}
                      accessory={profile.wardrobeAccessory}
                      hairColor={profile.wardrobeHairColor}
                      size="sm"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                      <span>Nữ</span>
                      {draftCharacterGender === 'girl' && (
                        <Sparkles className="w-3 h-3 text-pink-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">Bé Vy</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectCharacterGender('boy')}
                  className={`p-2.5 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                    draftCharacterGender === 'boy'
                      ? 'bg-cyan-50 border-cyan-500 ring-2 ring-cyan-300/60 shadow-sm'
                      : 'bg-white border-amber-200/80 hover:border-cyan-300'
                  }`}
                >
                  <div className="shrink-0">
                    <ExplorerAvatar
                      gender="boy"
                      hat={profile.wardrobeHat}
                      outfit={profile.wardrobeOutfit}
                      accessory={profile.wardrobeAccessory}
                      hairColor={profile.wardrobeHairColor}
                      size="sm"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                      <span>Nam</span>
                      {draftCharacterGender === 'boy' && (
                        <Sparkles className="w-3 h-3 text-cyan-600 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">Bé Minh</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Google Sign-In Primary CTA */}
        {tab !== 'reset' && (
          <div className="mb-5">
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-violet-500/25 hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 15.25 5 12c0-3.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                />
              </svg>
              <span>{loading ? 'Đang kết nối Google...' : 'Đăng nhập nhanh với Google'}</span>
            </button>

            <div className="relative my-5 flex items-center justify-center">
              <div className="border-t border-amber-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0">
                hoặc dùng Email / Mật khẩu
              </span>
              <div className="border-t border-amber-200 w-full" />
            </div>
          </div>
        )}

        {authError && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs space-y-2.5 leading-relaxed">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{authError.message}</span>
            </div>
            {authError.isEmailProviderDisabled && (
              <div className="flex flex-wrap items-center gap-2 pl-6">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGoogleSignIn}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-bold text-[11px] transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Đăng nhập bằng Google ngay</span>
                </button>
                <a
                  href={firebaseProvidersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-700 hover:bg-rose-100 font-bold text-[11px] transition-colors"
                >
                  <span>Mở Firebase Console</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs flex items-start gap-2.5 leading-relaxed">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Địa chỉ Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-sky-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hocsinh@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-sm text-slate-900 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          {tab !== 'reset' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-violet-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-sm text-slate-900 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-105 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-rose-500/25 transition-all disabled:opacity-50 cursor-pointer"
          >
            {tab === 'login' && (
              <>
                <LogIn className="w-4 h-4" />
                <span>{loading ? 'Đang đăng nhập...' : 'Đăng nhập bằng Email'}</span>
              </>
            )}
            {tab === 'register' && (
              <>
                <UserPlus className="w-4 h-4" />
                <span>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản mới'}</span>
              </>
            )}
            {tab === 'reset' && (
              <>
                <KeyRound className="w-4 h-4" />
                <span>{loading ? 'Đang gửi...' : 'Gửi email đặt lại mật khẩu'}</span>
              </>
            )}
          </button>
        </form>

        {/* Guest Play Fallback */}
        <div className="mt-6 pt-5 border-t border-amber-100 text-center">
          <button
            type="button"
            onClick={continueAsGuest}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-100 to-cyan-100 hover:brightness-95 text-teal-800 text-xs font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-teal-600 fill-current" />
            <span>Tiếp tục với Chế độ Khách (Lưu trực tiếp trên trình duyệt)</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};
