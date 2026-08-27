import React, { useState, useEffect } from 'react';
import { Sparkles, Dices, ArrowRight, Check, Edit3, RefreshCw, Lightbulb, HelpCircle, Shuffle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonaType, StartupItem } from '../types';
import { STARTUP_IDEAS_DATABASE } from '../data/startupIdeas';
import { sound } from '../utils/soundEffects';

interface Step2Props {
  persona: PersonaType;
  founderName: string;
  selectedItem: StartupItem | null;
  onSelectItem: (item: StartupItem) => void;
  onNextStep: () => void;
}

export const Step2IdeaGacha: React.FC<Step2Props> = ({
  persona,
  founderName,
  selectedItem,
  onSelectItem,
  onNextStep
}) => {
  const [drawnItems, setDrawnItems] = useState<StartupItem[]>([]);
  const [isGachaRolling, setIsGachaRolling] = useState<boolean>(false);
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [customIdeaInput, setCustomIdeaInput] = useState<string>('');
  const [coachFeedback, setCoachFeedback] = useState<string>('');
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [gachaCount, setGachaCount] = useState<number>(1);

  // Helper to pick 3 random distinct items from the 34 curated ideas database
  const draw3RandomItems = () => {
    setIsGachaRolling(true);
    sound.playSparkle();

    // Shuffle and pick 3 unique items from 34
    const shuffled = [...STARTUP_IDEAS_DATABASE].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, 3);

    setTimeout(() => {
      setDrawnItems(picked);
      setIsGachaRolling(false);
      sound.playFanfare();
      confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
    }, 450);
  };

  useEffect(() => {
    draw3RandomItems();
  }, [persona]);

  const handleSelectCard = (item: StartupItem) => {
    sound.playClick();
    onSelectItem(item);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 }
    });
  };

  const handleReroll = () => {
    setGachaCount((prev) => prev + 1);
    draw3RandomItems();
  };

  // Enhance student's custom idea with Gemini AI
  const handleEnhanceCustomIdea = async () => {
    if (!customIdeaInput.trim()) return;
    setIsEnhancing(true);
    sound.playSparkle();

    try {
      const res = await fetch('/api/gemini/enhance-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userIdea: customIdeaInput,
          personaTitle: persona.title
        })
      });
      const data = await res.json();
      if (data.enhancedItem) {
        onSelectItem(data.enhancedItem);
        setCoachFeedback(data.coachFeedback || '멋진 창업 아이디어입니다! 이 방향으로 구체화해보세요.');
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 }
        });
      }
    } catch (e) {
      console.error(e);
      const fallbackItem: StartupItem = {
        title: customIdeaInput,
        tagline: `AI와 창의성을 더해 진화한 ${customIdeaInput}`,
        category: '스마트 맞춤형 서비스',
        problem: '기존의 방식으로는 개인 맞춤형 경험을 제공하기 어려움',
        solution: '사용자 중심의 차별화된 가치 전달',
        target: '새로운 라이프스타일을 추구하는 소비자',
        revenueModel: '직접 판매 및 구독 멤버십',
        difficulty: '창의도전',
        icon: 'Sparkles',
        vibe: '트렌디'
      };
      onSelectItem(fallbackItem);
      setCoachFeedback(`"${customIdeaInput}" 정말 신선하고 기발한 접근이에요!`);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Step Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-purple-500" />
          <span>STEP ② 34종 창업 아이템 가챠 배틀</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {founderName || '대표'}님을 위한 <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">랜덤 창업 아이템 3장</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          엄선된 <b>34가지 창업 아이템 풀</b>에서 랜덤으로 뽑힌 3장의 카드입니다. 마음에 드는 핵심 아이템을 선택하거나 다시 뽑아보세요!
        </p>
      </div>

      {/* Mode Switch Bar: Gacha vs Custom Idea */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => {
            sound.playClick();
            setIsCustomMode(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            !isCustomMode
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Dices className="w-4 h-4" />
          <span>🎲 34종 아이템 가챠 (3장 랜덤 뽑기)</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            setIsCustomMode(true);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            isCustomMode
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>✏️ 내가 직접 아이디어 적기</span>
        </button>
      </div>

      {!isCustomMode ? (
        /* Gacha 3-Cards View: Focused, concise & high readability */
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2 text-xs text-slate-500 font-medium">
            <span>총 <b>34개</b>의 창업 아이템 중 랜덤 3장 ({gachaCount}회차 드로우)</span>
            <span className="text-purple-600 font-bold">마음에 드는 카드를 1개 클릭하세요!</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {drawnItems.map((item, idx) => {
              const isSelected = selectedItem?.title === item.title;

              return (
                <div
                  key={`${item.title}-${idx}`}
                  onClick={() => handleSelectCard(item)}
                  className={`group relative rounded-3xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer border-2 select-none ${
                    isGachaRolling
                      ? 'scale-95 opacity-50 blur-xs'
                      : isSelected
                      ? 'border-purple-600 ring-4 ring-purple-500/20 bg-gradient-to-b from-purple-50 via-white to-purple-50/50 shadow-xl scale-102 -translate-y-1'
                      : 'border-slate-200/90 bg-white hover:border-purple-300 hover:shadow-lg hover:-translate-y-1'
                  }`}
                >
                  {/* Top Badge: Category & Card Slot */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-purple-100/80 text-purple-800 tracking-tight">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                      CARD {idx + 1}
                    </span>
                  </div>

                  {/* Card Main: Simple, clean & prominent Title */}
                  <div className="my-5 text-center space-y-2.5">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
                      {idx === 0 ? '✨' : idx === 1 ? '🚀' : '💡'}
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-purple-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-purple-700 font-bold mt-1.5 line-clamp-2 px-1">
                        "{item.tagline}"
                      </p>
                    </div>
                  </div>

                  {/* Compact Info Tag */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span className="bg-slate-50 px-2 py-0.5 rounded-md text-slate-600">🎯 {item.target.split(' ')[0]}</span>
                    <span className="text-purple-600 font-bold">
                      {isSelected ? '선택 완료 ✓' : '클릭하여 선택 →'}
                    </span>
                  </div>

                  {/* Selection Check Indicator */}
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-md animate-in zoom-in">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Action Controls: Re-roll from 34 items & Next Step */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={handleReroll}
              disabled={isGachaRolling}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-purple-200 bg-purple-50/60 hover:bg-purple-100/80 text-purple-700 text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Shuffle className={`w-4 h-4 text-purple-600 ${isGachaRolling ? 'animate-spin' : ''}`} />
              <span>🎲 34개 중 다른 3장 다시 뽑기 (가챠 리롤)</span>
            </button>

            {selectedItem && (
              <button
                onClick={() => {
                  sound.playClick();
                  onNextStep();
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-102 transition-all cursor-pointer"
              >
                <span>'{selectedItem.title}'로 브랜드 짓기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Custom Student Idea Brainstorming View */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              내가 평소에 상상해왔던 창업 아이디어를 적어보세요!
            </h3>
            <p className="text-xs text-slate-500">
              한 줄만 적어도 AI가 {persona.title}의 관점에서 매력적인 비즈니스 모델로 디벨롭해 드립니다.
            </p>
          </div>

          <div className="space-y-2">
            <textarea
              rows={3}
              placeholder="예: 헌 옷을 가져오면 AI가 요즘 유행하는 힙한 패션으로 리폼해주는 무인 공방..."
              value={customIdeaInput}
              onChange={(e) => setCustomIdeaInput(e.target.value)}
              className="w-full p-4 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-medium leading-relaxed resize-none"
            />
            <div className="flex justify-end">
              <button
                onClick={handleEnhanceCustomIdea}
                disabled={isEnhancing || !customIdeaInput.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all cursor-pointer"
              >
                <Sparkles className={`w-4 h-4 ${isEnhancing ? 'animate-spin' : ''}`} />
                <span>{isEnhancing ? 'AI가 아이디어를 분석 및 발전시키는 중...' : 'AI 멘토에게 피드백 받고 완성하기'}</span>
              </button>
            </div>
          </div>

          {/* AI Coach Feedback & Result */}
          {coachFeedback && selectedItem && (
            <div className="p-5 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-3 animate-in fade-in">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                  AI
                </span>
                <span className="text-xs font-bold text-purple-900">창업 멘토의 특별 조언</span>
              </div>
              <p className="text-xs sm:text-sm text-purple-950 leading-relaxed italic">
                "{coachFeedback}"
              </p>

              <div className="p-4 bg-white rounded-xl border border-purple-100 shadow-2xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                    {selectedItem.category}
                  </span>
                  <span className="text-xs font-bold text-slate-900">{selectedItem.title}</span>
                </div>
                <p className="text-xs text-slate-600">{selectedItem.tagline}</p>
                <p className="text-[11px] text-slate-500 pt-1">
                  <b>솔루션:</b> {selectedItem.solution} | <b>타깃:</b> {selectedItem.target}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    sound.playClick();
                    onNextStep();
                  }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-purple-600/20 hover:scale-102 transition-all cursor-pointer"
                >
                  <span>이 아이템으로 브랜드 짓기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
