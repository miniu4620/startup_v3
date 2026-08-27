import React, { useState } from 'react';
import { Sparkles, Award, Heart, MessageSquare, ThumbsUp, Flame, Check, Search, Filter, Share2, FolderHeart, RotateCw, Trophy, Crown, Trash2, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BusinessCard, VoteCategory } from '../types';
import { sound } from '../utils/soundEffects';

interface Step6Props {
  cards: BusinessCard[];
  onVoteCard: (cardId: string, category: VoteCategory) => void;
  onAddComment: (cardId: string, comment: string, emoji: string) => void;
  savedCardIds: string[];
  onToggleSaveCard: (cardId: string) => void;
  currentUserId?: string;
  isAdmin?: boolean;
  onDeleteCard?: (cardId: string) => void;
  onDeleteComment?: (cardId: string, commentId: string) => void;
  onOpenAdmin?: () => void;
}

const AWARD_CATEGORIES: Array<{ key: VoteCategory; label: string; icon: string; desc: string; color: string }> = [
  { key: 'creative', label: '🏆 가장 창의적인 브랜드상', icon: '🎨', desc: '세상에 없던 기발하고 독창적인 아이디어', color: 'from-purple-500 to-indigo-600' },
  { key: 'innovation', label: '💡 세상을 바꿀 혁신상', icon: '🚀', desc: '사회적 문제나 큰 불편함을 해결하는 혁신', color: 'from-blue-500 to-cyan-600' },
  { key: 'visual', label: '🎨 비주얼 대박 로고상', icon: '✨', desc: '시선을 사로잡는 세련된 로고와 디자인 감각', color: 'from-pink-500 to-rose-600' },
  { key: 'funny', label: '😄 빵 터지는 유쾌상', icon: '🎉', desc: '친구들을 웃게 만드는 재치와 유쾌한 매력', color: 'from-amber-500 to-orange-600' },
  { key: 'invest', label: '🤝 꼭 투자하고 싶은 기업상', icon: '💎', desc: '지금 당장 나와도 대박 날 것 같은 완성도', color: 'from-emerald-500 to-teal-600' }
];

