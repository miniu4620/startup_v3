import React, { useState } from 'react';
import {
  Shield,
  Trash2,
  MessageSquare,
  Users,
  Search,
  AlertTriangle,
  X,
  LogOut,
  Sparkles,
  Award,
  RefreshCw,
  Eye,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { BusinessCard, BusinessCardComment } from '../types';
import { sound } from '../utils/soundEffects';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  cards: BusinessCard[];
  onDeleteCard: (cardId: string) => void;
  onDeleteComment: (cardId: string, commentId: string) => void;
  onResetVotes: () => void;
  onResetToDefaultCards: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  onLogout,
  cards,
  onDeleteCard,
  onDeleteComment,
  onResetVotes,
  onResetToDefaultCards
}) => {
  const [activeTab, setActiveTab] = useState<'cards' | 'comments' | 'settings'>('cards');
  const [cardSearch, setCardSearch] = useState<string>('');
  const [commentSearch, setCommentSearch] = useState<string>('');
  const [selectedPreviewCard, setSelectedPreviewCard] = useState<BusinessCard | null>(null);

  if (!isOpen) return null;

  // Filtered Cards
  const filteredCards = cards.filter((c) => {
    const q = cardSearch.toLowerCase();
    return (
      c.branding.brandName.toLowerCase().includes(q) ||
      c.founderName.toLowerCase().includes(q) ||
      c.schoolOrClass.toLowerCase().includes(q) ||
      c.item.title.toLowerCase().includes(q)
    );
  });

  // Aggregated Comments across all cards
  const allComments: Array<{
    cardId: string;
    cardBrand: string;
    cardFounder: string;
    comment: BusinessCardComment;
  }> = [];

  cards.forEach((card) => {
    card.comments.forEach((comment) => {
      allComments.push({
        cardId: card.id,
        cardBrand: card.branding.brandName,
        cardFounder: card.founderName,
        comment
      });
    });
  });

  const filteredComments = allComments.filter((item) => {
    const q = commentSearch.toLowerCase();
    return (
      item.comment.text.toLowerCase().includes(q) ||
      item.comment.author.toLowerCase().includes(q) ||
      item.cardBrand.toLowerCase().includes(q)
    );
  });

  // Card Deletion with safety confirm
  const handleDeleteCard = (cardId: string, brandName: string) => {
    sound.playClick();
    if (window.confirm(`정말로 '${brandName}' 창업 명함을 쇼케이스에서 영구 삭제하시겠습니까?\n(등록된 댓글 및 투표도 함께 삭제됩니다)`)) {
      onDeleteCard(cardId);
    }
  };

  // Comment Deletion with confirm
  const handleDeleteComment = (cardId: string, commentId: string, author: string, text: string) => {
    sound.playClick();
    if (window.confirm(`[${author}]님의 댓글을 삭제하시겠습니까?\n"${text}"`)) {
      onDeleteComment(cardId, commentId);
    }
  };

  const totalVotesCount = cards.reduce((acc, c) => {
    return acc + c.votes.creative + c.votes.innovation + c.votes.visual + c.votes.funny + c.votes.invest;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 text-slate-100 rounded-3xl shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col border border-slate-700/90 overflow-hidden">
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                  관리자 모드 활성화 중
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">미니유 쇼케이스 통합 관제</span>
              </div>
              <h2 className="text-lg font-black text-white tracking-tight">교실 쇼케이스 관리자 대시보드</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                onLogout();
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              title="관리자 세션 종료"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>로그아웃</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats Summary Bar */}
        <div className="grid grid-cols-3 gap-2 px-6 py-3 bg-slate-900 border-b border-slate-800 text-center">
          <div className="p-2 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 font-medium block">등록된 창업 명함</span>
            <span className="text-base sm:text-lg font-black text-indigo-400">{cards.length}개</span>
          </div>
          <div className="p-2 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 font-medium block">작성된 응원 댓글</span>
            <span className="text-base sm:text-lg font-black text-purple-400">{allComments.length}개</span>
          </div>
          <div className="p-2 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 font-medium block">누적 참여 투표수</span>
            <span className="text-base sm:text-lg font-black text-amber-400">{totalVotesCount}표</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between px-6 py-2.5 bg-slate-800/50 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('cards');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'cards'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>명함 관리 및 삭제 ({cards.length})</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('comments');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'comments'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>댓글 관리 및 삭제 ({allComments.length})</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setActiveTab('settings');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>데이터 일괄 관리</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Cards Management */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'cards' && (
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="브랜드명 / 대표명 / 학급 / 아이템 검색..."
                    value={cardSearch}
                    onChange={(e) => setCardSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                  />
                </div>
                <span className="text-xs text-slate-400">
                  총 <b>{filteredCards.length}</b>개의 명함이 표시 중입니다.
                </span>
              </div>

              {/* Cards List Table/Grid */}
              {filteredCards.length === 0 ? (
                <div className="p-12 text-center bg-slate-800/40 rounded-3xl border border-slate-800 text-slate-400 space-y-2">
                  <AlertTriangle className="w-8 h-8 mx-auto text-amber-500" />
                  <p className="text-sm font-bold">검색 조건에 맞는 명함이 없습니다.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredCards.map((card) => {
                    const cardTotalVotes =
                      card.votes.creative +
                      card.votes.innovation +
                      card.votes.visual +
                      card.votes.funny +
                      card.votes.invest;

                    return (
                      <div
                        key={card.id}
                        className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 flex flex-col justify-between gap-3 hover:border-slate-600 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-slate-900 border border-slate-700 shrink-0">
                              {card.branding.logoEmoji}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm font-black text-white truncate">
                                  {card.branding.brandName}
                                </h4>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/60 font-bold">
                                  {card.persona.title}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5">
                                대표: <b className="text-slate-200">{card.founderName}</b> ({card.schoolOrClass})
                              </p>
                              <p className="text-[11px] text-slate-400 truncate mt-1 italic">
                                "{card.branding.slogan}"
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Card Info & Delete Button Row */}
                        <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3 text-[11px] text-slate-400">
                            <span>💬 댓글 {card.comments.length}개</span>
                            <span>🏆 투표 {cardTotalVotes}표</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedPreviewCard(card)}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>미리보기</span>
                            </button>
                            <button
                              onClick={() => handleDeleteCard(card.id, card.branding.brandName)}
                              className="px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>명함 삭제</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Comments Management */}
          {activeTab === 'comments' && (
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="작성자 / 댓글 내용 / 브랜드명 검색..."
                    value={commentSearch}
                    onChange={(e) => setCommentSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                  />
                </div>
                <span className="text-xs text-slate-400">
                  총 <b>{filteredComments.length}</b>개의 댓글
                </span>
              </div>

              {filteredComments.length === 0 ? (
                <div className="p-12 text-center bg-slate-800/40 rounded-3xl border border-slate-800 text-slate-400 space-y-2">
                  <MessageSquare className="w-8 h-8 mx-auto text-purple-400" />
                  <p className="text-sm font-bold">등록된 댓글이 없습니다.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredComments.map((item, idx) => (
                    <div
                      key={item.comment.id || idx}
                      className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-3 hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-700 shrink-0">
                          {item.comment.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-indigo-300">
                              {item.comment.author}
                            </span>
                            <span className="text-[10px] px-2 py-0.2 rounded-md bg-slate-700 text-slate-300">
                              대상 명함: {item.cardBrand} (대표 {item.cardFounder})
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {new Date(item.comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-xs text-slate-200 mt-1 leading-relaxed break-words">
                            {item.comment.text}
                          </p>
                        </div>
                      </div>

                      {/* Delete Comment Button */}
                      <button
                        onClick={() =>
                          handleDeleteComment(
                            item.cardId,
                            item.comment.id,
                            item.comment.author,
                            item.comment.text
                          )
                        }
                        className="px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-800/80 text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                        title="이 댓글 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>댓글 삭제</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Data Management & Reset */}
          {activeTab === 'settings' && (
            <div className="space-y-4 max-w-2xl mx-auto py-2">
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>투표수 일괄 초기화</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  새로운 학급이나 다른 차시의 수업을 시작할 때, 모든 명함의 득표수를 0표로 리셋합니다. 명함 데이터는 유지됩니다.
                </p>
                <button
                  onClick={() => {
                    sound.playClick();
                    if (window.confirm('모든 명함의 투표수를 0표로 초기화하시겠습니까?')) {
                      onResetVotes();
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  🏆 모든 투표수 초기화 실행
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/60 space-y-3">
                <h4 className="text-sm font-bold text-rose-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>기본 샘플 명함으로 복원 / 초기화</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  현재 쇼케이스의 모든 명함을 지우고, 미니유 공방 기본 6종 샘플 명함 상태로 전체 복원합니다.
                </p>
                <button
                  onClick={() => {
                    sound.playClick();
                    if (window.confirm('정말로 쇼케이스 데이터를 초기 샘플 명함 목록으로 되돌리시겠습니까?')) {
                      onResetToDefaultCards();
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  🔄 쇼케이스 전체 기본값 복원
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-rose-400" />
            <span>관리자 세션 활성화 상태입니다. 교실 쇼케이스 화면에서도 즉시 삭제 버튼이 활성화됩니다.</span>
          </span>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>

      {/* Card Preview Modal */}
      {selectedPreviewCard && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-slate-900 p-6 rounded-3xl max-w-md w-full border border-slate-700 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white">명함 상세 정보</h4>
              <button
                onClick={() => setSelectedPreviewCard(null)}
                className="text-slate-400 hover:text-white text-xs"
              >
                ✕
              </button>
            </div>
            <div className="p-4 bg-slate-800 rounded-2xl space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedPreviewCard.branding.logoEmoji}</span>
                <div>
                  <h5 className="font-bold text-white text-base">{selectedPreviewCard.branding.brandName}</h5>
                  <span className="text-[10px] text-purple-300 font-mono">{selectedPreviewCard.branding.brandEnglish}</span>
                </div>
              </div>
              <p className="font-bold text-amber-300 italic">"{selectedPreviewCard.branding.slogan}"</p>
              <p className="leading-relaxed">{selectedPreviewCard.pitch}</p>
              <div className="pt-2 border-t border-slate-700 text-[11px]">
                <p><b>대표:</b> {selectedPreviewCard.founderName} ({selectedPreviewCard.schoolOrClass})</p>
                <p><b>창업 유형:</b> {selectedPreviewCard.persona.title}</p>
                <p><b>아이템:</b> {selectedPreviewCard.item.title}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  handleDeleteCard(selectedPreviewCard.id, selectedPreviewCard.branding.brandName);
                  setSelectedPreviewCard(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
              >
                이 명함 삭제
              </button>
              <button
                onClick={() => setSelectedPreviewCard(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
