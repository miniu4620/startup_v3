import React, { useState } from 'react';
import { Shield, Lock, X, KeyRound, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { sound } from '../utils/soundEffects';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMsg('비밀번호를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      // Call server verify API
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        sound.playFanfare();
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('miniu_admin_session', data.token || 'active');
        }
        setPassword('');
        onLoginSuccess();
      } else {
        sound.playClick();
        setErrorMsg(data.message || '비밀번호가 올바르지 않습니다.');
      }
    } catch {
      // Fallback verification if server request fails
      if (password === '0410') {
        sound.playFanfare();
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('miniu_admin_session', 'active');
        }
        setPassword('');
        onLoginSuccess();
      } else {
        sound.playClick();
        setErrorMsg('비밀번호가 일치하지 않습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 text-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-7 border border-slate-800 relative">
        {/* Close Button */}
        <button
          onClick={() => {
            sound.playClick();
            setPassword('');
            setErrorMsg('');
            onClose();
          }}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto shadow-lg shadow-purple-500/20 text-white">
            <Shield className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">관리자 인증</h3>
          <p className="text-xs text-slate-400">
            교실 쇼케이스 명함 및 댓글 삭제 권한을 위한 관리자 보안 인증입니다.
          </p>
        </div>

        {/* Password Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-indigo-400" />
              <span>관리자 비밀번호</span>
            </label>
            <div className="relative">
              <input
                type="password"
                maxLength={20}
                placeholder="비밀번호 입력"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                autoFocus
                className="w-full px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent tracking-widest text-center font-mono"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setPassword('');
                setErrorMsg('');
                onClose();
              }}
              className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isLoading || !password.trim()}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <span>확인 중...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>관리자 접속</span>
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-800/80 text-center">
          <span className="text-[11px] text-slate-500">
            🔒 권한을 부여받은 선생님/운영자만 접근할 수 있습니다.
          </span>
        </div>
      </div>
    </div>
  );
};
