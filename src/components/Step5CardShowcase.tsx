import React, { useState, useRef } from 'react';
import { Sparkles, Download, Share2, Check, Users, Award, Palette, Smartphone, CreditCard, Image as ImageIcon, Eye, X } from 'lucide-react';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { BusinessCard, PersonaType, StartupItem, BrandingConfig, CardThemeId } from '../types';
import { sound } from '../utils/soundEffects';

interface Step5Props {
  founderName: string;
  schoolOrClass: string;
  persona: PersonaType;
  item: StartupItem;
  branding: BrandingConfig;
  pitch: string;
  onAddToClassroom: (card: BusinessCard) => void;
  onGoToClassroom: () => void;
}

export const Step5CardShowcase: React.FC<Step5Props> = ({
  founderName,
  schoolOrClass,
  persona,
  item,
  branding,
  pitch,
  onAddToClassroom,
  onGoToClassroom
}) => {
  const [cardTheme, setCardTheme] = useState<CardThemeId>('clean-white');
  const [cardFormat, setCardFormat] = useState<'horizontal' | 'vertical'>('horizontal');
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  // Ref for the visible on-screen card
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // High-Resolution Export that captures the live rendered card directly
  const handleDownloadImage = async () => {
    if (!cardContainerRef.current) return;

    setIsDownloading(true);
    sound.playCameraSnap();

    try {
      // 1. Wait a moment for rendering and fonts
      await new Promise((r) => setTimeout(r, 100));

      const dataUrl = await toPng(cardContainerRef.current, {
        cacheBust: true,
        quality: 1.0,
        pixelRatio: 3.0, // Ultra Crisp Retina (300+ DPI)
        style: {
          transform: 'none',
          boxShadow: 'none'
        }
      });

      // Try automatic file download
      const link = document.createElement('a');
      const formatLabel = cardFormat === 'horizontal' ? '가로명함' : '세로포토카드';
      link.download = `${branding.brandName}_${formatLabel}_${founderName || '대표'}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Also set preview image url so mobile users can long-press to save if link.click() was blocked
      setPreviewImageUrl(dataUrl);

      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } catch (err) {
      console.error('Failed to download image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareLink = () => {
    sound.playClick();
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSubmitToClass = () => {
    sound.playFanfare();
    const newCard: BusinessCard = {
      id: `card-${Date.now()}`,
      founderName: founderName || '창업가',
      schoolOrClass: schoolOrClass || '미니유 진로공방',
      persona,
      item,
      branding,
      pitch,
      createdAt: new Date().toISOString(),
      cardTheme,
      votes: { creative: 1, innovation: 1, visual: 1, funny: 0, invest: 1 },
      comments: [
        {
          id: `c-${Date.now()}`,
          author: '미니유 멘토',
          text: `${branding.brandName}의 정식 창업 디지털 명함 등록을 축하합니다! 멋진 활약을 응원해요 🎉`,
          emoji: '👏',
          createdAt: new Date().toISOString()
        }
      ],
      isOriginalUser: true
    };

    onAddToClassroom(newCard);
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  // Clean, High-Contrast Card Theme Palettes
  const getThemeStyles = () => {
    switch (cardTheme) {
      case 'clean-white':
        return {
          wrapper: 'bg-white text-slate-900 border border-slate-200 shadow-xl shadow-slate-200/50',
          topLine: 'bg-indigo-600',
          accent: 'text-indigo-600',
          subText: 'text-slate-500',
          bodyText: 'text-slate-700',
          badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
          footerBorder: 'border-slate-100',
          chipBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
          stampBg: 'bg-slate-50 border-slate-200/80 text-slate-800'
        };
      case 'midnight-black':
        return {
          wrapper: 'bg-slate-950 text-white border border-slate-800 shadow-2xl shadow-black/40',
          topLine: 'bg-gradient-to-r from-indigo-500 to-purple-500',
          accent: 'text-indigo-400',
          subText: 'text-slate-400',
          bodyText: 'text-slate-200',
          badgeBg: 'bg-white/10 text-slate-200 border-white/15',
          footerBorder: 'border-slate-800/80',
          chipBg: 'bg-indigo-950/80 text-indigo-300 border-indigo-800/60',
          stampBg: 'bg-slate-900 border-slate-800 text-slate-200'
        };
      case 'golden-royal':
      case 'champagne-gold':
        return {
          wrapper: 'bg-gradient-to-br from-[#121624] via-[#1a1e2f] to-[#0f121d] text-amber-100 border border-amber-500/30 shadow-2xl shadow-amber-950/30',
          topLine: 'bg-gradient-to-r from-amber-400 to-yellow-300',
          accent: 'text-amber-300',
          subText: 'text-amber-200/70',
          bodyText: 'text-amber-50/90',
          badgeBg: 'bg-amber-400/10 text-amber-200 border-amber-400/30',
          footerBorder: 'border-amber-500/20',
          chipBg: 'bg-amber-950/60 text-amber-300 border-amber-500/30',
          stampBg: 'bg-black/40 border-amber-400/30 text-amber-200'
        };
      case 'cyber-neon':
        return {
          wrapper: 'bg-slate-950 text-cyan-50 border border-cyan-500/40 shadow-2xl shadow-cyan-950/40',
          topLine: 'bg-gradient-to-r from-cyan-400 to-teal-400',
          accent: 'text-cyan-300',
          subText: 'text-cyan-200/70',
          bodyText: 'text-slate-200',
          badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30',
          footerBorder: 'border-cyan-900/60',
          chipBg: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30',
          stampBg: 'bg-slate-900/90 border-cyan-500/30 text-cyan-200'
        };
      case 'cherry-blossom':
      case 'lavender-bloom':
        return {
          wrapper: 'bg-gradient-to-br from-rose-50/70 via-white to-pink-50/50 text-slate-900 border border-rose-200/80 shadow-xl shadow-rose-100/40',
          topLine: 'bg-gradient-to-r from-rose-500 to-pink-500',
          accent: 'text-rose-600',
          subText: 'text-rose-950/60',
          bodyText: 'text-slate-700',
          badgeBg: 'bg-rose-100/70 text-rose-800 border-rose-200',
          footerBorder: 'border-rose-100',
          chipBg: 'bg-rose-50 text-rose-700 border-rose-200',
          stampBg: 'bg-rose-50/80 border-rose-200 text-rose-900'
        };
      case 'galaxy-aurora':
      case 'ocean-blue':
        return {
          wrapper: 'bg-gradient-to-br from-slate-950 via-indigo-950/90 to-slate-900 text-white border border-indigo-500/30 shadow-2xl shadow-indigo-950/40',
          topLine: 'bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400',
          accent: 'text-purple-300',
          subText: 'text-slate-300',
          bodyText: 'text-slate-100',
          badgeBg: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
          footerBorder: 'border-indigo-900/60',
          chipBg: 'bg-purple-950/60 text-purple-300 border-purple-500/30',
          stampBg: 'bg-slate-900/90 border-purple-500/30 text-purple-200'
        };
      case 'emerald-mint':
      case 'fresh-mint':
        return {
          wrapper: 'bg-gradient-to-br from-emerald-50/60 via-white to-teal-50/50 text-slate-900 border border-emerald-200/80 shadow-xl shadow-emerald-100/40',
          topLine: 'bg-gradient-to-r from-emerald-500 to-teal-500',
          accent: 'text-emerald-700',
          subText: 'text-emerald-950/60',
          bodyText: 'text-slate-700',
          badgeBg: 'bg-emerald-100/70 text-emerald-800 border-emerald-200',
          footerBorder: 'border-emerald-100',
          chipBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          stampBg: 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
        };
      default:
        return {
          wrapper: 'bg-white text-slate-900 border border-slate-200 shadow-xl shadow-slate-200/50',
          topLine: 'bg-indigo-600',
          accent: 'text-indigo-600',
          subText: 'text-slate-500',
          bodyText: 'text-slate-700',
          badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
          footerBorder: 'border-slate-100',
          chipBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
          stampBg: 'bg-slate-50 border-slate-200/80 text-slate-800'
        };
    }
  };

  const themeStyle = getThemeStyles();

  const THEMES: { id: CardThemeId; label: string; icon: string }[] = [
    { id: 'clean-white', label: '클린 화이트', icon: '🤍' },
    { id: 'midnight-black', label: '미드나잇 블랙', icon: '🖤' },
    { id: 'golden-royal', label: '로열 골드', icon: '👑' },
    { id: 'cyber-neon', label: '사이버 네온', icon: '⚡' },
    { id: 'cherry-blossom', label: '소프트 로즈', icon: '🌸' },
    { id: 'galaxy-aurora', label: '오로라 나이트', icon: '🌌' },
    { id: 'emerald-mint', label: '에코 민트', icon: '🌿' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>STEP ⑤ 나만의 창업 디지털 명함 완성</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          축하합니다! <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{branding.brandName}</span> 대표 명함 탄생
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          스마트폰 갤러리와 PC 어디서나 100% 동일하게 예쁜 황금비율 명함입니다. 테마와 가로/세로 비율을 선택하고 고화질로 저장해보세요!
        </p>
      </div>

      {/* Control Bar: Theme & Format Toggle */}
      <div className="bg-white p-3 sm:p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
        {/* Format Selection (Horizontal Card vs Vertical Mobile Card) */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 flex-wrap">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-indigo-600" />
            <span>명함 비율 선택:</span>
          </span>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setCardFormat('horizontal');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                cardFormat === 'horizontal'
                  ? 'bg-white text-indigo-700 shadow-xs scale-102'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>가로형 실물 명함 (표준)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setCardFormat('vertical');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                cardFormat === 'vertical'
                  ? 'bg-white text-purple-700 shadow-xs scale-102'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>📱 세로형 포토카드 (폰 저장용)</span>
            </button>
          </div>
        </div>

        {/* Theme Selection */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto pt-0.5">
          <span className="text-xs font-bold text-slate-700 shrink-0 flex items-center gap-1.5 pl-1">
            <Palette className="w-3.5 h-3.5 text-indigo-600" />
            <span>명함 테마:</span>
          </span>
          <div className="flex items-center gap-1.5 pb-1 sm:pb-0">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setCardTheme(t.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  cardTheme === t.id
                    ? 'bg-indigo-600 text-white shadow-xs scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Card Stage (Direct WYSIWYG Rendering) */}
      <div className="flex flex-col items-center justify-center py-4 px-2">
        {/* CARD CONTAINER (This exact element is exported without stretching or offscreen bugs) */}
        {cardFormat === 'horizontal' ? (
          /* 1. HORIZONTAL GOLDEN RATIO CARD (90x52mm standard ratio) */
          <div
            ref={cardContainerRef}
            className={`w-full max-w-[540px] rounded-3xl p-6 sm:p-7 relative overflow-hidden select-none transition-all duration-300 flex flex-col justify-between aspect-[1.75/1] ${themeStyle.wrapper}`}
          >
            {/* Subtle Top Accent Line */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 ${themeStyle.topLine}`} />

            {/* Top Row: Brand Avatar, Title, Badge */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-sm border border-white/30 shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.secondaryColor})`
                  }}
                >
                  {branding.logoEmoji}
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-black tracking-tight leading-tight">
                    {branding.brandName}
                  </h3>
                  <p className={`text-[10px] sm:text-xs font-mono tracking-wider uppercase font-semibold mt-0.5 ${themeStyle.subText}`}>
                    {branding.brandEnglish}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full border inline-block ${themeStyle.badgeBg}`}>
                  {persona.badgeEmoji} {persona.title}
                </span>
                <p className={`text-[10px] font-mono mt-1 ${themeStyle.subText}`}>
                  {schoolOrClass || '미니유 진로공방'}
                </p>
              </div>
            </div>

            {/* Middle Section: Slogan & Pitch */}
            <div className="my-auto py-2 space-y-1.5">
              <p className={`text-xs sm:text-sm font-black italic tracking-tight ${themeStyle.accent}`}>
                "{branding.slogan}"
              </p>
              <p className={`text-xs sm:text-[13px] leading-relaxed font-medium line-clamp-2 ${themeStyle.bodyText}`}>
                {pitch}
              </p>
            </div>

            {/* Bottom Row: Founder & Official Stamp */}
            <div className={`pt-3 border-t ${themeStyle.footerBorder} flex items-center justify-between gap-2`}>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider ${themeStyle.subText}`}>
                    FOUNDER & CEO
                  </span>
                  <span className={`text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded border font-medium ${themeStyle.chipBg}`}>
                    {item.category}
                  </span>
                </div>
                <span className="text-sm sm:text-lg font-black tracking-tight block mt-0.5">
                  {founderName || '대표'} 대표
                </span>
              </div>

              {/* Official Mini-U Verification Badge */}
              <div className={`px-2.5 py-1 rounded-xl border text-right flex items-center gap-1.5 shrink-0 ${themeStyle.stampBg}`}>
                <span className="text-base sm:text-lg">{branding.logoEmoji}</span>
                <div className="text-left">
                  <span className="text-[9px] font-black uppercase tracking-wider block leading-none">MINI-U LAB</span>
                  <span className={`text-[8px] font-medium block leading-tight mt-0.5 ${themeStyle.subText}`}>공식 창업 인증</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 2. VERTICAL MOBILE PHOTO-CARD (3:4 Mobile Gallery / Phone Screen ratio) */
          <div
            ref={cardContainerRef}
            className={`w-full max-w-[380px] rounded-3xl p-6 sm:p-7 relative overflow-hidden select-none transition-all duration-300 flex flex-col justify-between aspect-[3/4] ${themeStyle.wrapper}`}
          >
            {/* Top Accent Line */}
            <div className={`absolute top-0 left-0 right-0 h-2 ${themeStyle.topLine}`} />

            {/* Vertical Header */}
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border ${themeStyle.badgeBg}`}>
                {persona.badgeEmoji} {persona.title}
              </span>
              <span className={`text-[10px] font-mono ${themeStyle.subText}`}>
                {schoolOrClass || '미니유 진로공방'}
              </span>
            </div>

            {/* Vertical Emblem Center */}
            <div className="my-auto py-4 text-center flex flex-col items-center space-y-3">
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-md border-2 border-white/40"
                style={{
                  background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.secondaryColor})`
                }}
              >
                {branding.logoEmoji}
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                  {branding.brandName}
                </h3>
                <p className={`text-xs font-mono tracking-widest uppercase font-bold ${themeStyle.accent}`}>
                  {branding.brandEnglish}
                </p>
              </div>

              <div className="p-3 bg-black/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/10 max-w-[90%] mx-auto">
                <p className={`text-xs sm:text-sm font-bold italic tracking-tight ${themeStyle.accent}`}>
                  "{branding.slogan}"
                </p>
              </div>

              <p className={`text-xs leading-relaxed font-medium px-2 line-clamp-3 ${themeStyle.bodyText}`}>
                {pitch}
              </p>
            </div>

            {/* Vertical Footer */}
            <div className={`pt-3 border-t ${themeStyle.footerBorder} flex items-center justify-between`}>
              <div>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${themeStyle.subText}`}>
                  FOUNDER & CEO · {item.category}
                </span>
                <span className="text-base sm:text-lg font-black tracking-tight">
                  {founderName || '대표'} 대표
                </span>
              </div>

              <div className={`px-2.5 py-1 rounded-xl border text-right flex items-center gap-1.5 ${themeStyle.stampBg}`}>
                <span className="text-base">{branding.logoEmoji}</span>
                <div className="text-left">
                  <span className="text-[9px] font-black uppercase tracking-wider block leading-none">MINI-U</span>
                  <span className={`text-[8px] font-medium block leading-tight mt-0.5 ${themeStyle.subText}`}>VERIFIED</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tip text */}
        <p className="text-[11px] text-slate-400 mt-3 flex items-center gap-1 text-center">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span>보이는 디자인 그대로 300DPI 초고화질 PNG 이미지로 저장됩니다.</span>
        </p>
      </div>

      {/* Action Buttons Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* 1. Download High-Res PNG */}
        <button
          type="button"
          onClick={handleDownloadImage}
          disabled={isDownloading}
          className="flex items-center justify-center gap-2 py-4 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 active:scale-98 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{isDownloading ? '고화질 명함 렌더링 중...' : '📸 스마트폰/PC 고화질 저장 (PNG)'}</span>
        </button>

        {/* 2. Copy Share Link */}
        <button
          type="button"
          onClick={handleShareLink}
          className="flex items-center justify-center gap-2 py-4 px-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs shadow-xs hover:shadow-md transition-all cursor-pointer"
        >
          {isCopied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span>공유 링크 복사 완료!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-purple-600" />
              <span>🔗 명함 공유 링크 복사</span>
            </>
          )}
        </button>

        {/* 3. Submit to Classroom & Exchange */}
        <button
          type="button"
          onClick={handleSubmitToClass}
          disabled={isSubmitted}
          className={`flex items-center justify-center gap-2 py-4 px-4 rounded-2xl text-white font-bold text-xs shadow-lg transition-all cursor-pointer ${
            isSubmitted
              ? 'bg-emerald-600 shadow-emerald-500/20'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-102 shadow-purple-500/25'
          }`}
        >
          {isSubmitted ? (
            <>
              <Check className="w-4 h-4" />
              <span>교실 쇼케이스 등록 완료!</span>
            </>
          ) : (
            <>
              <Users className="w-4 h-4" />
              <span>⑥ 교실 쇼케이스에 등록하기</span>
            </>
          )}
        </button>
      </div>

      {/* Direct link to Showcase Step 6 */}
      <div className="pt-2 flex justify-center">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            if (!isSubmitted) {
              handleSubmitToClass();
            }
            onGoToClassroom();
          }}
          className="px-6 py-3.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs border border-indigo-200 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Award className="w-4 h-4 text-amber-500" />
          <span>반 친구들 명함 구경하고 투표하러 가기 (쇼케이스 홀) →</span>
        </button>
      </div>

      {/* Mobile Photo Preview Modal (Ensures 100% reliable save on mobile webviews & safari) */}
      {previewImageUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full text-center space-y-4 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-500" />
                <span>명함 이미지 생성 완료!</span>
              </span>
              <button
                type="button"
                onClick={() => setPreviewImageUrl(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2 bg-slate-100 rounded-2xl overflow-hidden flex justify-center">
              <img
                src={previewImageUrl}
                alt="창업 디지털 명함"
                className="max-h-[55vh] object-contain rounded-xl shadow-md"
              />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              💡 <b>모바일 팁:</b> 다운로드가 자동으로 시작되지 않는 경우, <b>위 이미지를 길게 터치하여 '사진에 저장'</b>을 눌러주세요!
            </p>

            <button
              type="button"
              onClick={() => setPreviewImageUrl(null)}
              className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-xs"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

