import { PersonaType } from '../types';

export const PERSONAS: Record<string, PersonaType> = {
  creator: {
    id: 'creator',
    title: '감성 크리에이터형',
    subtitle: 'Aesthetic Creator & Storyteller',
    badgeEmoji: '🎨',
    keywords: ['독창적 감성', '스토리텔러', '디테일 장인'],
    description: '세상에 없던 아름다움과 감성으로 사람들의 마음을 사로잡는 마법 같은 창작자! 시각적 매력과 독창적인 콘텐츠로 브랜드를 반짝이게 만듭니다.',
    strengths: [
      '차별화된 디자인 감각과 비주얼 스토리텔링',
      '고객의 감성을 자극하는 브랜드 브랜딩 능력',
      '트렌디하고 독특한 제품 기획력'
    ],
    bestPartner: '논리 분석가형 (현실적인 수치와 비즈니스 모델을 단단하게 잡아줌)',
    recommendedFields: ['디자인 굿즈', '미디어/콘텐츠', '패션 & 라이프스타일', '예술 테크'],
    stats: {
      creativity: 98,
      logic: 72,
      social: 84,
      execution: 80,
      trend: 92
    },
    color: '#8B5CF6',
    gradient: 'from-purple-600 via-pink-500 to-rose-400',
    lightBg: 'bg-purple-50 text-purple-700 border-purple-200',
    borderColor: 'border-purple-400',
    quote: '"감동을 주는 디자인 하나가 백 마디 말보다 더 강한 힘을 가집니다."'
  },
  analyst: {
    id: 'analyst',
    title: '논리 분석가형',
    subtitle: 'Strategic Data Architect',
    badgeEmoji: '📊',
    keywords: ['데이터 기반', '체계적 전략', '문제 해결사'],
    description: '빈틈없는 논리와 데이터 분석으로 숨겨진 시장의 기회를 포착하는 스마트한 전략가! 실현 가능성이 높은 탄탄한 비즈니스 모델을 설계합니다.',
    strengths: [
      '객관적인 데이터 분석과 시장 예측력',
      '치밀한 손익 계산과 비즈니스 구조화',
      '복잡한 문제를 단순하게 해결하는 시스템적 사고'
    ],
    bestPartner: '감성 크리에이터형 (딱딱한 데이터에 매력적인 생명을 불어넣어 줌)',
    recommendedFields: ['AI 솔루션', '핀테크/금융 플랫폼', '데이터 분석 툴', '스마트 에듀테크'],
    stats: {
      creativity: 74,
      logic: 99,
      social: 70,
      execution: 88,
      trend: 82
    },
    color: '#2563EB',
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    lightBg: 'bg-blue-50 text-blue-700 border-blue-200',
    borderColor: 'border-blue-400',
    quote: '"모든 문제 속에는 데이터가 가리키는 확실한 해결책이 존재합니다."'
  },
  connector: {
    id: 'connector',
    title: '소통 연결러형',
    subtitle: 'Community & Network Leader',
    badgeEmoji: '🤝',
    keywords: ['친화력 대장', '커뮤니티 파워', '공감 리더십'],
    description: '사람들의 마음을 열고 가치 있는 네트워크를 만드는 소통의 마스터! 고객의 목소리에 귀 기울이고 강력한 팬덤을 형성하는 리더입니다.',
    strengths: [
      '사람들의 고민을 듣고 공감하는 뛰어난 경청 능력',
      '열정적인 팀 빌딩과 협업 네트워킹',
      '입소문을 만드는 바이럴 마케팅 & 커뮤니티 파워'
    ],
    bestPartner: '실험 탐험가형 (새로운 기회를 적극적으로 함께 시도하고 확장함)',
    recommendedFields: ['커뮤니티 플랫폼', '소셜 매칭 서비스', '상담/멘토링', '이벤트/페스티벌'],
    stats: {
      creativity: 82,
      logic: 75,
      social: 99,
      execution: 84,
      trend: 88
    },
    color: '#F59E0B',
    gradient: 'from-amber-500 via-orange-500 to-rose-400',
    lightBg: 'bg-amber-50 text-amber-800 border-amber-200',
    borderColor: 'border-amber-400',
    quote: '"진정한 비즈니스는 사람과 사람 사이의 따뜻한 신뢰에서 시작됩니다."'
  },
  explorer: {
    id: 'explorer',
    title: '실험 탐험가형',
    subtitle: 'Pioneer & Rapid Prototyper',
    badgeEmoji: '🚀',
    keywords: ['거침없는 실행', '얼리어답터', '도전정신'],
    description: '실패를 두려워하지 않고 신기술과 새로운 도전을 거침없이 시도하는 모험가! 빠른 실행력(린 스타트업)으로 남들보다 한 발 앞서 나갑니다.',
    strengths: [
      '아이디어를 24시간 안에 프로토타입으로 만드는 추진력',
      '신기술(AI, 메타버스 등)을 빠르게 흡수하고 적용하는 감각',
      '넘어져도 오뚝이처럼 일어나는 불굴의 회복탄력성'
    ],
    bestPartner: '논리 분석가형 (과속할 때 브레이크를 밟아주고 방향을 점검해줌)',
    recommendedFields: ['하드웨어 로보틱스', 'VR/AR 인터랙션', '신기술 서비스', '게임/엔터테크'],
    stats: {
      creativity: 91,
      logic: 78,
      social: 76,
      execution: 98,
      trend: 94
    },
    color: '#DC2626',
    gradient: 'from-red-500 via-rose-500 to-amber-400',
    lightBg: 'bg-red-50 text-red-700 border-red-200',
    borderColor: 'border-red-400',
    quote: '"완벽함을 기다리기보다, 지금 당장 만들어서 세상에 던져봅니다!"'
  },
  trendsetter: {
    id: 'trendsetter',
    title: '트렌드 기획자형',
    subtitle: 'Trendsetter & Brand Planner',
    badgeEmoji: '✨',
    keywords: ['유행 선도', '대중적 직관', '히트 메이커'],
    description: '트렌드의 최전선에서 대중이 지금 당장 열광할 서비스와 상품을 기획하는 감각파! SNS 바이럴과 팝업스토어처럼 핫한 열풍을 주도합니다.',
    strengths: [
      'Z세대와 대중이 좋아하는 힙한 감성을 캐치하는 촉',
      '아이템을 상품화하고 포장하는 탁월한 머천다이징 감각',
      '짧은 숏폼과 미디어로 단숨에 화제를 모으는 기획력'
    ],
    bestPartner: '에코 체인저형 (트렌드에 선한 사회적 가치를 얹어 롱런하게 만듦)',
    recommendedFields: ['F&B 팝업', '패션 & 뷰티', '숏폼 미디어 커머스', '라이프스타일 브랜드'],
    stats: {
      creativity: 94,
      logic: 73,
      social: 89,
      execution: 87,
      trend: 99
    },
    color: '#06B6D4',
    gradient: 'from-cyan-500 via-teal-500 to-emerald-400',
    lightBg: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    borderColor: 'border-cyan-400',
    quote: '"유행을 따라가는 것이 아니라, 우리가 만드는 것이 곧 유행이 됩니다."'
  },
  ecoChanger: {
    id: 'ecoChanger',
    title: '에코 체인저형',
    subtitle: 'Impact & Social Innovator',
    badgeEmoji: '🌱',
    keywords: ['선한 영향력', '지속가능성', '가치 지향'],
    description: '환경과 사회 문제를 따뜻한 아이디어와 지속 가능한 솔루션으로 바꾸는 사회혁신가! 세상을 더 살기 좋은 곳으로 만드는 따뜻한 자본주의를 꿈꿉니다.',
    strengths: [
      '사회적 문제와 환경 이슈에 대한 깊은 공감과 책임감',
      '윤리적 소비와 친환경 가치를 전달하는 진정성 있는 설득력',
      '장기적인 비전과 지속 가능한 비즈니스 모델 구축'
    ],
    bestPartner: '트렌드 기획자형 (착한 아이디어를 세상 사람들이 앞다퉈 사게 만듦)',
    recommendedFields: ['업사이클링 친환경 굿즈', '소셜 임팩트', '비건/제로웨이스트', '공익 플랫폼'],
    stats: {
      creativity: 86,
      logic: 82,
      social: 92,
      execution: 85,
      trend: 84
    },
    color: '#10B981',
    gradient: 'from-emerald-500 via-green-500 to-teal-400',
    lightBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    borderColor: 'border-emerald-400',
    quote: '"우리의 비즈니스는 지구와 사람 모두에게 이로운 선물이 되어야 합니다."'
  }
};
