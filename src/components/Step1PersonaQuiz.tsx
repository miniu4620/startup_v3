import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, Award, Zap, Heart, Shield, TrendingUp, Compass, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonaType, PersonaId, QuizOption } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { PERSONAS } from '../data/personas';
import { sound } from '../utils/soundEffects';

interface Step1Props {
  founderName: string;
  onChangeFounderName: (name: string) => void;
  schoolOrClass: string;
  onChangeSchoolOrClass: (val: string) => void;
  selectedPersona: PersonaType | null;
  onSelectPersona: (persona: PersonaType) => void;
  onNextStep: () => void;
}

export const Step1PersonaQuiz: React.FC<Step1Props> = ({
  founderName,
  onChangeFounderName,
  schoolOrClass,
  onChangeSchoolOrClass,
  selectedPersona,
  onSelectPersona,
  onNextStep
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [scores, setScores] = useState<Record<PersonaId, number>>({
    creator: 0,
    analyst: 0,
    connector: 0,
    explorer: 0,
    trendsetter: 0,
    ecoChanger: 0
  });
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState<boolean>(!!selectedPersona);

  const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];
  const progressPercent = Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (option: QuizOption) => {
    sound.playClick();
    setSelectedOptionId(option.id);

    // Accumulate scores
    const newScores = { ...scores };
    Object.entries(option.personaPoints).forEach(([personaKey, points]) => {
      const key = personaKey as PersonaId;
      newScores[key] = (newScores[key] || 0) + (points || 0);
    });
    setScores(newScores);

    // Wait a moment for visual feedback and advance
    setTimeout(() => {
      if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOptionId(null);
      } else {
        // Calculate winner persona
        let maxPersona: PersonaId = 'creator';
        let maxScore = -1;
        Object.entries(newScores).forEach(([key, val]) => {
          const numVal = Number(val) || 0;
          if (numVal > maxScore) {
            maxScore = numVal;
            maxPersona = key as PersonaId;
          }
        });

        const resultPersona = PERSONAS[maxPersona] || PERSONAS.creator;
        onSelectPersona(resultPersona);
        setIsFinished(true);
        sound.playFanfare();
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 280);
  };

  const handleRetake = () => {
    sound.playClick();
    setCurrentQuestionIndex(0);
    setScores({
      creator: 0,
      analyst: 0,
      connector: 0,
      explorer: 0,
      trendsetter: 0,
      ecoChanger: 0
    });
    setSelectedOptionId(null);
    setIsFinished(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Intro Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>STEP ① QR 입장 & 창업가 캐릭터 매칭</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          나에게 숨겨진 <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">창업가 DNA</span>를 찾아라!
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          재미있는 8가지 상황 질문에 답하고, 나만의 고유한 창업가 캐릭터 유형 카드를 뽑아보세요.
        </p>
      </div>

      {/* Founder Info Input (If not set) */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-500">예비 대표 프로필</h4>
            <p className="text-sm font-bold text-slate-800">이름과 소속 학급을 입력해주세요</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="이름 (예: 홍길동)"
            value={founderName}
            onChange={(e) => onChangeFounderName(e.target.value)}
            className="px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-full sm:w-36 transition-all"
          />
          <input
            type="text"
            placeholder="학급 (예: 1반, 3학년)"
            value={schoolOrClass}
            onChange={(e) => onChangeSchoolOrClass(e.target.value)}
            className="px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-full sm:w-40 transition-all"
          />
        </div>
      </div>

      {!isFinished ? (
        /* Quiz In-Progress Screen */
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 sm:p-8 relative overflow-hidden">
          {/* Progress bar */}
          <div className="space-y-1.5 mb-6">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span className="text-indigo-600">질문 {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}</span>
              <span>{progressPercent}% 완료</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="text-center py-2 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold">
              {currentQ.category}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>
            <p className="text-xs text-slate-500 italic">
              {currentQ.scenario}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex items-start gap-3.5 group cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/90 border-indigo-500 ring-2 ring-indigo-400/30 scale-101'
                      : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-indigo-300 shadow-2xs hover:shadow-xs'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl shrink-0 p-2 rounded-xl bg-slate-100/80 group-hover:scale-110 transition-transform">
                    {opt.emoji}
                  </span>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">
                      {opt.text}
                    </p>
                    {opt.subtext && (
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {opt.subtext}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : selectedPersona ? (
        /* Quiz Finished - Persona Character Card Screen */
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            {/* Card Hero Header */}
            <div className={`p-6 sm:p-8 bg-gradient-to-r ${selectedPersona.gradient} text-white relative`}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 text-center sm:text-left">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-4xl sm:text-5xl shadow-lg">
                    {selectedPersona.badgeEmoji}
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 backdrop-blur-xs text-white text-xs font-bold mb-1 border border-white/20">
                      <Award className="w-3.5 h-3.5 text-amber-300" />
                      <span>{founderName ? `${founderName} 대표님의 창업가 유형` : '나의 창업가 유형'}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight">{selectedPersona.title}</h3>
                    <p className="text-xs sm:text-sm text-white/80 font-mono mt-0.5">{selectedPersona.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 justify-center sm:justify-end">
                  {selectedPersona.keywords.map((kw, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold text-white border border-white/30">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 p-3 bg-black/20 backdrop-blur-xs rounded-xl border border-white/20 text-xs italic text-white/90 text-center sm:text-left">
                {selectedPersona.quote}
              </div>
            </div>

            {/* Persona Details & Radar Stats */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50/50">
              {/* Left Column: Description & Strengths (7 cols) */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">유형 성향 해설</h4>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed font-medium">
                    {selectedPersona.description}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                  <h4 className="text-xs font-bold text-indigo-700 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-indigo-500" />
                    대표로서의 핵심 강점 (Super Power)
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedPersona.strengths.map((st, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-500 block mb-1">🤝 환상의 짝꿍 동료</span>
                    <span className="text-slate-800 font-semibold">{selectedPersona.bestPartner}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-500 block mb-1">🚀 추천 창업 분야</span>
                    <span className="text-slate-800 font-semibold">{selectedPersona.recommendedFields.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: 능력치 스탯 바 (5 cols) */}
              <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3.5">
                <h4 className="text-xs font-bold text-slate-600 flex items-center justify-between">
                  <span>창업가 능력치 스탯</span>
                  <span className="text-[10px] text-slate-400 font-mono">MAX 100</span>
                </h4>

                <div className="space-y-3">
                  {[
                    { label: '창의력 (Creativity)', val: selectedPersona.stats.creativity, color: 'bg-purple-500' },
                    { label: '논리 분석력 (Logic)', val: selectedPersona.stats.logic, color: 'bg-blue-500' },
                    { label: '소통 친화력 (Social)', val: selectedPersona.stats.social, color: 'bg-amber-500' },
                    { label: '실행 추진력 (Execution)', val: selectedPersona.stats.execution, color: 'bg-rose-500' },
                    { label: '트렌드 감각 (Trend)', val: selectedPersona.stats.trend, color: 'bg-cyan-500' }
                  ].map((stat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>{stat.label}</span>
                        <span className="font-mono">{stat.val}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${stat.color} rounded-full transition-all duration-500`}
                          style={{ width: `${stat.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={handleRetake}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>질문 다시 풀어보기</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                if (!founderName.trim()) {
                  onChangeFounderName('김창업');
                }
                onNextStep();
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-102 transition-all cursor-pointer"
            >
              <span>이 유형으로 AI와 창업 아이템 뽑기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};
