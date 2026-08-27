import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, Palette, Edit3, Type, Shapes, RefreshCw, Check, Wand2, X, HelpCircle, Lightbulb, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonaType, StartupItem, BrandingConfig, BrandNamingOption, ColorPalette } from '../types';
import { sound } from '../utils/soundEffects';

interface Step3Props {
  persona: PersonaType;
  item: StartupItem;
  founderName: string;
  branding: BrandingConfig;
  onChangeBranding: (branding: BrandingConfig) => void;
  onNextStep: () => void;
}

const EMOJI_PRESETS = [
  '✨', '🚀', '🌱', '💡', '🎨', '🔥', '⚡', '🌙', '🎧', '💎',
  '🧁', '🤖', '🤝', '☕', '🌟', '🌈', '🧩', '🎯', '🐾', '🌍',
  '💻', '📚', '🧸', '🎮', '🍩', '🥑', '🏆', '⛺', '🍀', '🪄'
];

const PALETTE_PRESETS: ColorPalette[] = [
  { name: '사이버 네온 & 바이올렛', primary: '#8B5CF6', secondary: '#EC4899', accent: '#3B82F6' },
  { name: '오션 딥 블루 & 시안', primary: '#2563EB', secondary: '#06B6D4', accent: '#10B981' },
  { name: '에코 포레스트 & 민트', primary: '#059669', secondary: '#10B981', accent: '#34D399' },
  { name: '선셋 오렌지 & 골드', primary: '#EA580C', secondary: '#F59E0B', accent: '#FDE047' },
  { name: '미드나잇 로즈 & 골드', primary: '#BE185D', secondary: '#FB7185', accent: '#F59E0B' },
  { name: '모던 퓨어 블랙 & 플래티넘', primary: '#0F172A', secondary: '#64748B', accent: '#E2E8F0' }
];

