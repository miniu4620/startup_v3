import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Mic, Play, Pause, RotateCcw, Check, MessageSquareText, Lightbulb, Volume2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonaType, StartupItem, BrandingConfig, PitchOption } from '../types';
import { sound } from '../utils/soundEffects';

interface Step4Props {
  persona: PersonaType;
  item: StartupItem;
  founderName: string;
  branding: BrandingConfig;
  pitch: string;
  onChangePitch: (pitch: string) => void;
  onNextStep: () => void;
}

export const Step4PitchBuilder: React.FC<Step4Props> = ({
  persona,
  item,
  founderName,
  branding,
  pitch,
  onChangePitch,
  onNextStep
}) => {
  const [pitchOptions, setPitchOptions] = useState<PitchOption[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<string>('');

  // 10-second elevator pitch timer practice state
  const [timerSeconds, setTimerSeconds] = useState<number>(10);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const [timerSuccess, setTimerSuccess] = useState<boolean>(false);

  // Template blank fields
  const [blankProblem, setBlankProblem] = useState<string>(item.problem || '일상의 불편함');
  const [blankSolution, setBlankSolution] = useState<string>(item.solution || item.title);
  const [blankValue, setBlankValue] = useState<string>('더 편리하고 행복한 세상');

  // Fetch Pitch suggestions from Gemini AI
  const fetchPitchOptions = async () => {
    setIsLoading(true);
    sound.playSparkle();

    try {
      const res = await fetch('/api/gemini/generate-pitches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          founderName: founderName || '대표',
          brandName: branding.brandName,
          itemTitle: item.title,
          problem: item.problem,
          solution: item.solution,
          target: item.target
        })
      });
      const data = await res.json();
      if (data.pitches && Array.isArray(data.pitches) && data.pitches.length > 0) {
        setPitchOptions(data.pitches);
        if (!pitch) {
          onChangePitch(data.pitches[0].fullText);
          setSelectedStyle(data.pitches[0].style);
        }
      }
    } catch (e) {
      console.error(e);
      const fallbacks: PitchOption[] = [
        {
          style: '열정 임팩트형',
          template: `저는 [${branding.brandName}]의 대표 [${founderName || '창업가'}]입니다. 저희는 [${item.problem || '고민'}]을 [${item.solution || item.title}]으로 통쾌하게 해결합니다!`,
          fullText: `안녕하세요! 저는 ${branding.brandName}의 대표 ${founderName || '창업가'}입니다. 저희는 ${item.problem || '고객의 불편'}을 ${item.solution || item.title}으로 해결하여 새로운 즐거움을 만듭니다.`
        },
        {
          style: '진정성 공감형',
          template: `누구나 한 번쯤 [${item.problem || '느꼈던 답답함'}]. [${branding.brandName}]의 대표 [${founderName || '창업가'}]는 [${item.solution || item.title}]을 통해 따뜻한 위로를 건넵니다.`,
          fullText: `누구나 한 번쯤 느꼈던 답답함. ${branding.brandName}의 대표 ${founderName || '창업가'}는 ${item.solution || item.title}을 통해 세상에 따뜻한 온기를 선물합니다.`
        },
        {
          style: '스마트 솔루션형',
          template: `스마트한 혁신의 시작! [${branding.brandName}]의 대표 [${founderName || '창업가'}]는 [${item.target || '모두'}]를 위해 [${item.solution || item.title}]이라는 완벽한 해답을 제시합니다.`,
          fullText: `스마트한 혁신의 시작! ${branding.brandName}의 대표 ${founderName || '창업가'}는 ${item.target || '시장'}을 위해 ${item.solution || item.title}이라는 확실한 해답을 제시합니다.`
        }
      ];
      setPitchOptions(fallbacks);
      if (!pitch) {
        onChangePitch(fallbacks[0].fullText);
        setSelectedStyle(fallbacks[0].style);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPitchOptions();
  }, [branding.brandName, item]);

  // 10s Timer interval
  useEffect(() => {
    let interval: any;
    if (isTimerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (isTimerActive && timerSeconds === 0) {
      setIsTimerActive(false);
      setTimerSuccess(true);
      sound.playFanfare();
      confetti({ particleCount: 50, spread: 60 });
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timerSeconds]);

  const handleSelectPitchStyle = (opt: PitchOption) => {
    sound.playClick();
    setSelectedStyle(opt.style);
    onChangePitch(opt.fullText);
  };

  const handleStartTimer = () => {
    sound.playClick();
    setTimerSeconds(10);
    setTimerSuccess(false);
    setIsTimerActive(true);
  };

  const handleUpdateFromBlanks = () => {
    sound.playClick();
    const newText = `저는 ${branding.brandName}의 대표 ${founderName || '창업가'}입니다. 저희는 ${blankProblem}을(를) ${blankSolution}으로 해결하여 ${blankValue}을(를) 만듭니다.`;
    onChangePitch(newText);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
          <MessageSquareText className="w-3.5 h-3.5 text-amber-600" />
          <span>STEP ④ 10초 미니 엘리베이터 피칭 완성</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          명함에 들어갈 <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">대표님의 핵심 피칭 카피</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          '저는 [브랜드]의 대표 [이름]입니다. [문제]를 [아이디어]로 해결합니다!' 나만의 멋진 소개 문장을 완성해보세요.
        </p>
      </div>

      {/* 3 AI Style Draft Options */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          AI가 제안하는 3가지 스타일 피칭 초안
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {pitchOptions.map((opt, i) => {
            const isSelected = selectedStyle === opt.style;
            return (
              <button
                key={i}
                onClick={() => handleSelectPitchStyle(opt)}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-400/20 shadow-xs'
                    : 'bg-slate-50/60 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md">
                    {opt.style}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-amber-600" />}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  "{opt.fullText}"
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Fill-in-the-Blank Builder */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-indigo-600" />
          빈칸 채우기로 직접 다듬기
        </h3>

        <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 text-xs sm:text-sm text-slate-800 space-y-3 font-medium leading-relaxed">
          <p>
            저는 <b className="text-indigo-700 font-bold bg-white px-2 py-0.5 rounded-md border border-indigo-200">{branding.brandName}</b>의 대표 <b className="text-indigo-700 font-bold bg-white px-2 py-0.5 rounded-md border border-indigo-200">{founderName || '대표'}</b>입니다.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <span>저희는</span>
            <input
              type="text"
              placeholder="해결할 문제/고민"
              value={blankProblem}
              onChange={(e) => setBlankProblem(e.target.value)}
              className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-xs font-bold text-indigo-900 w-full sm:w-64 focus:ring-2 focus:ring-indigo-500/20"
            />
            <span>을(를)</span>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <input
              type="text"
              placeholder="아이디어/솔루션"
              value={blankSolution}
              onChange={(e) => setBlankSolution(e.target.value)}
              className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-xs font-bold text-indigo-900 w-full sm:w-64 focus:ring-2 focus:ring-indigo-500/20"
            />
            <span>(으)로 해결하여</span>
            <input
              type="text"
              placeholder="만들어낼 가치"
              value={blankValue}
              onChange={(e) => setBlankValue(e.target.value)}
              className="px-3 py-1.5 bg-white border border-indigo-200 rounded-lg text-xs font-bold text-indigo-900 w-full sm:w-48 focus:ring-2 focus:ring-indigo-500/20"
            />
            <span>을(를) 만듭니다.</span>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleUpdateFromBlanks}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              빈칸 내용으로 최종 문장 업데이트하기
            </button>
          </div>
        </div>

        {/* Final Pitch Textarea Editor */}
        <div className="space-y-1.5 pt-2">
          <span className="text-[11px] font-bold text-slate-500">최종 확정 피칭 문장 (자유 수정 가능)</span>
          <textarea
            rows={3}
            value={pitch}
            onChange={(e) => onChangePitch(e.target.value)}
            className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 resize-none leading-relaxed"
          />
        </div>
      </div>

      {/* 10-Second Elevator Pitch Speech Challenge Widget */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold border border-white/30">
            <Mic className="w-3.5 h-3.5" />
            <span>10초 엘리베이터 피칭 챌린지</span>
          </div>
          <h4 className="text-lg font-black">소리 내어 10초 안에 발표해보세요!</h4>
          <p className="text-xs text-white/90">
            실제 투자자나 고객을 만났을 때 10초 만에 사로잡는 발표 연습입니다.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-black/20 backdrop-blur-md border border-white/30 flex items-center justify-center font-mono text-3xl font-black">
            {timerSeconds}s
          </div>

          <div className="space-y-2">
            {!isTimerActive ? (
              <button
                onClick={handleStartTimer}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-white/90 text-amber-900 font-bold text-xs shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-amber-900" />
                <span>10초 스피치 시작!</span>
              </button>
            ) : (
              <button
                onClick={() => setIsTimerActive(false)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                <Pause className="w-4 h-4" />
                <span>멈추기</span>
              </button>
            )}

            {timerSuccess && (
              <span className="text-[11px] font-bold text-yellow-200 block text-center animate-bounce">
                🎉 10초 피칭 완벽 성공!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action to Step 5 */}
      <div className="flex justify-end pt-2">
        <button
          onClick={() => {
            sound.playClick();
            confetti({ particleCount: 60, spread: 70 });
            onNextStep();
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 hover:scale-102 transition-all cursor-pointer"
        >
          <span>나만의 3D 창업 명함 완성하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
