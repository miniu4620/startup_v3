import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Step1PersonaQuiz } from './components/Step1PersonaQuiz';
import { Step2IdeaGacha } from './components/Step2IdeaGacha';
import { Step3BrandingStudio } from './components/Step3BrandingStudio';
import { Step4PitchBuilder } from './components/Step4PitchBuilder';
import { Step5CardShowcase } from './components/Step5CardShowcase';
import { Step6ClassroomHall } from './components/Step6ClassroomHall';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { PersonaType, StartupItem, BrandingConfig, BusinessCard, VoteCategory } from './types';
import { PERSONAS } from './data/personas';
import { INITIAL_SHOWCASE_CARDS } from './data/sampleShowcase';
import { sound } from './utils/soundEffects';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [founderName, setFounderName] = useState<string>('');
  const [schoolOrClass, setSchoolOrClass] = useState<string>('');
  const [selectedPersona, setSelectedPersona] = useState<PersonaType | null>(null);
  const [selectedItem, setSelectedItem] = useState<StartupItem | null>(null);

  const [branding, setBranding] = useState<BrandingConfig>({
    brandName: '',
    brandEnglish: '',
    slogan: '',
    meaning: '',
    primaryColor: '#8B5CF6',
    secondaryColor: '#EC4899',
    accentColor: '#3B82F6',
    logoEmoji: '✨',
    logoShape: 'circle',
    logoStyle: 'modern',
    fontStyle: 'sans',
    emblemPattern: 'glow'
  });

  const [pitch, setPitch] = useState<string>('');
  const [showcaseCards, setShowcaseCards] = useState<BusinessCard[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('miniu_showcase_cards');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return INITIAL_SHOWCASE_CARDS;
  });

  const [savedCardIds, setSavedCardIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('miniu_saved_binder');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return [];
  });

  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return !!sessionStorage.getItem('miniu_admin_session');
    }
    return false;
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // 1. Fetch Cards from Persistent Database on Mount & Setup Periodic Sync
  const fetchCardsFromDb = async () => {
    try {
      const res = await fetch('/api/cards');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.cards) && data.cards.length > 0) {
          setShowcaseCards(data.cards);
          if (typeof window !== 'undefined') {
            localStorage.setItem('miniu_showcase_cards', JSON.stringify(data.cards));
          }
        }
      }
    } catch (err) {
      console.warn('[Showcase DB] Network fallback to local storage cache:', err);
    }
  };

  useEffect(() => {
    fetchCardsFromDb();

    // Periodic sync every 10s for real-time classroom updates
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchCardsFromDb();
      }
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  // Sync showcase cards to local storage cache
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('miniu_showcase_cards', JSON.stringify(showcaseCards));
    }
  }, [showcaseCards]);

  // Sync binder to local storage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('miniu_saved_binder', JSON.stringify(savedCardIds));
    }
  }, [savedCardIds]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
    if (next) sound.playClick();
  };

  const handleResetAll = () => {
    setCurrentStep(1);
    setFounderName('');
    setSchoolOrClass('');
    setSelectedPersona(null);
    setSelectedItem(null);
    setPitch('');
    setBranding({
      brandName: '',
      brandEnglish: '',
      slogan: '',
      meaning: '',
      primaryColor: '#8B5CF6',
      secondaryColor: '#EC4899',
      accentColor: '#3B82F6',
      logoEmoji: '✨',
      logoShape: 'circle',
      logoStyle: 'modern',
      fontStyle: 'sans',
      emblemPattern: 'glow'
    });
  };

  // Add new business card to showcase (Persistent DB + Local State)
  const handleAddToClassroom = async (newCard: BusinessCard) => {
    setShowcaseCards((prev) => {
      const exists = prev.some((c) => c.id === newCard.id);
      if (exists) {
        return prev.map((c) => (c.id === newCard.id ? newCard : c));
      }
      return [newCard, ...prev];
    });

    // Auto add to own binder
    if (!savedCardIds.includes(newCard.id)) {
      setSavedCardIds((prev) => [...prev, newCard.id]);
    }

    // Save persistently to backend database
    try {
      await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCard)
      });
    } catch (e) {
      console.error('Failed to sync card to server DB:', e);
    }
  };

  // Delete card from showcase (Admin feature - Persistent DB)
  const handleDeleteCard = async (cardId: string) => {
    sound.playClick();
    setShowcaseCards((prev) => prev.filter((c) => c.id !== cardId));
    setSavedCardIds((prev) => prev.filter((id) => id !== cardId));

    try {
      await fetch(`/api/cards/${encodeURIComponent(cardId)}`, {
        method: 'DELETE'
      });
    } catch (e) {
      console.error('Failed to delete card on server:', e);
    }
  };

  // Delete individual comment from card (Admin feature - Persistent DB)
  const handleDeleteComment = async (cardId: string, commentId: string) => {
    sound.playClick();
    setShowcaseCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          return {
            ...c,
            comments: c.comments.filter((cm) => cm.id !== commentId)
          };
        }
        return c;
      })
    );

    try {
      await fetch(`/api/cards/${encodeURIComponent(cardId)}/comments/${encodeURIComponent(commentId)}`, {
        method: 'DELETE'
      });
    } catch (e) {
      console.error('Failed to delete comment on server:', e);
    }
  };

  // Reset to default sample cards (Persistent DB)
  const handleResetCardsToDefault = async () => {
    sound.playFanfare();
    setShowcaseCards(INITIAL_SHOWCASE_CARDS);
    setSavedCardIds([]);

    try {
      await fetch('/api/cards/reset-default', { method: 'POST' });
    } catch (e) {
      console.error('Failed to reset cards on server:', e);
    }
  };

  // Admin login success
  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setIsAdminLoginOpen(false);
    setIsAdminDashboardOpen(true);
  };

  // Admin logout
  const handleAdminLogout = () => {
    sound.playClick();
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('miniu_admin_session');
    }
    setIsAdminLoggedIn(false);
    setIsAdminDashboardOpen(false);
  };

  // Open admin flow
  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setIsAdminDashboardOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  // Vote for a card in showcase (Persistent DB)
  const handleVoteCard = async (cardId: string, category: VoteCategory) => {
    // Optimistic UI update
    setShowcaseCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          return {
            ...c,
            votes: {
              ...c.votes,
              [category]: (c.votes[category] || 0) + 1
            }
          };
        }
        return c;
      })
    );

    try {
      await fetch(`/api/cards/${encodeURIComponent(cardId)}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category })
      });
    } catch (e) {
      console.error('Failed to register vote on server:', e);
    }
  };

  // Add comment to a card (Persistent DB)
  const handleAddComment = async (cardId: string, commentText: string, emoji: string) => {
    const newComment = {
      id: `cm-${Date.now()}`,
      author: founderName || '익명 친구',
      text: commentText,
      emoji: emoji || '👏',
      createdAt: new Date().toISOString()
    };

    // Optimistic update
    setShowcaseCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          return {
            ...c,
            comments: [...c.comments, newComment]
          };
        }
        return c;
      })
    );

    try {
      await fetch(`/api/cards/${encodeURIComponent(cardId)}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: founderName || '익명 친구',
          text: commentText,
          emoji: emoji || '👏'
        })
      });
    } catch (e) {
      console.error('Failed to post comment to server:', e);
    }
  };

  // Toggle card save in binder
  const handleToggleSaveCard = (cardId: string) => {
    setSavedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  // Reset votes (for teachers - Persistent DB)
  const handleResetVotes = async () => {
    setShowcaseCards((prev) =>
      prev.map((c) => ({
        ...c,
        votes: { creative: 0, innovation: 0, visual: 0, funny: 0, invest: 0 }
      }))
    );

    try {
      await fetch('/api/cards/reset-votes', { method: 'POST' });
    } catch (e) {
      console.error('Failed to reset votes on server:', e);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/20 to-slate-100 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentStep={currentStep}
        onSelectStep={(step) => setCurrentStep(step)}
        onOpenAdmin={handleOpenAdmin}
        isAdmin={isAdminLoggedIn}
        onReset={handleResetAll}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {currentStep === 1 && (
          <Step1PersonaQuiz
            founderName={founderName}
            onChangeFounderName={setFounderName}
            schoolOrClass={schoolOrClass}
            onChangeSchoolOrClass={setSchoolOrClass}
            selectedPersona={selectedPersona}
            onSelectPersona={setSelectedPersona}
            onNextStep={() => setCurrentStep(2)}
          />
        )}

        {currentStep === 2 && (
          <Step2IdeaGacha
            persona={selectedPersona || PERSONAS.creator}
            founderName={founderName}
            selectedItem={selectedItem}
            onSelectItem={setSelectedItem}
            onNextStep={() => setCurrentStep(3)}
          />
        )}

        {currentStep === 3 && (
          <Step3BrandingStudio
            persona={selectedPersona || PERSONAS.creator}
            item={
              selectedItem || {
                title: '취향 저격 감성 DIY 키트',
                tagline: '일상에 특별한 감성을 선물하는 라이프스타일 굿즈',
                category: '라이프스타일',
                problem: '기성품으로는 나만의 개성을 표현하기 어려움',
                solution: '커스텀 모듈형 디자인',
                target: '1020 세대',
                revenueModel: '키트 판매 & 리필 구독',
                icon: 'Sparkles',
                vibe: '감성'
              }
            }
            founderName={founderName}
            branding={branding}
            onChangeBranding={setBranding}
            onNextStep={() => setCurrentStep(4)}
          />
        )}

        {currentStep === 4 && (
          <Step4PitchBuilder
            persona={selectedPersona || PERSONAS.creator}
            item={
              selectedItem || {
                title: '취향 저격 감성 DIY 키트',
                tagline: '일상에 특별한 감성을 선물하는 라이프스타일 굿즈',
                category: '라이프스타일',
                problem: '기성품으로는 나만의 개성을 표현하기 어려움',
                solution: '커스텀 모듈형 디자인',
                target: '1020 세대',
                revenueModel: '키트 판매 & 리필 구독',
                icon: 'Sparkles',
                vibe: '감성'
              }
            }
            founderName={founderName}
            branding={branding}
            pitch={pitch}
            onChangePitch={setPitch}
            onNextStep={() => setCurrentStep(5)}
          />
        )}

        {currentStep === 5 && (
          <Step5CardShowcase
            founderName={founderName}
            schoolOrClass={schoolOrClass}
            persona={selectedPersona || PERSONAS.creator}
            item={
              selectedItem || {
                title: '취향 저격 감성 DIY 키트',
                tagline: '일상에 특별한 감성을 선물하는 라이프스타일 굿즈',
                category: '라이프스타일',
                problem: '기성품으로는 나만의 개성을 표현하기 어려움',
                solution: '커스텀 모듈형 디자인',
                target: '1020 세대',
                revenueModel: '키트 판매 & 리필 구독',
                icon: 'Sparkles',
                vibe: '감성'
              }
            }
            branding={branding}
            pitch={pitch || `저는 ${branding.brandName}의 대표 ${founderName || '창업가'}입니다.`}
            onAddToClassroom={handleAddToClassroom}
            onGoToClassroom={() => setCurrentStep(6)}
          />
        )}

        {currentStep === 6 && (
          <Step6ClassroomHall
            cards={showcaseCards}
            onVoteCard={handleVoteCard}
            onAddComment={handleAddComment}
            savedCardIds={savedCardIds}
            onToggleSaveCard={handleToggleSaveCard}
            isAdmin={isAdminLoggedIn}
            onDeleteCard={handleDeleteCard}
            onDeleteComment={handleDeleteComment}
            onOpenAdmin={handleOpenAdmin}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/80 bg-white/80 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>미니유공방 '창업가' 진로체험 — AI와 함께 만드는 나의 퍼스널 브랜드</span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAdmin}
              className="text-rose-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>🛡️ 관리자 {isAdminLoggedIn ? '(활성)' : '로그인'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal (Password: 0410) */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Full Admin Dashboard Modal */}
      <AdminDashboardModal
        isOpen={isAdminDashboardOpen}
        onClose={() => setIsAdminDashboardOpen(false)}
        onLogout={handleAdminLogout}
        cards={showcaseCards}
        onDeleteCard={handleDeleteCard}
        onDeleteComment={handleDeleteComment}
        onResetVotes={handleResetVotes}
        onResetToDefaultCards={handleResetCardsToDefault}
      />
    </div>
  );
}

