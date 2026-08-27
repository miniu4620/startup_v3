import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: '주말 일상 & 몰입',
    question: '주말에 시간 가는 줄 모르고 푹 빠져서 하는 일은?',
    scenario: '방해받지 않는 나만의 자유 시간, 나의 손과 눈은 어디로 향할까?',
    iconName: 'Clock',
    options: [
      {
        id: '1a',
        text: '그림 그리기, 음악 작곡, 영상 편집이나 방 꾸미기',
        subtext: '머릿속 상상을 시각적/감성적 작품으로 표현할 때 가장 행복해요.',
        emoji: '🎨',
        personaPoints: { creator: 3, trendsetter: 1 }
      },
      {
        id: '1b',
        text: '새로 나온 IT 기기 리뷰, 신기한 코딩/조립 튜토리얼 뜯어보기',
        subtext: '원리가 궁금해서 직접 뜯어보고 테스트해봐야 직성이 풀려요.',
        emoji: '🔬',
        personaPoints: { explorer: 3, analyst: 1 }
      },
      {
        id: '1c',
        text: '친구들과 디스코드/카톡으로 수다 떨며 재미있는 모임 주최하기',
        subtext: '사람들과 소통하고 함께 어울릴 때 에너지가 가득 차올라요.',
        emoji: '💬',
        personaPoints: { connector: 3, ecoChanger: 1 }
      },
      {
        id: '1d',
        text: '유튜브/인스타 돋보기에서 요즘 뜨는 핫플, 신상 유행 파헤치기',
        subtext: '요즘 뭐가 유행하는지 캐치하고 왜 인기 있는지 분석해요.',
        emoji: '📱',
        personaPoints: { trendsetter: 3, creator: 1 }
      }
    ]
  },
  {
    id: 2,
    category: '친구들의 시선 & 매력',
    question: '친구들이 나에게 가장 자주 물어보거나 부탁하는 것은?',
    scenario: '친구들이 "너 이거 진짜 잘하잖아!"라며 나를 찾는 이유는?',
    iconName: 'Users',
    options: [
      {
        id: '2a',
        text: '"PPT 디자인 좀 봐줘!" / "인스타 피드 사진 좀 골라줘!"',
        subtext: '남다른 미적 감각과 감성 센스를 인정받고 있어요.',
        emoji: '✨',
        personaPoints: { creator: 3, trendsetter: 1 }
      },
      {
        id: '2b',
        text: '"시험 범위 정리한 요약본 있어?" / "이 수학/문제 어떻게 풀어?"',
        subtext: '핵심을 꿰뚫는 논리와 깔끔한 요약정리 능력이 돋보여요.',
        emoji: '📑',
        personaPoints: { analyst: 3, explorer: 1 }
      },
      {
        id: '2c',
        text: '"나 요즘 이런 고민이 있어..." / "우리 어디서 모일까?"',
        subtext: '따뜻한 경청과 분위기를 주도하는 리더십이 있어요.',
        emoji: '👂',
        personaPoints: { connector: 3, ecoChanger: 1 }
      },
      {
        id: '2d',
        text: '"요즘 유행하는 거 뭐 있어?" / "이 옷 어디서 샀어?"',
        subtext: '남들보다 반 박자 빠른 트렌드 감각을 자랑해요.',
        emoji: '🛍️',
        personaPoints: { trendsetter: 3, creator: 1 }
      }
    ]
  },
  {
    id: 3,
    category: '가치관 & 소비',
    question: '깜짝 창업 지원금 10만 원이 손에 쥐어졌다면?',
    scenario: '내 프로젝트를 위해 자유롭게 쓸 수 있는 첫 시드머니가 생겼다!',
    iconName: 'Coins',
    options: [
      {
        id: '3a',
        text: '고급 스케치북, 감성 폰트, 디자인 도구 구독에 투자한다.',
        subtext: '결과물의 퀄리티를 최상으로 끌어올리는 것이 최우선!',
        emoji: '🖌️',
        personaPoints: { creator: 3 }
      },
      {
        id: '3b',
        text: '소형 아두이노 키트, 3D 프린팅 재료 등 시제품 부품을 산다.',
        subtext: '당장 작동하는 시제품을 직접 만들어봐야죠.',
        emoji: '⚙️',
        personaPoints: { explorer: 3, analyst: 1 }
      },
      {
        id: '3c',
        text: '친환경 제로웨이스트 키트나 유기견 후원 굿즈를 구매해 연구한다.',
        subtext: '사회에 긍정적인 가치를 주는 착한 비즈니스를 탐구해요.',
        emoji: '🌱',
        personaPoints: { ecoChanger: 3, connector: 1 }
      },
      {
        id: '3d',
        text: '엑셀 가계부를 켜고 가장 수익률이 높은 재테크/원가 계산을 한다.',
        subtext: '돈의 흐름을 파악하고 안정적인 수익 모델을 먼저 고민해요.',
        emoji: '📈',
        personaPoints: { analyst: 3 }
      }
    ]
  },
  {
    id: 4,
    category: '축제 & 부스 프로젝트',
    question: '학교 축제나 플리마켓에서 부스를 열 때 내가 맡고 싶은 역할은?',
    scenario: '우리 팀만의 부스를 대성공으로 이끌기 위한 나의 포지션은?',
    iconName: 'Store',
    options: [
      {
        id: '4a',
        text: '입구 간판과 포스터, 굿즈 패키지를 감각적으로 디자인하는 총괄 비주얼 디렉터',
        subtext: '지나가는 사람들의 시선을 단숨에 사로잡는 비주얼 담당!',
        emoji: '🎨',
        personaPoints: { creator: 3, trendsetter: 1 }
      },
      {
        id: '4b',
        text: '마이크를 잡고 손님들을 끌어모으고, 팀원들의 사기를 북돋우는 MC & 홍보 담당',
        subtext: '넘치는 텐션과 친화력으로 대기 줄을 2배로 늘려요.',
        emoji: '🎤',
        personaPoints: { connector: 3, trendsetter: 1 }
      },
      {
        id: '4c',
        text: '원가 계산, 재고 파악, 예상 매출과 결제 시스템을 꼼꼼하게 관리하는 CFO',
        subtext: '단 1원의 오차도 허용하지 않는 철저한 숫자 관리자!',
        emoji: '🧮',
        personaPoints: { analyst: 3 }
      },
      {
        id: '4d',
        text: '재활용 페트병 화분 만들기나 환경 퀴즈 등 의미 있는 체험 프로그램을 기획하는 디렉터',
        subtext: '단순히 물건을 파는 걸 넘어 뜻깊은 기억을 선물해요.',
        emoji: '🌍',
        personaPoints: { ecoChanger: 3, connector: 1 }
      }
    ]
  },
  {
    id: 5,
    category: '관찰력 & 시선',
    question: '길을 걷거나 새로운 동네를 방문했을 때 가장 먼저 눈에 띄는 것은?',
    scenario: '익숙한 거리에서도 나만의 창업가 렌즈를 통해 보이는 것은?',
    iconName: 'Eye',
    options: [
      {
        id: '5a',
        text: '독특한 폰트의 감성 간판, 카페 인테리어, 컬러 조합',
        subtext: '디자인의 조화로움과 공간이 주는 분위기에 매료돼요.',
        emoji: '🖼️',
        personaPoints: { creator: 3 }
      },
      {
        id: '5b',
        text: '사람들이 길게 줄 서 있는 팝업스토어와 요즘 유행하는 디저트',
        subtext: '"왜 저게 떴을까?" 대중의 심리와 유행 코드를 파악해요.',
        emoji: '🍩',
        personaPoints: { trendsetter: 3, connector: 1 }
      },
      {
        id: '5c',
        text: '무인 자판기나 배달 로봇, 스마트 키오스크 등 새로운 기술 시스템',
        subtext: '자동화 시스템과 첨단 기술이 작동하는 방식을 관찰해요.',
        emoji: '🤖',
        personaPoints: { explorer: 3, analyst: 1 }
      },
      {
        id: '5d',
        text: '골목에 버려진 쓰레기, 휠체어 진입이 어려운 턱 등 개선이 필요한 문제점',
        subtext: '불편한 점을 보면 "어떻게 더 좋게 바꿀 수 있을까?" 고민해요.',
        emoji: '♿',
        personaPoints: { ecoChanger: 3, analyst: 1 }
      }
    ]
  },
  {
    id: 6,
    category: '위기 대처 & 팀워크',
    question: '팀 프로젝트 중 예상치 못한 돌발 상황이 생겼을 때 나의 행동은?',
    scenario: '마감 하루 전, 준비했던 계획에 큰 차질이 생겼다!',
    iconName: 'AlertCircle',
    options: [
      {
        id: '6a',
        text: '"괜찮아, 다 방법이 있어!" 팀원들을 다독이고 멘탈을 케어해준다.',
        subtext: '팀의 화합과 긍정적인 분위기가 최고의 해결책이라 믿어요.',
        emoji: '🫂',
        personaPoints: { connector: 3, ecoChanger: 1 }
      },
      {
        id: '6b',
        text: '침착하게 원인을 분석하고 플랜 B 체크리스트를 즉시 작성한다.',
        subtext: '당황하지 않고 논리적인 프로세스로 차근차근 수습해요.',
        emoji: '📝',
        personaPoints: { analyst: 3, explorer: 1 }
      },
      {
        id: '6c',
        text: '"그럼 이 참에 완전 새로운 방식으로 질러보자!" 파격적인 대안을 바로 시도한다.',
        subtext: '위기를 오히려 기발한 반전의 기회로 바꿔버려요.',
        emoji: '⚡',
        personaPoints: { explorer: 3, creator: 1 }
      },
      {
        id: '6d',
        text: '요즘 핫한 밈이나 재치 있는 스토리텔링으로 위기를 유쾌하게 포장한다.',
        subtext: '오히려 사람들의 호기심을 끄는 흥미진진한 에피소드로 전환해요.',
        emoji: '🎭',
        personaPoints: { trendsetter: 3, creator: 1 }
      }
    ]
  },
  {
    id: 7,
    category: '미래의 대표실',
    question: '10년 뒤 내가 차린 스타트업의 대표실 풍경은 어떤 모습일까?',
    scenario: '미래의 성공한 창업가 나 자신! 내가 일하는 공간은?',
    iconName: 'Building',
    options: [
      {
        id: '7a',
        text: '햇살이 쏟아지는 통창과 감각적인 아트 오브제, LP 음악이 흐르는 아틀리에',
        subtext: '영감이 샘솟는 아름다운 나만의 창작 스튜디오',
        emoji: '☕',
        personaPoints: { creator: 3, trendsetter: 1 }
      },
      {
        id: '7b',
        text: '3대의 대형 모니터에 글로벌 실시간 지표와 그래프가 띄워진 스마트 관제실',
        subtext: '숫자와 데이터로 세계 시장의 흐름을 지휘하는 베이스캠프',
        emoji: '🖥️',
        personaPoints: { analyst: 3 }
      },
      {
        id: '7c',
        text: '벽면 전체가 화이트보드이고 3D 프린터와 프로토타입 부품이 가득한 실험실',
        subtext: '매일 새로운 아이디어를 뚝딱뚝딱 만드는 메이커 스페이스',
        emoji: '🛠️',
        personaPoints: { explorer: 3 }
      },
      {
        id: '7d',
        text: '초록 식물이 가득한 온실 정원과 텀블러 리필 바가 있는 에코 오피스',
        subtext: '자연과 사람이 공존하며 선한 영향력을 뿜어내는 힐링 공간',
        emoji: '🌿',
        personaPoints: { ecoChanger: 3, connector: 1 }
      }
    ]
  },
  {
    id: 8,
    category: '창업 모토 & 비전',
    question: '나의 브랜드를 세상에 선보일 때 가장 가슴 뛰는 한 마디는?',
    scenario: '내 회사의 첫 제품이 세상에 출시되는 순간, 나의 마음가짐은?',
    iconName: 'Compass',
    options: [
      {
        id: '8a',
        text: '"세상에 없던 아름다움으로 사람들의 일상에 감동을 선물하자!"',
        subtext: '감성과 예술적 영감을 나누는 것이 나의 존재 이유예요.',
        emoji: '🌟',
        personaPoints: { creator: 3 }
      },
      {
        id: '8b',
        text: '"불필요한 비효율을 없애고, 가장 스마트한 세상을 만들자!"',
        subtext: '완벽한 시스템과 데이터로 일상을 혁신하고 싶어요.',
        emoji: '🎯',
        personaPoints: { analyst: 3, explorer: 1 }
      },
      {
        id: '8c',
        text: '"사람과 사람을 따뜻하게 연결하고, 모두가 함께 웃게 만들자!"',
        subtext: '외로움을 지우고 끈끈한 유대감을 형성하는 것이 목표예요.',
        emoji: '🤝',
        personaPoints: { connector: 3 }
      },
      {
        id: '8d',
        text: '"지구의 내일을 지키고, 다음 세대에 부끄럽지 않은 변화를 만들자!"',
        subtext: '지속 가능한 지구와 더 나은 사회를 위한 발걸음이에요.',
        emoji: '🌍',
        personaPoints: { ecoChanger: 3 }
      }
    ]
  }
];