export const Step6ClassroomHall: React.FC<Step6Props> = ({
  cards,
  onVoteCard,
  onAddComment,
  savedCardIds,
  onToggleSaveCard,
  isAdmin = false,
  onDeleteCard,
  onDeleteComment,
  onOpenAdmin
}) => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'binder' | 'awards'>('gallery');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterPersona, setFilterPersona] = useState<string>('all');
  const [selectedCardForModal, setSelectedCardForModal] = useState<BusinessCard | null>(null);
  const [commentInput, setCommentInput] = useState<string>('');
  const [commentEmoji, setCommentEmoji] = useState<string>('👏');

  // Filter cards
  const filteredCards = cards.filter((c) => {
    const matchSearch =
      c.branding.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.founderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPersona = filterPersona === 'all' || c.persona.id === filterPersona;
    return matchSearch && matchPersona;
  });

  const binderCards = cards.filter((c) => savedCardIds.includes(c.id));

  const handleVote = (cardId: string, category: VoteCategory, e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    onVoteCard(cardId, category);
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.8 }
    });
  };

  const handleExchangeCard = (cardId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playFanfare();
    onToggleSaveCard(cardId);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  const handleSubmitComment = (cardId: string) => {
    if (!commentInput.trim()) return;
    sound.playClick();
    onAddComment(cardId, commentInput, commentEmoji);
    setCommentInput('');
  };

  // Compute winners for awards ceremony
  const getLeaderForCategory = (cat: VoteCategory) => {
    if (!cards.length) return null;
    return [...cards].sort((a, b) => (b.votes[cat] || 0) - (a.votes[cat] || 0))[0];
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold">
          <Award className="w-3.5 h-3.5 text-purple-600" />
          <span>STEP ⑥ 교실 쇼케이스 & 명함 교환·투표</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          우리 반 <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 bg-clip-text text-transparent">스타트업 쇼케이스 & 어워즈</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
          친구들의 명함을 감상하고, 마음에 드는 브랜드에 <b>투표</b>하고 <b>명함 교환</b>을 통해 나만의 명함첩에 모아보세요!
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('gallery');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'gallery'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            전체 명함 갤러리 ({cards.length})
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('binder');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'binder'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FolderHeart className="w-3.5 h-3.5" />
            <span>내 명함첩 ({savedCardIds.length})</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('awards');
              confetti({ particleCount: 50, spread: 60 });
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'awards'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>🏆 실시간 어워즈 시상식</span>
          </button>

          {/* Admin Dashboard Quick Access Button */}
          {onOpenAdmin && (
            <button
              onClick={() => {
                sound.playClick();
                onOpenAdmin();
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAdmin
                  ? 'bg-rose-100 text-rose-800 hover:bg-rose-200 border border-rose-300'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
              title={isAdmin ? '관리자 대시보드 열기' : '관리자 로그인'}
            >
              <Shield className={`w-3.5 h-3.5 ${isAdmin ? 'text-rose-600' : 'text-slate-400'}`} />
              <span>{isAdmin ? '🛡️ 관리자 대시보드' : '관리자'}</span>
            </button>
          )}
        </div>

        {/* Search & Filter bar (for gallery) */}
        {activeTab === 'gallery' && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="브랜드명 / 대표명 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <select
              value={filterPersona}
              onChange={(e) => setFilterPersona(e.target.value)}
              className="py-1.5 px-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">모든 유형</option>
              <option value="creator">감성 크리에이터</option>
              <option value="analyst">논리 분석가</option>
              <option value="connector">소통 연결러</option>
              <option value="explorer">실험 탐험가</option>
              <option value="trendsetter">트렌드 기획자</option>
              <option value="ecoChanger">에코 체인저</option>
            </select>
          </div>
        )}
      </div>

      {/* TAB 1: Gallery View */}
      {activeTab === 'gallery' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredCards.map((card) => {
              const isSaved = savedCardIds.includes(card.id);
              const totalVotes =
                card.votes.creative +
                card.votes.innovation +
                card.votes.visual +
                card.votes.funny +
                card.votes.invest;

              return (
                <div
                  key={card.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Card Visual Header */}
                  <div
                    onClick={() => setSelectedCardForModal(card)}
                    className="p-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white relative cursor-pointer min-h-[160px] flex flex-col justify-between group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md border border-white/20 shrink-0 group-hover:scale-105 transition-transform"
                          style={{
                            background: `linear-gradient(135deg, ${card.branding.primaryColor}, ${card.branding.secondaryColor})`
                          }}
                        >
                          {card.branding.logoEmoji}
                        </div>
                        <div>
                          <h4 className="text-base sm:text-lg font-black tracking-tight leading-tight group-hover:text-indigo-300 transition-colors">
                            {card.branding.brandName}
                          </h4>
                          <span className="text-[10px] font-mono text-purple-300 opacity-80 block uppercase">
                            {card.branding.brandEnglish}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 border border-white/20 text-white">
                          {card.persona.title}
                        </span>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{card.schoolOrClass}</p>
                      </div>
                    </div>

                    <div className="my-2 space-y-1">
                      <p className="text-xs font-black text-amber-300 italic line-clamp-1">
                        "{card.branding.slogan}"
                      </p>
                      <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed opacity-90">
                        {card.pitch}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[10px] text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <span className="opacity-70 font-mono">CEO:</span>
                        <b className="text-white font-bold">{card.founderName} 대표</b>
                        <span className="text-slate-400 text-[9px] bg-white/10 px-1.5 py-0.2 rounded font-medium ml-1">{card.item.category}</span>
                      </div>
                      <span className="text-[9px] text-indigo-300 font-bold group-hover:underline">
                        상세보기 →
                      </span>
                    </div>
                  </div>

                  {/* Card Actions & Voting Bar */}
                  <div className="p-4 space-y-3 bg-slate-50/50">
                    {/* Voting Pills */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        어워즈 투표하기 (총 {totalVotes}표)
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {AWARD_CATEGORIES.map((cat) => (
                          <button
                            key={cat.key}
                            onClick={(e) => handleVote(card.id, cat.key, e)}
                            className="px-2 py-1 bg-white hover:bg-purple-50 text-[11px] font-bold rounded-lg border border-slate-200 hover:border-purple-300 text-slate-700 flex items-center gap-1 transition-all hover:scale-105 cursor-pointer shadow-2xs"
                            title={`${cat.label}: ${cat.desc}`}
                          >
                            <span>{cat.icon}</span>
                            <span>{card.votes[cat.key] || 0}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Exchange Button & Comments trigger */}
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleExchangeCard(card.id, e)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                            isSaved
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                          }`}
                        >
                          <FolderHeart className="w-3.5 h-3.5" />
                          <span>{isSaved ? '명함 보관됨 ✓' : '🤝 명함 교환하기'}</span>
                        </button>

                        <button
                          onClick={() => setSelectedCardForModal(card)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
                          <span>댓글 ({card.comments.length})</span>
                        </button>
                      </div>

                      {/* Admin In-Place Card Delete */}
                      {isAdmin && onDeleteCard && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            sound.playClick();
                            if (window.confirm(`'${card.branding.brandName}' 명함을 쇼케이스에서 삭제하시겠습니까?`)) {
                              onDeleteCard(card.id);
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                          title="관리자 권한으로 명함 삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>삭제</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: My Card Binder View */}
      {activeTab === 'binder' && (
        <div className="space-y-4">
          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-purple-950 flex items-center gap-1.5">
                <FolderHeart className="w-4 h-4 text-purple-600" />
                내 명함첩 (Business Card Binder)
              </h3>
              <p className="text-xs text-purple-700">
                내가 '명함 교환'을 통해 수집한 반 친구들의 창업 명함 컬렉션입니다.
              </p>
            </div>
            <span className="text-xs font-black text-purple-900 bg-white px-3 py-1 rounded-full border border-purple-200">
              총 {binderCards.length}장 수집
            </span>
          </div>

          {binderCards.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 text-2xl">
                📂
              </div>
              <h4 className="text-sm font-bold text-slate-800">아직 교환한 명함이 없습니다.</h4>
              <p className="text-xs text-slate-500">
                [전체 명함 갤러리] 탭에서 마음에 드는 친구 명함의 <b>'명함 교환하기'</b>를 눌러보세요!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {binderCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 flex flex-col justify-between space-y-3 hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl text-white shrink-0 shadow-xs"
                      style={{
                        background: `linear-gradient(135deg, ${card.branding.primaryColor}, ${card.branding.secondaryColor})`
                      }}
                    >
                      {card.branding.logoEmoji}
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-black text-slate-900 truncate">{card.branding.brandName}</h5>
                      <span className="text-[10px] text-purple-700 font-bold block">{card.persona.title}</span>
                      <p className="text-[10px] text-slate-500 truncate">{card.item.title}</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 italic bg-slate-50 p-2 rounded-lg line-clamp-2">
                    "{card.branding.slogan}"
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                    <span className="font-bold text-slate-800">대표: {card.founderName}</span>
                    <button
                      onClick={() => setSelectedCardForModal(card)}
                      className="text-indigo-600 font-bold hover:underline"
                    >
                      자세히 보기
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Awards Ceremony View */}
      {activeTab === 'awards' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl p-6 sm:p-8 text-center space-y-2 shadow-xl">
            <span className="text-4xl">👑</span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              미니유공방 창업가 진로체험 실시간 시상식
            </h3>
            <p className="text-xs sm:text-sm text-white/90 max-w-lg mx-auto">
              친구들의 투표로 선정된 부문별 명예의 전당 수상작입니다! 모두에게 큰 박수를 보내주세요 👏
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {AWARD_CATEGORIES.map((cat) => {
              const winner = getLeaderForCategory(cat.key);
              const voteCount = winner ? winner.votes[cat.key] || 0 : 0;

              return (
                <div
                  key={cat.key}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 sm:p-6 space-y-4 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl p-2 rounded-2xl bg-amber-50 border border-amber-100 shadow-2xs">
                      {cat.icon}
                    </span>
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                      득표수: {voteCount}표
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-slate-900">{cat.label}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{cat.desc}</p>
                  </div>

                  {winner ? (
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{winner.branding.logoEmoji}</span>
                        <div>
                          <h5 className="text-xs font-black text-slate-900">{winner.branding.brandName}</h5>
                          <span className="text-[10px] text-slate-500">대표 {winner.founderName} ({winner.schoolOrClass})</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-600 italic line-clamp-1">
                        "{winner.branding.slogan}"
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-400 text-center">
                      아직 투표 데이터가 없습니다.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal: View Full Card & Cheer Comments */}
      {selectedCardForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedCardForModal.branding.logoEmoji}</span>
                <div>
                  <h4 className="text-base font-black text-slate-900 leading-tight">
                    {selectedCardForModal.branding.brandName}
                  </h4>
                  <span className="text-xs text-purple-700 font-bold">
                    대표 {selectedCardForModal.founderName} ({selectedCardForModal.persona.title})
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedCardForModal(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-full"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl space-y-2 text-xs">
              <p className="font-bold text-slate-800 italic">"{selectedCardForModal.branding.slogan}"</p>
              <p className="text-slate-600">{selectedCardForModal.pitch}</p>
              <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                <b>창업 아이템:</b> {selectedCardForModal.item.title} ({selectedCardForModal.item.solution})
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
                <span>친구들의 응원 한마디 ({selectedCardForModal.comments.length})</span>
              </h5>

              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {selectedCardForModal.comments.map((cm) => (
                  <div key={cm.id} className="p-2.5 rounded-xl bg-purple-50/60 border border-purple-100 text-xs flex items-center justify-between gap-2">
                    <div className="flex items-start gap-2 min-w-0 flex-1">
                      <span className="text-base shrink-0">{cm.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-purple-950 mr-1.5">{cm.author}:</span>
                        <span className="text-slate-700">{cm.text}</span>
                      </div>
                    </div>

                    {/* Admin Delete Comment */}
                    {isAdmin && onDeleteComment && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          if (window.confirm(`[${cm.author}]님의 댓글을 삭제하시겠습니까?\n"${cm.text}"`)) {
                            onDeleteComment(selectedCardForModal.id, cm.id);
                            // update local modal view
                            setSelectedCardForModal((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    comments: prev.comments.filter((c) => c.id !== cm.id)
                                  }
                                : null
                            );
                          }
                        }}
                        className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                        title="관리자 댓글 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Leave a Comment */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center gap-1.5">
                {['👏', '🔥', '💡', '💜', '🚀', '😍'].map((em) => (
                  <button
                    key={em}
                    onClick={() => setCommentEmoji(em)}
                    className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center transition-transform ${
                      commentEmoji === em ? 'bg-purple-600 text-white scale-110 shadow-xs' : 'bg-slate-100'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="응원의 한마디를 남겨주세요!"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSubmitComment(selectedCardForModal.id);
                  }}
                  className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20"
                />
                <button
                  onClick={() => handleSubmitComment(selectedCardForModal.id)}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  등록
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
