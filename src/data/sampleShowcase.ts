import { BusinessCard } from '../types';
import { PERSONAS } from './personas';

export const INITIAL_SHOWCASE_CARDS: BusinessCard[] = [
  {
    id: 'card-sample-1',
    founderName: '이지우',
    schoolOrClass: '미니유 진로 1반',
    persona: PERSONAS.creator,
    item: {
      title: '감성 무드 룸스프레이 & 사운드 DIY',
      tagline: '그날의 감정과 기억을 향기와 LP 앰비언스 사운드로 조향하는 키트',
      category: '감성 라이프스타일',
      problem: '지친 하루 끝에 온전한 힐링과 나만의 휴식 공간을 만들기 어려움',
      solution: '천연 아로마 향료와 QR 코드로 연동되는 감성 ASMR 앰비언스 음악 제공',
      target: '학업 스트레스를 힐링하고 싶은 청소년 및 20대',
      revenueModel: '월간 테마 향기 리필 구독 & 특별 한정판 조향 키트 판매',
      difficulty: '신선함',
      icon: 'Sparkles',
      vibe: '감성/힐링'
    },
    branding: {
      brandName: '아틀리에 루나 (Atelier Luna)',
      brandEnglish: 'Atelier Luna',
      slogan: '달빛이 머무는 밤, 당신의 마음에 가장 포근한 온도를',
      meaning: '달의 고요한 위로(Luna)와 나만의 작은 작업실(Atelier)의 만남',
      primaryColor: '#8B5CF6',
      secondaryColor: '#EC4899',
      accentColor: '#FDE047',
      logoEmoji: '🌙',
      logoShape: 'circle',
      logoStyle: 'premium',
      fontStyle: 'serif',
      emblemPattern: 'glow'
    },
    pitch: '저는 아틀리에 루나의 대표 이지우입니다. 하루를 버텨내느라 지친 친구들을 위해, 향기와 사운드가 어우러진 나만의 힐링 공간을 선물합니다.',
    createdAt: '2026-08-25T14:20:00Z',
    cardTheme: 'hologram',
    votes: {
      creative: 14,
      innovation: 8,
      visual: 22,
      funny: 3,
      invest: 11
    },
    comments: [
      { id: 'c1', author: '박민서', text: '패키지랑 브랜드 이름 너무 예뻐요! 꼭 사서 방에 두고 싶어요 💜', emoji: '✨', createdAt: '2026-08-25T14:25:00Z' },
      { id: 'c2', author: '김도윤', text: '사운드랑 향을 같이 연동한다는 아이디어가 대박이네요!', emoji: '🎧', createdAt: '2026-08-25T15:10:00Z' }
    ]
  },
  {
    id: 'card-sample-2',
    founderName: '김준혁',
    schoolOrClass: '미니유 진로 1반',
    persona: PERSONAS.explorer,
    item: {
      title: '스마트 폐우산 재활용 방수 백팩',
      tagline: '버려지는 우산 원단으로 만드는 초경량 힙색 & 방수 굿즈',
      category: '친환경 패션 테크',
      problem: '비 올 때마다 수없이 버려지는 일회용/고장난 비닐 우산 폐기물 문제',
      solution: '우산 원단의 고성능 방수 기능을 활용해 개성 넘치는 패션 굿즈로 업사이클링',
      target: '힙한 스트릿 패션과 환경 보호를 동시에 즐기는 1020 세대',
      revenueModel: '온라인 드롭 판매 및 폐우산 기부 시 리워드 할인 쿠폰 제공',
      difficulty: '도전적',
      icon: 'Leaf',
      vibe: '힙합/에코'
    },
    branding: {
      brandName: '레인스톰 (RainStorm Re:)',
      brandEnglish: 'RainStorm Re:',
      slogan: '비 내린 뒤 버려진 것들이 세상에서 가장 힙한 날개가 된다',
      meaning: '거센 비바람(Storm)을 뚫고 다시 태어난(Re:) 지속가능한 패션',
      primaryColor: '#06B6D4',
      secondaryColor: '#10B981',
      accentColor: '#F59E0B',
      logoEmoji: '⚡',
      logoShape: 'hexagon',
      logoStyle: 'cyber',
      fontStyle: 'mono',
      emblemPattern: 'grid'
    },
    pitch: '저는 레인스톰의 대표 김준혁입니다. 매년 버려지는 4천만 개의 우산을 세상에서 하나뿐인 초경량 스트릿 백팩으로 부활시킵니다!',
    createdAt: '2026-08-25T14:40:00Z',
    cardTheme: 'neon-cyber',
    votes: {
      creative: 18,
      innovation: 25,
      visual: 12,
      funny: 5,
      invest: 19
    },
    comments: [
      { id: 'c3', author: '최서연', text: '가방 디자인 실물로 나오면 바로 살게요!! 완판 각 🔥', emoji: '🎒', createdAt: '2026-08-25T15:02:00Z' },
      { id: 'c4', author: '정우진', text: '폐우산 기부하면 할인해주는 비즈니스 모델이 획기적입니다.', emoji: '💡', createdAt: '2026-08-25T15:30:00Z' }
    ]
  },
  {
    id: 'card-sample-3',
    founderName: '박하은',
    schoolOrClass: '미니유 진로 2반',
    persona: PERSONAS.connector,
    item: {
      title: '청소년 갓생 멘토링 메이트',
      tagline: '혼자 하면 3일 만에 포기하는 습관, 또래 크루와 매일 챌린지!',
      category: '커뮤니티 에듀테크',
      problem: '공부나 운동, 독서 습관을 혼자 지속하기 어렵고 쉽게 지침',
      solution: '비슷한 목표를 가진 또래 4명이 한 팀이 되어 보증금을 걸고 보상받는 습관 앱',
      target: '작심삼일을 극복하고 자기계발을 원하는 중·고등학생',
      revenueModel: '챌린지 성공 리워드 수수료 및 명문대 선배 스페셜 멘토링 패스',
      difficulty: '신선함',
      icon: 'HeartHandshake',
      vibe: '동기부여'
    },
    branding: {
      brandName: '루틴메이트 (RoutineMate)',
      brandEnglish: 'RoutineMate',
      slogan: '함께라면 작심삼일은 끝, 내일의 내가 반짝이는 습관',
      meaning: '매일의 일상 루틴(Routine)을 가장 친한 친구(Mate)와 함께 성장시키다',
      primaryColor: '#F59E0B',
      secondaryColor: '#EA580C',
      accentColor: '#3B82F6',
      logoEmoji: '🤝',
      logoShape: 'shield',
      logoStyle: 'playful',
      fontStyle: 'sans',
      emblemPattern: 'dots'
    },
    pitch: '저는 루틴메이트 대표 박하은입니다. 혼자서는 외로웠던 공부와 운동 습관을, 서로 응원하는 최고의 또래 메이트들과 함께 재미있는 게임으로 바꿉니다!',
    createdAt: '2026-08-25T15:15:00Z',
    cardTheme: 'dark-gold',
    votes: {
      creative: 9,
      innovation: 15,
      visual: 11,
      funny: 8,
      invest: 24
    },
    comments: [
      { id: 'c5', author: '이서준', text: '친구들이랑 같이 시험 기간에 쓰면 진짜 성적 오를 것 같아요 ㅋㅋㅋ', emoji: '📖', createdAt: '2026-08-25T15:40:00Z' }
    ]
  },
  {
    id: 'card-sample-4',
    founderName: '윤서아',
    schoolOrClass: '미니유 진로 2반',
    persona: PERSONAS.analyst,
    item: {
      title: 'AI 급식 영양 & 매점 간식 맞춤 추천기',
      tagline: '오늘 점심 메뉴 사진 찍으면 부족한 영양소 분석해 매점 간식 추천',
      category: '스마트 푸드 테크',
      problem: '성장기 학생들의 불균형한 식습관과 당류 과다 섭취',
      solution: '식판 사진 한 장으로 영양 밸런스를 측정하고 딱 맞는 건강 간식 가이드',
      target: '건강과 체력을 챙기고 싶은 10대 학생 및 학부모',
      revenueModel: '학교 매점 키오스크 제휴 수수료 및 헬시 스낵 큐레이션',
      difficulty: '신선함',
      icon: 'Utensils',
      vibe: '스마트'
    },
    branding: {
      brandName: '뉴트리픽 (NutriPick AI)',
      brandEnglish: 'NutriPick AI',
      slogan: '맛있게 먹고 스마트하게 채우는 나의 건강한 한 끼',
      meaning: '영양(Nutrition)을 AI가 꼼꼼하게 골라준다(Pick)는 똑똑한 솔루션',
      primaryColor: '#2563EB',
      secondaryColor: '#10B981',
      accentColor: '#F59E0B',
      logoEmoji: '🥗',
      logoShape: 'circle',
      logoStyle: 'modern',
      fontStyle: 'display',
      emblemPattern: 'glow'
    },
    pitch: '저는 뉴트리픽의 대표 윤서아입니다. AI 비전 기술로 식판을 분석해 학생들의 영양 불균형을 해결하고 가장 즐거운 맞춤형 식문화를 만듭니다.',
    createdAt: '2026-08-25T15:30:00Z',
    cardTheme: 'clean-white',
    votes: {
      creative: 17,
      innovation: 21,
      visual: 15,
      funny: 12,
      invest: 18
    },
    comments: [
      { id: 'c6', author: '한지민', text: '매점에서 뭐 먹을지 매일 고민인데 진짜 필요한 앱이에요 🍔', emoji: '👍', createdAt: '2026-08-25T15:55:00Z' }
    ]
  }
];
