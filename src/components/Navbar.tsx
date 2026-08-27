import React from 'react';
import { Sparkles, Volume2, VolumeX, Users, RotateCcw, Shield } from 'lucide-react';
import { sound } from '../utils/soundEffects';

interface NavbarProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
  onReset: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const STEPS = [
  { id: 1, label: '① 성향 진단', sub: '유형 카드' },
  { id: 2, label: '② 아이템 가챠', sub: '브레인스토밍' },
  { id: 3, label: '③ 브랜드 & 로고', sub: '네이밍' },
  { id: 4, label: '④ 한 줄 피칭', sub: '10초 스피치' },
  { id: 5, label: '⑤ 창업 명함', sub: '3D 완성' },
  { id: 6, label: '⑥ 교실 쇼케이스', sub: '교환 & 투표' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentStep,
  onSelectStep,
  onOpenAdmin,
  isAdmin,
  onReset,
  soundEnabled,
  onToggleSound
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              sound.playClick();
              onSelectStep(1);
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  미니유공방
                </span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">진로체험 AI</span>
              </div>
              <h1 className="text-base sm:text-lg font-black text-slate-900 leading-tight tracking-tight">
                나의 <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">퍼스널 브랜드</span> 창업
              </h1>
            </div>
          </button>
        </div>

        {/* Step Navigation Pill Indicator (Desktop & Tablet) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
          {STEPS.map((step) => {
            const isActive = currentStep === step.id;
            const isDone = currentStep > step.id;
            return (
              <button
                key={step.id}
                onClick={() => {
                  sound.playClick();
                  onSelectStep(step.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-indigo-700 shadow-xs border border-indigo-100 scale-102'
                    : isDone
                    ? 'text-slate-700 hover:text-indigo-600 hover:bg-white/50'
                    : 'text-slate-600 hover:text-slate-700'
                }`}
              >
                <span>{step.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Top Right Action Controls */}
        <div className="flex items-center gap-2">
          {/* Admin Management Dashboard Button */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenAdmin();
            }}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              isAdmin
                ? 'bg-rose-500 text-white shadow-xs hover:bg-rose-600'
                : 'text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-slate-900'
            }`}
            title={isAdmin ? '관리자 대시보드 (활성화됨)' : '관리자 로그인 (비밀번호: 0410)'}
          >
            <Shield className={`w-4 h-4 ${isAdmin ? 'text-white' : 'text-rose-500'}`} />
            <span className="hidden sm:inline">{isAdmin ? '관리자 모드' : '관리자'}</span>
          </button>

          {/* Classroom Showcase Shortcut */}
          <button
            onClick={() => {
              sound.playClick();
              onSelectStep(6);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-colors ${
              currentStep === 6
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-700 bg-slate-100 hover:bg-slate-200'
            }`}
            title="친구들 명함 갤러리 & 투표장"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">쇼케이스</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
            }}
            className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors"
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            aria-label="효과음 토글"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-indigo-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Reset / Restart */}
          <button
            onClick={() => {
              if (window.confirm('처음부터 다시 시작하시겠습니까? (진행 중인 내용이 초기화됩니다)')) {
                sound.playClick();
                onReset();
              }
            }}
            className="p-2 text-slate-400 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-xl transition-colors"
            title="처음부터 다시하기"
            aria-label="초기화"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Step Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-2 bg-slate-50 border-t border-slate-200 overflow-x-auto gap-1">
        {STEPS.map((step) => {
          const isActive = currentStep === step.id;
          return (
            <button
              key={step.id}
              onClick={() => {
                sound.playClick();
                onSelectStep(step.id);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {step.label.split(' ')[0]}
            </button>
          );
        })}
      </div>
    </header>
  );
};
