import { StartupItem } from '../types';

export const STARTUP_IDEAS_DATABASE: StartupItem[] = [
  // 1 ~ 6: 감성 크리에이터 & 굿즈/라이프스타일
  {
    title: '스마트 감성 무드등 DIY 키트',
    tagline: '원하는 디자인 모듈로 매일 분위기를 바꾸는 감성 조명',
    category: '감성 라이프스타일',
    problem: '천편일률적인 기성 조명은 나만의 방 분위기를 살리기 어려움',
    solution: '모듈형 아크릴 패널과 컬러 팔레트를 갈아 끼우는 감성 DIY 조명',
    target: '방 꾸미기와 힐링 무드를 즐기는 1020 세대',
    revenueModel: 'DIY 키트 판매 및 시즌별 디자인 패널 정기구독',
    difficulty: '감성',
    icon: 'Sparkles',
    vibe: '감성/힐링'
  },
  {
    title: 'AI 퍼스널 향기 조향 디퓨저',
    tagline: '오늘의 기분과 날씨에 맞춰 AI가 레시피를 조합하는 맞춤 향수',
    category: '뷰티 & 라이프스타일',
    problem: '매일 기분이 다른데 하나의 향수만 쓰기에는 아쉬움',
    solution: '기분 상태와 날씨를 선택하면 4가지 베이스 오일을 스마트하게 블렌딩',
    target: '나만의 시그니처 향과 감성을 중시하는 Z세대',
    revenueModel: '스마트 조향 디바이스 및 리필 카트리지 배송',
    difficulty: '트렌디',
    icon: 'Sparkles',
    vibe: '뷰티/감성'
  },
  {
    title: '나만의 버추얼 캐릭터 굿즈 팩토리',
    tagline: '내가 그린 그림 한 장으로 1분 만에 3D 아크릴 키링 제작',
    category: '콘텐츠 & 굿즈',
    problem: '나만의 캐릭터 굿즈를 소량 제작하려면 단가가 비싸고 주문이 복잡함',
    solution: '스마트폰 사진을 올리면 AI가 즉시 3D 목업화하여 1개부터 주문 제작',
    target: '그림 그리기와 덕질, 다꾸(다이어리 꾸미기)를 좋아하는 학생',
    revenueModel: '개인 맞춤 굿즈 제작 및 캐릭터 라이선스 마켓',
    difficulty: '신선함',
    icon: 'Palette',
    vibe: '크리에이티브'
  },
  {
    title: '소리 풍경(Soundscape) 수면 오르골',
    tagline: '내가 좋아하는 소리들을 믹스해 물리 오르골로 듣는 힐링 머신',
    category: '멘탈케어 & 웰니스',
    problem: '학업 스트레스와 불면으로 깊은 잠을 이루기 힘듦',
    solution: '빗소리, 모닥불, 연필 소리를 조합하여 펀칭 카드형 물리 오르골로 재생',
    target: '편안한 휴식과 숙면을 원하는 학생 및 직장인',
    revenueModel: '오르골 본체 및 감성 멜로디 카드 팩 판매',
    difficulty: '감성',
    icon: 'Music',
    vibe: '힐링/웰니스'
  },
  {
    title: 'AR 감성 포토카드 앨범 (메모리팝)',
    tagline: '포토카드를 비추면 그날의 짧은 영상과 음성이 재생되는 마법',
    category: '미디어 & 포토',
    problem: '인쇄된 종이 사진만으로는 당시의 생생한 감동을 담기 부족함',
    solution: 'AR 마커 증강현실 기술로 실물 사진에 짧은 숏폼 영상을 입힘',
    target: '친구들과의 추억이나 아이돌 덕질을 기록하는 10대',
    revenueModel: 'AR 포토카드 인화 서비스 및 프리미엄 테마 구독',
    difficulty: '트렌디',
    icon: 'Sparkles',
    vibe: '미디어/팬덤'
  },
  {
    title: '반려식물 마음 번역 화분 (플랜토크)',
    tagline: '물이 필요할 땐 표정으로, 햇빛이 좋을 땐 귀여운 노래로 표현',
    category: '스마트 홈 & 플랜트',
    problem: '물을 언제 줘야 할지 몰라 반려식물을 자주 말라죽게 만듦',
    solution: '토양 수분/조도 센서를 귀여운 OLED 디스플레이 이모지로 표현',
    target: '식집사(식물 집사)를 꿈꾸는 초보 가드너',
    revenueModel: '스마트 화분 기기 판매 및 반려식물 키트 정기배송',
    difficulty: '도전성',
    icon: 'Leaf',
    vibe: '친환경/라이프'
  },

  // 7 ~ 12: 논리 분석가 & 테크 솔루션 / 에듀테크
  {
    title: 'AI 오답 역발상 퀴즈 배틀 (스마트노트)',
    tagline: '내가 자주 틀리는 문제 유형만 골라 친구와 1:1 실시간 퀴즈 대결',
    category: 'AI 에듀테크',
    problem: '혼자 하는 오답 정리는 지루하고 동기부여가 잘 안 됨',
    solution: '시험지 사진을 찍으면 AI가 유사 변형 퀴즈를 생성해 배틀 게임화',
    target: '재미있게 시험공부를 하고 성적을 올리고 싶은 학생',
    revenueModel: '프리미엄 AI 문제 은행 구독 및 학원 B2B 솔루션',
    difficulty: '도전성',
    icon: 'Laptop',
    vibe: '테크/교육'
  },
  {
    title: 'Z세대 용돈 투자 시뮬레이션 (틴머니랩)',
    tagline: '가상 화폐로 시작하는 현실 경제 공부와 소비 습관 트래커',
    category: '핀테크 & 금융교육',
    problem: '어릴 때부터 금융과 투자 감각을 기르고 싶지만 배울 곳이 마땅치 않음',
    solution: '실제 주가 데이터를 바탕으로 가상 포트폴리오를 굴리는 청소년 금융 게임',
    target: '용돈 관리와 경제/주식에 관심이 많은 10대 청소년',
    revenueModel: '금융기관 제휴 수수료 및 프리미엄 경제 리포트 구독',
    difficulty: '논리적',
    icon: 'TrendingUp',
    vibe: '금융/전략'
  },
  {
    title: 'AI 코딩 버그 헌터 & 시각화 툴',
    tagline: '에러 코드를 넣으면 오류 원인을 만화와 흐름도로 직관적으로 설명',
    category: 'SW 개발 & 교육',
    problem: '영어로 된 복잡한 에러 메시지 때문에 코딩 입문자가 쉽게 포기함',
    solution: '코딩 에러의 원인과 데이터 흐름을 시각적 다이어그램으로 자동 변환',
    target: '코딩을 배우기 시작한 청소년 및 초보 프로그래머',
    revenueModel: '개발자 툴 SaaS 월 구독 및 학교 코딩 교육 라이선스',
    difficulty: '도전성',
    icon: 'Laptop',
    vibe: '테크/개발'
  },
  {
    title: '시간 관리 타이머 퀘스트 (타임퀘스트)',
    tagline: '공부한 시간만큼 내 RPG 캐릭터가 몬스터를 물리치는 보상 타이머',
    category: '생산성 & 게이미피케이션',
    problem: '스마트폰 유혹 때문에 집중을 지속하기 어렵고 딴짓을 하게 됨',
    solution: '스마트폰을 엎어두고 공부할 때만 경험치가 쌓여 캐릭터가 성장하는 앱',
    target: '공부 집중력을 올리고 도파민을 공부로 전환하고 싶은 학생',
    revenueModel: '인앱 아이템 결제 및 스터디 그룹 프리미엄 룸',
    difficulty: '트렌디',
    icon: 'Target',
    vibe: '생산성/게임'
  },
  {
    title: 'AI 발표 자세 & 음성 스피치 코치',
    tagline: '발표 연습 영상을 올리면 시선, 목소리 톤, 발음까지 10초 만에 피드백',
    category: 'AI 스피치 & 역량강화',
    problem: '반 친구들 앞이나 면접에서 발표할 때 긴장되고 불안함',
    solution: '카메라와 마이크로 자세, 시선 처리, "어...", "음..." 추임새를 실시간 분석',
    target: '수행평가 발표나 면접을 준비하는 학생 및 수험생',
    revenueModel: 'AI 발표 코칭 횟수권 및 학교 B2B 연수 패키지',
    difficulty: '신선함',
    icon: 'Sparkles',
    vibe: '에듀테크/AI'
  },
  {
    title: '스마트 독서 요약 마인드맵 (북위키)',
    tagline: '두꺼운 책 한 권을 1장의 인터랙티브 관계도로 시각화',
    category: '지식 & 콘텐츠',
    problem: '방대한 독서록이나 교과서 내용을 한눈에 정리하기 어려움',
    solution: 'AI가 책의 핵심 쟁점과 인물 관계도를 브레인스토밍 노드로 자동 구성',
    target: '독서 활동과 탐구 보고서를 작성하는 학생',
    revenueModel: '마인드맵 템플릿 다운로드 및 프리미엄 도서 요약 구독',
    difficulty: '논리적',
    icon: 'Lightbulb',
    vibe: '지식/인사이트'
  },

  // 13 ~ 18: 소통 연결러 & 커뮤니티 / 네트워킹
  {
    title: '온라인 취미 교환 살롱 (루키클럽)',
    tagline: '내가 잘하는 1가지를 알려주고 친구에게 새로운 취미 1가지를 배우는 곳',
    category: '소셜 & 커뮤니티',
    problem: '학원 외에는 마음 맞는 친구와 새로운 취미를 함께할 커뮤니티가 부족함',
    solution: '그림, 악기, 댄스, 큐브 등 서로의 재능을 교환하는 1:1 라이브 소모임',
    target: '새로운 친구를 사귀고 재능을 나누고 싶은 10대',
    revenueModel: '호스트 수수료 및 오프라인 원데이 클래스 키트 연계',
    difficulty: '소통형',
    icon: 'HeartHandshake',
    vibe: '소통/네트워킹'
  },
  {
    title: '고민 나눔 익명 라디오 (마음우체통)',
    tagline: '털어놓기 힘든 일상의 고민을 따뜻한 DJ 음성으로 읽어주는 힐링 오디오',
    category: '멘탈케어 & 오디오',
    problem: '부모님이나 친구에게도 말 못 할 고민을 안전하게 털어놓을 곳이 없음',
    solution: '익명 사연을 보내면 공감 AI DJ가 음악과 함께 따뜻한 편지를 읽어줌',
    target: '위로와 따뜻한 공감이 필요한 청소년',
    revenueModel: '프리미엄 힐링 음악 사운드팩 및 전문 심리상담사 매칭',
    difficulty: '감성',
    icon: 'Music',
    vibe: '공감/힐링'
  },
  {
    title: '학교 동아리 매칭 & 축제 기획 플랫폼',
    tagline: '근처 학교 동아리들과 연합 공연 및 프로젝트를 원클릭으로 주최',
    category: '청소년 문화 & 이벤트',
    problem: '다른 학교 동아리와 교류하거나 대규모 연합 축제를 열기 어려움',
    solution: '밴드, 댄스, 보드게임 동아리 프로필을 탐색하고 연합 이벤트를 개설',
    target: '전국 중·고등학교 학생회 및 동아리 부원',
    revenueModel: '공연장/장비 대여 제휴 수수료 및 티켓팅 플랫폼 수수료',
    difficulty: '트렌디',
    icon: 'Users',
    vibe: '문화/페스티벌'
  },
  {
    title: '반려동물 산책 메이트 & 펫 플레이그라운드',
    tagline: '동네에서 성향이 비슷한 강아지 친구를 매칭해 함께 산책하는 소셜앱',
    category: '펫 소셜 & 라이프',
    problem: '우리 집 강아지가 외로워하지만 다른 강아지와 어울리기 무서워함',
    solution: '견종, 성격, 산책 코스 데이터를 매칭해 성향이 맞는 반려견 친구 연결',
    target: '반려견을 키우는 펫팸족 가족',
    revenueModel: '산책 용품 커머스 및 펫 프렌들리 카페 쿠폰 제휴',
    difficulty: '신선함',
    icon: 'HeartHandshake',
    vibe: '소셜/펫'
  },
  {
    title: '보드게임 룰 마스터 & 팟 모집기',
    tagline: '복잡한 룰북 읽지 마세요! AI가 질문에 답해주고 플레이어 번개 모집',
    category: '게임 & 소셜',
    problem: '보드게임 규칙을 읽기 귀찮고 인원수 맞추기가 어려움',
    solution: '상황별 룰을 음성으로 즉각 판정해주고 실시간 동네 보드게임 팟 생성',
    target: '보드게임과 오프라인 모임을 즐기는 청소년 & 대학생',
    revenueModel: '보드게임 카페 공간 제휴 및 신작 보드게임 프로모션',
    difficulty: '신선함',
    icon: 'Sparkles',
    vibe: '게임/엔터'
  },
  {
    title: '세대 공감 인생 인터뷰 아카이브 (할머니의 레시피)',
    tagline: '조부모님의 옛날이야기와 비법 요리를 인터뷰북으로 제작해 선물',
    category: '패밀리 & 스토리텔링',
    problem: '가족 간의 대화가 줄어들고 어르신들의 소중한 인생 경험이 잊혀짐',
    solution: '질문 큐카드를 따라 인터뷰하면 AI가 1권의 아름다운 자서전으로 편집',
    target: '조부모님께 뜻깊은 효도 선물을 드리고 싶은 손자·손녀',
    revenueModel: '하드커버 실물 자서전 인쇄 제작비 및 패밀리 구독',
    difficulty: '감성',
    icon: 'HeartHandshake',
    vibe: '가족/소통'
  },

  // 19 ~ 24: 실험 탐험가 & 신기술 로보틱스 / 인터랙션
  {
    title: '나만의 AI 드론 축구 코딩 키트',
    tagline: '손바닥만 한 미니 드론을 직접 조립하고 자율주행 축구 경기 출전!',
    category: '로보틱스 & 스포츠테크',
    problem: '드론은 조작이 어렵고 단순 비행은 금방 싫증남',
    solution: '블록 코딩으로 공을 감지해 골대로 돌진하는 AI 미니 드론 축구',
    target: '드론과 로봇, 공학 제작을 좋아하는 청소년',
    revenueModel: '드론 부품 키트 판매 및 전국 청소년 드론 축구 리그 주최',
    difficulty: '도전성',
    icon: 'Rocket',
    vibe: '신기술/스포츠'
  },
  {
    title: '모션 인식 VR 홈트레이닝 리듬 복싱',
    tagline: '웹캠만 있으면 방구석이 화려한 네온 복싱 링으로 변신!',
    category: 'VR/AR & 헬스테크',
    problem: '비싼 VR 기기 없이도 온몸을 쓰며 신나게 운동하고 싶음',
    solution: '스마트폰/노트북 카메라의 실시간 관절 인식을 이용한 리듬 복싱 게임',
    target: '운동을 지루해하고 재미있게 다이어트/체력 관리를 하고 싶은 학생',
    revenueModel: '인기 K-POP 음원 팩 구독 및 프리미엄 스테이지 해금',
    difficulty: '도전성',
    icon: 'Rocket',
    vibe: '액티비티/테크'
  },
  {
    title: '스마트폰 3D 홀로그램 인터랙티브 극장',
    tagline: '피라미드 필름 하나로 내 스마트폰 속에 3D 입체 캐릭터가 춤춘다!',
    category: '미디어 & 인터랙션',
    problem: '기존의 2D 화면 영상은 입체감과 몰입감이 떨어짐',
    solution: '저비용 홀로그램 반사 키트와 홀로그램 전용 3D 캐릭터 렌더링 앱',
    target: '3D 입체 영상과 신기한 테크 장난감을 좋아하는 학생',
    revenueModel: 'DIY 홀로그램 키트 판매 및 K-POP 홀로그램 콘텐츠 판매',
    difficulty: '신선함',
    icon: 'Sparkles',
    vibe: '비주얼/테크'
  },
  {
    title: '스마트 자전거 후방 위험 감지 라이더',
    tagline: '뒤에서 다가오는 차량을 초음파 센서로 감지해 핸들 진동으로 경고',
    category: '스마트 모빌리티 & 안전',
    problem: '자전거/킥보드를 탈 때 뒤에서 오는 차나 행인을 확인하기 위험함',
    solution: '안장 밑 센서 모듈이 사각지대 위험을 핸들 햅틱 진동 및 LED로 알림',
    target: '자전거/킥보드로 통학하는 청소년 및 라이더',
    revenueModel: '스마트 안전 모듈 디바이스 판매 및 자전거 보험 제휴',
    difficulty: '도전성',
    icon: 'Rocket',
    vibe: '모빌리티/안전'
  },
  {
    title: 'AI 스마트 터치 장갑 & 제스처 리모컨',
    tagline: '손가락을 튕기면 음악이 바뀌고, 주먹을 쥐면 조명이 켜지는 마법',
    category: '웨어러블 테크',
    problem: '겨울철이나 요리할 때 장갑을 벗고 스마트폰을 터치하기 불편함',
    solution: '전도성 직물과 모션 센서로 손동작만으로 가전과 스마트폰을 제어',
    target: '얼리어답터 및 웨어러블 디바이스 매니아',
    revenueModel: '스마트 장갑 완성품 판매 및 커스텀 제스처 앱 구독',
    difficulty: '도전성',
    icon: 'Rocket',
    vibe: '웨어러블/미래'
  },
  {
    title: '식물 전류로 켜지는 친환경 바이오 조명',
    tagline: '화분에 꽂아두면 식물의 광합성 미생물 에너지로 불을 밝히는 친환경 램프',
    category: '바이오테크 & 에너지',
    problem: '일회용 배터리 사용으로 인한 중금속 오염과 탄소 배출',
    solution: '토양 속 미생물 연료전지(MFC) 기술을 이용해 은은한 무드등 전력 생산',
    target: '과학 실험과 친환경 미래 기술에 관심 있는 학생',
    revenueModel: '바이오 에너지 과학 교구 키트 및 인테리어 조명 판매',
    difficulty: '도전성',
    icon: 'Leaf',
    vibe: '바이오/에너지'
  },

  // 25 ~ 29: 트렌드 기획자 & 팝업/패션/숏폼 미디어
  {
    title: '숏폼 챌린지 즉석 팝업 스튜디오 (숏츠박스)',
    tagline: '1분 만에 인싸 챌린지 댄스 조명과 특수효과로 릴스 촬영 끝!',
    category: '숏폼 미디어 & 공간',
    problem: '방에서 혼자 숏폼을 찍으면 조명도 어둡고 특수효과 연출이 어려움',
    solution: '인기 챌린지 BGM에 맞춰 조명이 춤추고 360도 회전 카메라가 찍어주는 부스',
    target: '틱톡/릴스/쇼츠 제작을 즐기는 1020 크리에이터',
    revenueModel: '무인 팝업 부스 이용료 및 챌린지 음원 프로모션 광고',
    difficulty: '트렌디',
    icon: 'Sparkles',
    vibe: '엔터/트렌드'
  },
  {
    title: '모디슈머(Modisumer) DIY 편의점 레시피 키트',
    tagline: 'SNS에서 난리 난 꿀조합 편의점 꿀맛 레시피를 한 상자에 쏙!',
    category: 'F&B & 트렌드 푸드',
    problem: '유행하는 레시피를 따라 하려면 여러 재료를 따로 사서 버려지는 양이 많음',
    solution: '불닭 + 치즈 + 삼각김밥 등 검증된 꿀조합 황금비율 재료만 소분 패키징',
    target: '맛있는 음식과 트렌디한 먹방 챌린지를 좋아하는 학생',
    revenueModel: '편의점 유통 납품 및 월간 히트 레시피 박스 배송',
    difficulty: '트렌디',
    icon: 'Coffee',
    vibe: '푸드/트렌드'
  },
  {
    title: 'AI 퍼스널 컬러 기반 스마트 패션 코디네이터',
    tagline: '내 옷장 속 옷들을 사진 찍으면 오늘의 날씨와 TPO에 맞는 룩북 추천',
    category: '패션 & AI 스타일링',
    problem: '옷은 많은데 아침마다 "오늘 뭐 입지?" 고민하느라 지각함',
    solution: '내 얼굴 피부 톤과 보유한 옷 데이터를 결합해 최적의 힙한 핏 제안',
    target: '패션에 관심이 많고 매일 멋지게 옷을 입고 싶은 1020',
    revenueModel: '브랜드 의류 쇼핑몰 큐레이션 커미션 및 VIP 스타일링 구독',
    difficulty: '트렌디',
    icon: 'Palette',
    vibe: '패션/스타일'
  },
  {
    title: '무한 변신 그래픽 e-잉크 스니커즈',
    tagline: '스마트폰 터치 한 번으로 운동화 옆면 일러스트 패턴이 바뀐다!',
    category: '패션테크 & 스니커즈',
    problem: '새 운동화를 매번 살 수 없는데 기분마다 다른 신발을 신고 싶음',
    solution: '초저전력 플렉서블 전자종이(E-Ink)를 신발 외피에 적용해 패턴 변경',
    target: '스트릿 패션과 한정판 신발을 사랑하는 스니커헤드',
    revenueModel: '스마트 스니커즈 본체 판매 및 유명 아티스트 그래픽 마켓',
    difficulty: '도전성',
    icon: 'Sparkles',
    vibe: '패션/테크'
  },
  {
    title: '감정 상태별 플레이리스트 음료 캔 (무드캔)',
    tagline: '캔 뚜껑의 QR을 찍으면 지금 마시는 음료와 어울리는 인디 음악 스트리밍',
    category: 'F&B & 컬처',
    problem: '음료수를 마실 때 오감을 자극하는 특별한 감성 경험이 부족함',
    solution: '‘새벽 감성 탄산수’, ‘시험 끝 축하 에이드’ 등 콘셉트별 음료와 음악의 결합',
    target: '감성 카페와 음악 플레이리스트를 즐겨 듣는 Z세대',
    revenueModel: '스페셜티 음료 판매 및 신인 뮤지션 음원 마케팅 협업',
    difficulty: '감성',
    icon: 'Music',
    vibe: 'F&B/음악'
  },

  // 30 ~ 34: 에코 체인저 & 친환경 / 업사이클링 / ESG 사회혁신
  {
    title: '학교 급식 에코 잔반 제로 챌린지 (푸드히어로)',
    tagline: '식판 사진 AI 인증으로 잔반 줄이고 학급 대항전으로 치킨 파티!',
    category: '친환경 & 에듀테크',
    problem: '매일 학교 급식에서 버려지는 음식물 쓰레기와 온실가스 문제',
    solution: '식판 전/후 사진을 AI가 분석해 잔반율 제로를 달성하면 에코 포인트 적립',
    target: '전국 초·중·고등학생 및 탄소중립 실천 학교',
    revenueModel: '학교/교육청 B2B 라이선스 및 친환경 기업 리워드 후원',
    difficulty: '사회혁신',
    icon: 'Leaf',
    vibe: '친환경/ESG'
  },
  {
    title: '버려지는 폐교복 & 체육복 업사이클링 힙색',
    tagline: '추억이 담긴 졸업생 교복을 세상에 단 하나뿐인 트렌디한 스트릿 가방으로!',
    category: '업사이클링 패션',
    problem: '졸업할 때 멀쩡한 교복이 그대로 버려져 심각한 섬유 쓰레기 발생',
    solution: '교복 체크무늬와 엠블럼을 해체 재조합하여 감각적인 스트릿 백팩/파우치 제작',
    target: '친환경 가치소비와 개성 있는 스트릿 패션을 즐기는 학생',
    revenueModel: '업사이클링 제품 판매 및 학교 단체 졸업 기념 굿즈 수주',
    difficulty: '감성',
    icon: 'Palette',
    vibe: '업사이클/패션'
  },
  {
    title: '폐플라스틱 뚜껑 즉석 사출 굿즈 메이커',
    tagline: '페트병 뚜껑 5개를 넣으면 눈앞에서 예쁜 독도 강치 키링으로 재탄생',
    category: '자원순환 & 메이커스',
    problem: '분리배출을 해도 플라스틱이 실제로 어떻게 재활용되는지 체감하기 어려움',
    solution: '소형 분쇄/사출기를 통해 학생들이 모은 뚜껑을 즉석에서 기념품으로 교환',
    target: '학교 축제, 환경 페스티벌, 지자체 체험 부스',
    revenueModel: '부스 렌탈 패키지 및 금형 몰드 맞춤 제작',
    difficulty: '사회혁신',
    icon: 'Leaf',
    vibe: '메이커/친환경'
  },
  {
    title: '시각장애인을 위한 촉각 AI 미술관 (터치아트)',
    tagline: '명화를 3D 양각 질감과 실감 나는 입체 오디오로 손끝으로 감상하는 키트',
    category: '배리어프리 & 예술테크',
    problem: '시각장애인은 미술관의 시각 예술 작품을 감상할 기회가 턱없이 부족함',
    solution: '3D 프린팅 텍스처와 공간 음향 해설로 손으로 만지며 느끼는 명화 키트',
    target: '특수학교, 미술관, 배리어프리 교육 프로그램',
    revenueModel: '미술관 B2B 렌탈 및 공공기관 교육 보급 사업',
    difficulty: '사회혁신',
    icon: 'HeartHandshake',
    vibe: '배리어프리/임팩트'
  },
  {
    title: '동네 길고양이 스마트 급식소 & 안심 케어 (냥이쉘터)',
    tagline: '태양광 스마트 쉼터로 밥자리 청결 유지와 AI 중성화(TNR) 개체 수 모니터링',
    category: '동물 복지 & 소셜임팩트',
    problem: '길고양이 사료 배식 갈등과 청결 문제, 로드킬 위험',
    solution: '태양광 온열 쉼터 및 사료 자동 디스펜서로 위생적 공존 환경 구축',
    target: '캣맘, 동물보호 단체 및 공존을 원하는 지자체 주민',
    revenueModel: '사료 기업 후원 매칭 및 냥이 굿즈 펀딩',
    difficulty: '사회혁신',
    icon: 'HeartHandshake',
    vibe: '동물복지/ESG'
  }
];