export const Step3BrandingStudio: React.FC<Step3Props> = ({
  persona,
  item,
  founderName,
  branding,
  onChangeBranding,
  onNextStep
}) => {
  const [namingCandidates, setNamingCandidates] = useState<BrandNamingOption[]>([]);
  const [sloganCandidates, setSloganCandidates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'direct' | 'ai'>('direct');
  
  // Track if user has explicitly typed/edited to prevent AI async overwrite
  const userEditedRef = useRef<boolean>(false);

  // Fetch Branding Options via Gemini AI
  const fetchBrandingData = async () => {
    setIsLoading(true);
    sound.playSparkle();

    try {
      const res = await fetch('/api/gemini/generate-branding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemTitle: item.title,
          itemCategory: item.category,
          itemTarget: item.target,
          personaTitle: persona.title
        })
      });
      const data = await res.json();
      if (data.brandNames && Array.isArray(data.brandNames)) {
        setNamingCandidates(data.brandNames);
        setSloganCandidates(data.slogans || []);

        // Only set defaults if user hasn't edited anything yet and fields are empty
        if (!userEditedRef.current && (!branding.brandName || branding.brandName === '루미나인 (LumiNine)')) {
          const first = data.brandNames[0];
          const firstSlogan = data.slogans?.[0] || '세상을 바꾸는 따뜻한 혁신';
          const firstPalette = data.paletteSuggestions?.[0] || PALETTE_PRESETS[0];

          onChangeBranding({
            ...branding,
            brandName: first.name,
            brandEnglish: first.english,
            meaning: first.meaning,
            slogan: firstSlogan,
            primaryColor: firstPalette.primary,
            secondaryColor: firstPalette.secondary,
            accentColor: firstPalette.accent
          });
        }
      }
    } catch (e) {
      console.error(e);
      // Curated fallbacks
      const fallbackNames: BrandNamingOption[] = [
        { name: '루미나인', english: 'LumiNine', meaning: '빛(Lumi)과 완전함(9)으로 일상을 밝히는 브랜드' },
        { name: '모먼트랩', english: 'MomentLab', meaning: '기억하고 싶은 특별한 순간들을 연구하는 브랜드' },
        { name: '어스웨이브', english: 'EarthWave', meaning: '작은 파동으로 지속가능한 변화를 만드는 브랜드' }
      ];
      setNamingCandidates(fallbackNames);
      setSloganCandidates([
        '작은 아이디어로 일상의 온도를 1도 올립니다',
        '당신의 감성을 세상에 가장 선명하게 표현하는 법',
        '더 스마트하게, 더 따뜻하게, 우리 모두의 내일을 만듭니다'
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrandingData();
  }, [item.title]);

  const handleSelectName = (cand: BrandNamingOption) => {
    userEditedRef.current = true;
    sound.playClick();
    onChangeBranding({
      ...branding,
      brandName: cand.name,
      brandEnglish: cand.english,
      meaning: cand.meaning
    });
  };

  const handleSelectSlogan = (slog: string) => {
    userEditedRef.current = true;
    sound.playClick();
    onChangeBranding({
      ...branding,
      slogan: slog
    });
  };

  const handleSelectPalette = (pal: ColorPalette) => {
    sound.playClick();
    onChangeBranding({
      ...branding,
      primaryColor: pal.primary,
      secondaryColor: pal.secondary,
      accentColor: pal.accent
    });
  };

  const handleSelectEmoji = (emoji: string) => {
    sound.playClick();
    onChangeBranding({
      ...branding,
      logoEmoji: emoji
    });
  };

  const handleDirectChange = (key: keyof BrandingConfig, value: string) => {
    userEditedRef.current = true;
    onChangeBranding({
      ...branding,
      [key]: value
    });
  };

  const applyFounderNameFormula = (suffix: string, englishSuffix: string) => {
    sound.playClick();
    userEditedRef.current = true;
    const base = founderName ? founderName.trim() : '미니';
    const koreanName = `${base}${suffix}`;
    const englishName = `${base.toUpperCase()}${englishSuffix}`;
    
    onChangeBranding({
      ...branding,
      brandName: koreanName,
      brandEnglish: englishName,
      meaning: `${founderName || '대표'}님이 직접 만든 진정성 있는 브랜드`
    });
  };

  const getShapeClasses = () => {
    switch (branding.logoShape) {
      case 'circle': return 'rounded-full';
      case 'square': return 'rounded-3xl';
      case 'shield': return 'rounded-b-3xl rounded-t-xl';
      case 'hexagon': return 'rounded-2xl rotate-3';
      case 'diamond': return 'rounded-3xl rotate-45';
      case 'star': return 'rounded-3xl';
      default: return 'rounded-2xl';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold">
          <Palette className="w-3.5 h-3.5 text-indigo-500" />
          <span>STEP ③ 브랜드 네이밍 & 로고 생성</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          나만의 <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">브랜드 네임 & 로고</span> 디자인
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          AI 추천 후보에서 고르거나, 내가 원하는 브랜드명·영문명·슬로건을 직접 자유롭게 입력하세요!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Naming & Customization Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Direct Input & AI Suggestion Container */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
            
            {/* Mode Switch Tabs */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100/80 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('direct');
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'direct'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>✍️ 직접 입력하기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('ai');
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'ai'
                      ? 'bg-white text-purple-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>✨ AI 추천 후보</span>
                </button>
              </div>

              {activeTab === 'ai' && (
                <button
                  type="button"
                  onClick={fetchBrandingData}
                  disabled={isLoading}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-colors"
                >
                  <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>새로고침</span>
                </button>
              )}
            </div>

            {/* AI Recommendations View */}
            {activeTab === 'ai' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">마음에 드는 후보를 터치하면 바로 적용됩니다:</span>
                </div>

                <div className="space-y-2">
                  {namingCandidates.map((cand, i) => {
                    const isSelected = branding.brandName === cand.name;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectName(cand)}
                        className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-400/20'
                            : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-black text-slate-900">{cand.name}</span>
                            <span className="text-xs font-mono text-indigo-600 font-bold">({cand.english})</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-snug">{cand.meaning}</p>
                        </div>
                        {isSelected ? (
                          <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs shrink-0 mt-0.5 shadow-xs">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold text-indigo-600 px-2 py-1 bg-white rounded-lg border border-indigo-100 shrink-0">
                            선택
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Slogan Suggestions from AI */}
                {sloganCandidates.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                      <span>추천 슬로건 터치하여 적용하기:</span>
                    </span>
                    <div className="space-y-1.5">
                      {sloganCandidates.map((slog, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSelectSlogan(slog)}
                          className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                            branding.slogan === slog
                              ? 'bg-purple-50 text-purple-900 border-purple-400 font-bold ring-1 ring-purple-400'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                          }`}
                        >
                          "{slog}"
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* DIRECT INPUT FIELDS (Always visible & fully responsive) */}
            <div className="space-y-4 pt-1">
              {activeTab === 'direct' && (
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>빠른 이름 완성 공식:</span>
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => applyFounderNameFormula('랩', 'LAB')}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/60 transition-colors"
                    >
                      + {founderName || '대표'}랩
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFounderNameFormula('공방', 'STUDIO')}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200/60 transition-colors"
                    >
                      + {founderName || '대표'}공방
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFounderNameFormula('팩토리', 'FACTORY')}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200/60 transition-colors"
                    >
                      + {founderName || '대표'}팩토리
                    </button>
                  </div>
                </div>
              )}

              {/* 1. 한글 브랜드명 */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  한글 브랜드명 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                    placeholder="예: 루미랩, 별별공방, 에코웨이브"
                    value={branding.brandName || ''}
                    onChange={(e) => handleDirectChange('brandName', e.target.value)}
                    className="w-full py-3.5 px-4 pr-10 text-base sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  {branding.brandName && (
                    <button
                      type="button"
                      onClick={() => handleDirectChange('brandName', '')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
                      title="지우기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 2. 영문 브랜드명 */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  영문 브랜드명 (로고 및 슬로건 표기용) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                    placeholder="예: LumiLab, ByulStudio, EcoWave"
                    value={branding.brandEnglish || ''}
                    onChange={(e) => handleDirectChange('brandEnglish', e.target.value)}
                    className="w-full py-3.5 px-4 pr-10 text-base sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl font-mono font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  {branding.brandEnglish && (
                    <button
                      type="button"
                      onClick={() => handleDirectChange('brandEnglish', '')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
                      title="지우기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 3. 브랜드 슬로건 */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  브랜드 슬로건 (한 줄 캐치프레이즈) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                    placeholder="예: 일상의 온도를 1도 올리는 따뜻한 아이디어"
                    value={branding.slogan || ''}
                    onChange={(e) => handleDirectChange('slogan', e.target.value)}
                    className="w-full py-3.5 px-4 pr-10 text-base sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-slate-400"
                  />
                  {branding.slogan && (
                    <button
                      type="button"
                      onClick={() => handleDirectChange('slogan', '')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
                      title="지우기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 4. 브랜드 의미 / 핵심 가치 (선택) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  브랜드 의미 & 스토리 (어떤 가치를 담고 있나요?)
                </label>
                <input
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  placeholder="예: 빛처럼 밝고 따뜻한 감성으로 세상을 긍정적으로 변화시킵니다"
                  value={branding.meaning || ''}
                  onChange={(e) => handleDirectChange('meaning', e.target.value)}
                  className="w-full py-3.5 px-4 text-base sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>

            </div>
          </div>

          {/* 2. Logo Symbol & Emblem Controls */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Shapes className="w-4 h-4 text-pink-600" />
              로고 심볼 이모지 & 엠블럼 형태
            </h3>

            {/* Emoji Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">대표 심볼 이모지 선택:</span>
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                  현재: {branding.logoEmoji}
                </span>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 p-2 bg-slate-50 rounded-2xl border border-slate-200 max-h-36 overflow-y-auto">
                {EMOJI_PRESETS.map((em, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectEmoji(em)}
                    className={`h-11 sm:h-10 rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer ${
                      branding.logoEmoji === em
                        ? 'bg-indigo-600 text-white scale-110 shadow-md ring-2 ring-indigo-400'
                        : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200/60'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            {/* Emblem Shape Selection */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700">엠블럼 외곽 프레임 모양:</span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[
                  { id: 'circle', label: '원형' },
                  { id: 'square', label: '라운드' },
                  { id: 'shield', label: '방패형' },
                  { id: 'hexagon', label: '헥사곤' },
                  { id: 'diamond', label: '다이아' },
                  { id: 'star', label: '스타' }
                ].map((sh) => (
                  <button
                    key={sh.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onChangeBranding({ ...branding, logoShape: sh.id as any });
                    }}
                    className={`py-3 px-2 text-center rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      branding.logoShape === sh.id
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-black shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {sh.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette Selector */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700">브랜드 시그니처 컬러 테마:</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PALETTE_PRESETS.map((pal, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectPalette(pal)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      branding.primaryColor === pal.primary
                        ? 'border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-400/20'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-800 truncate pr-1">
                      {pal.name.split(' ')[0]}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="w-4 h-4 rounded-full shadow-xs" style={{ backgroundColor: pal.primary }} />
                      <span className="w-4 h-4 rounded-full shadow-xs" style={{ backgroundColor: pal.secondary }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right 5 Columns: Live Brand Emblem Preview Board */}
        <div className="lg:col-span-5 space-y-4">
          <div className="sticky top-20 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6 text-center overflow-hidden relative">
            {/* Background ambient lighting */}
            <div
              className="absolute -top-20 -left-20 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none transition-all duration-700"
              style={{ backgroundColor: branding.primaryColor }}
            />
            <div
              className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none transition-all duration-700"
              style={{ backgroundColor: branding.secondaryColor }}
            />

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono text-purple-300 backdrop-blur-xs border border-white/10">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>LIVE EMBLEM PREVIEW</span>
            </div>

            {/* Central Emblem Badge Display */}
            <div className="py-2 flex justify-center">
              <div
                className={`w-32 h-32 sm:w-36 sm:h-36 ${getShapeClasses()} flex items-center justify-center text-6xl shadow-2xl transition-all duration-300 relative border-2 border-white/40`}
                style={{
                  background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.secondaryColor})`,
                  boxShadow: `0 20px 35px -10px ${branding.primaryColor}80`
                }}
              >
                {/* Glow ring */}
                <div className="absolute inset-2 border border-white/30 rounded-[inherit] pointer-events-none" />
                <span className="drop-shadow-lg scale-110 select-none">{branding.logoEmoji}</span>
              </div>
            </div>

            {/* Brand Title & Typography */}
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white break-keep">
                {branding.brandName || '브랜드명을 입력하세요'}
              </h3>
              <p className="text-xs font-mono tracking-widest text-indigo-300 uppercase font-semibold">
                {branding.brandEnglish || 'ENGLISH BRAND NAME'}
              </p>
            </div>

            {/* Slogan */}
            <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 text-xs italic text-slate-200 break-keep">
              "{branding.slogan || '대표님의 멋진 슬로건을 입력해주세요'}"
            </div>

            {/* Founder Signature Info */}
            <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
              <span>대표: <strong className="text-slate-200">{founderName || '대표'}</strong></span>
              <span>MINI-U VERIFIED</span>
            </div>
          </div>

          {/* Action to Step 4 */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              confetti({ particleCount: 50, spread: 60 });
              onNextStep();
            }}
            className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 active:scale-98 transition-all cursor-pointer"
          >
            <span>이 브랜드로 10초 미니 피칭 만들기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

