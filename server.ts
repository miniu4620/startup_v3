import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Persistent Showcase Cards Database (File-backed)
const DATA_DIR = path.join(process.cwd(), "data");
const CARDS_FILE = path.join(DATA_DIR, "showcase_cards.json");

const SEED_CARDS = [
  {
    id: "card-sample-1",
    founderName: "이지우",
    schoolOrClass: "미니유 진로 1반",
    persona: {
      type: "creator",
      title: "반짝이는 감성 크리에이터",
      keyword: "예술·디자인·굿즈·감성",
      icon: "Palette",
      color: "from-pink-500 to-rose-500",
      description: "세상에 없던 아름다운 비주얼과 감성적인 굿즈로 사람들의 마음에 따뜻한 위로를 전하는 창작자"
    },
    item: {
      title: "감성 무드 룸스프레이 & 사운드 DIY",
      tagline: "그날의 감정과 기억을 향기와 LP 앰비언스 사운드로 조향하는 키트",
      category: "감성 라이프스타일",
      problem: "지친 하루 끝에 온전한 힐링과 나만의 휴식 공간을 만들기 어려움",
      solution: "천연 아로마 향료와 QR 코드로 연동되는 감성 ASMR 앰비언스 음악 제공",
      target: "학업 스트레스를 힐링하고 싶은 청소년 및 20대",
      revenueModel: "월간 테마 향기 리필 구독 & 특별 한정판 조향 키트 판매",
      difficulty: "신선함",
      icon: "Sparkles",
      vibe: "감성/힐링"
    },
    branding: {
      brandName: "아틀리에 루나",
      brandEnglish: "Atelier Luna",
      slogan: "달빛이 머무는 밤, 당신의 마음에 가장 포근한 온도를",
      meaning: "달의 고요한 위로(Luna)와 나만의 작은 작업실(Atelier)의 만남",
      primaryColor: "#8B5CF6",
      secondaryColor: "#EC4899",
      accentColor: "#FDE047",
      logoEmoji: "🌙",
      logoShape: "circle",
      logoStyle: "premium",
      fontStyle: "serif",
      emblemPattern: "glow"
    },
    pitch: "저는 아틀리에 루나의 대표 이지우입니다. 하루를 버텨내느라 지친 친구들을 위해, 향기와 사운드가 어우러진 나만의 힐링 공간을 선물합니다.",
    createdAt: "2026-08-25T14:20:00Z",
    cardTheme: "hologram",
    votes: {
      creative: 14,
      innovation: 8,
      visual: 22,
      funny: 3,
      invest: 11
    },
    comments: [
      { id: "c1", author: "박민서", text: "패키지랑 브랜드 이름 너무 예뻐요! 꼭 사서 방에 두고 싶어요 💜", emoji: "✨", createdAt: "2026-08-25T14:25:00Z" },
      { id: "c2", author: "김도윤", text: "사운드랑 향을 같이 연동한다는 아이디어가 대박이네요!", emoji: "🎧", createdAt: "2026-08-25T15:10:00Z" }
    ]
  },
  {
    id: "card-sample-2",
    founderName: "김준혁",
    schoolOrClass: "미니유 진로 1반",
    persona: {
      type: "explorer",
      title: "세상을 바꾸는 혁신 모험가",
      keyword: "테크·환경·모빌리티·도전",
      icon: "Rocket",
      color: "from-blue-500 to-indigo-600",
      description: "불편함을 참지 않고 새로운 기술과 용기로 세상을 더 편리하게 바꾸는 실천가"
    },
    item: {
      title: "스마트 폐우산 재활용 방수 백팩",
      tagline: "버려지는 우산 원단으로 만드는 초경량 힙색 & 방수 굿즈",
      category: "친환경 패션 테크",
      problem: "비 올 때마다 수없이 버려지는 일회용/고장난 비닐 우산 폐기물 문제",
      solution: "우산 원단의 고성능 방수 기능을 활용해 개성 넘치는 패션 굿즈로 업사이클링",
      target: "힙한 스트릿 패션과 환경 보호를 동시에 즐기는 1020 세대",
      revenueModel: "온라인 드롭 판매 및 폐우산 기부 시 리워드 할인 쿠폰 제공",
      difficulty: "도전적",
      icon: "Leaf",
      vibe: "힙합/에코"
    },
    branding: {
      brandName: "레인스톰",
      brandEnglish: "RainStorm Re:",
      slogan: "비 내린 뒤 버려진 것들이 세상에서 가장 힙한 날개가 된다",
      meaning: "거센 비바람(Storm)을 뚫고 다시 태어난(Re:) 지속가능한 패션",
      primaryColor: "#06B6D4",
      secondaryColor: "#10B981",
      accentColor: "#F59E0B",
      logoEmoji: "⚡",
      logoShape: "hexagon",
      logoStyle: "cyber",
      fontStyle: "mono",
      emblemPattern: "grid"
    },
    pitch: "저는 레인스톰의 대표 김준혁입니다. 매년 버려지는 4천만 개의 우산을 세상에서 하나뿐인 초경량 스트릿 백팩으로 부활시킵니다!",
    createdAt: "2026-08-25T14:40:00Z",
    cardTheme: "neon-cyber",
    votes: {
      creative: 18,
      innovation: 25,
      visual: 12,
      funny: 5,
      invest: 19
    },
    comments: [
      { id: "c3", author: "최서연", text: "가방 디자인 실물로 나오면 바로 살게요!! 완판 각 🔥", emoji: "🎒", createdAt: "2026-08-25T15:02:00Z" },
      { id: "c4", author: "정우진", text: "폐우산 기부하면 할인해주는 비즈니스 모델이 획기적입니다.", emoji: "💡", createdAt: "2026-08-25T15:30:00Z" }
    ]
  },
  {
    id: "card-sample-3",
    founderName: "박하은",
    schoolOrClass: "미니유 진로 2반",
    persona: {
      type: "connector",
      title: "마음을 잇는 소셜 링커",
      keyword: "커뮤니티·소통·나눔·행복",
      icon: "HeartHandshake",
      color: "from-amber-500 to-orange-500",
      description: "사람들의 외로움을 덜어주고, 서로를 따뜻하게 이어주는 가치 있는 플랫폼을 만드는 연결자"
    },
    item: {
      title: "청소년 갓생 멘토링 메이트",
      tagline: "혼자 하면 3일 만에 포기하는 습관, 또래 크루와 매일 챌린지!",
      category: "커뮤니티 에듀테크",
      problem: "공부나 운동, 독서 습관을 혼자 지속하기 어렵고 쉽게 지침",
      solution: "비슷한 목표를 가진 또래 4명이 한 팀이 되어 보증금을 걸고 보상받는 습관 앱",
      target: "작심삼일을 극복하고 자기계발을 원하는 중·고등학생",
      revenueModel: "챌린지 성공 리워드 수수료 및 명문대 선배 스페셜 멘토링 패스",
      difficulty: "신선함",
      icon: "HeartHandshake",
      vibe: "동기부여"
    },
    branding: {
      brandName: "루틴메이트",
      brandEnglish: "RoutineMate",
      slogan: "함께라면 작심삼일은 끝, 내일의 내가 반짝이는 습관",
      meaning: "매일의 일상 루틴(Routine)을 가장 친한 친구(Mate)와 함께 성장시키다",
      primaryColor: "#F59E0B",
      secondaryColor: "#EA580C",
      accentColor: "#3B82F6",
      logoEmoji: "🤝",
      logoShape: "shield",
      logoStyle: "playful",
      fontStyle: "sans",
      emblemPattern: "dots"
    },
    pitch: "저는 루틴메이트 대표 박하은입니다. 혼자서는 외로웠던 공부와 운동 습관을, 서로 응원하는 최고의 또래 메이트들과 함께 재미있는 게임으로 바꿉니다!",
    createdAt: "2026-08-25T15:15:00Z",
    cardTheme: "dark-gold",
    votes: {
      creative: 9,
      innovation: 15,
      visual: 11,
      funny: 8,
      invest: 24
    },
    comments: [
      { id: "c5", author: "이서준", text: "친구들이랑 같이 시험 기간에 쓰면 진짜 성적 오를 것 같아요 ㅋㅋㅋ", emoji: "📖", createdAt: "2026-08-25T15:40:00Z" }
    ]
  },
  {
    id: "card-sample-4",
    founderName: "윤서아",
    schoolOrClass: "미니유 진로 2반",
    persona: {
      type: "analyst",
      title: "날카로운 전략 브레인",
      keyword: "기획·데이터·솔루션·전략",
      icon: "BrainCircuit",
      color: "from-emerald-500 to-teal-600",
      description: "복잡한 문제를 체계적으로 분석하여 가장 효율적이고 완벽한 해결책을 제시하는 지략가"
    },
    item: {
      title: "AI 급식 영양 & 매점 간식 맞춤 추천기",
      tagline: "오늘 점심 메뉴 사진 찍으면 부족한 영양소 분석해 매점 간식 추천",
      category: "스마트 푸드 테크",
      problem: "성장기 학생들의 불균형한 식습관과 당류 과다 섭취",
      solution: "식판 사진 한 장으로 영양 밸런스를 측정하고 딱 맞는 건강 간식 가이드",
      target: "건강과 체력을 챙기고 싶은 10대 학생 및 학부모",
      revenueModel: "학교 매점 키오스크 제휴 수수료 및 헬시 스낵 큐레이션",
      difficulty: "신선함",
      icon: "Utensils",
      vibe: "스마트"
    },
    branding: {
      brandName: "뉴트리픽",
      brandEnglish: "NutriPick AI",
      slogan: "맛있게 먹고 스마트하게 채우는 나의 건강한 한 끼",
      meaning: "영양(Nutrition)을 AI가 꼼꼼하게 골라준다(Pick)는 똑똑한 솔루션",
      primaryColor: "#2563EB",
      secondaryColor: "#10B981",
      accentColor: "#F59E0B",
      logoEmoji: "🥗",
      logoShape: "circle",
      logoStyle: "modern",
      fontStyle: "display",
      emblemPattern: "glow"
    },
    pitch: "저는 뉴트리픽의 대표 윤서아입니다. AI 비전 기술로 식판을 분석해 학생들의 영양 불균형을 해결하고 가장 즐거운 맞춤형 식문화를 만듭니다.",
    createdAt: "2026-08-25T15:30:00Z",
    cardTheme: "clean-white",
    votes: {
      creative: 17,
      innovation: 21,
      visual: 15,
      funny: 12,
      invest: 18
    },
    comments: [
      { id: "c6", author: "한지민", text: "매점에서 뭐 먹을지 매일 고민인데 진짜 필요한 앱이에요 🍔", emoji: "👍", createdAt: "2026-08-25T15:55:00Z" }
    ]
  }
];

function ensureDataStorage() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(CARDS_FILE)) {
      fs.writeFileSync(CARDS_FILE, JSON.stringify(SEED_CARDS, null, 2), "utf-8");
    }
  } catch (err) {
    console.error("Error ensuring data storage:", err);
  }
}

function loadCardsFromStorage(): any[] {
  ensureDataStorage();
  try {
    const raw = fs.readFileSync(CARDS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading cards file:", e);
    return SEED_CARDS;
  }
}

function saveCardsToStorage(cards: any[]): boolean {
  ensureDataStorage();
  try {
    fs.writeFileSync(CARDS_FILE, JSON.stringify(cards, null, 2), "utf-8");
    return true;
  } catch (e) {
    console.error("Error writing cards file:", e);
    return false;
  }
}

// Initial check on server boot
ensureDataStorage();

// Initialize Gemini SDK with telemetry header
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Admin Password Verification Endpoint (0410)
app.post("/api/admin/verify", (req, res) => {
  const { password } = req.body;
  if (password === "0410") {
    return res.json({ success: true, token: `admin_token_${Date.now()}` });
  }
  return res.status(401).json({ success: false, message: "비밀번호가 일치하지 않습니다." });
});

// --- Showcase Cards Database Endpoints ---

// 1. Get all cards
app.get("/api/cards", (req, res) => {
  try {
    const cards = loadCardsFromStorage();
    res.json({ success: true, cards });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Publish/Update a business card
app.post("/api/cards", (req, res) => {
  try {
    const cardData = req.body;
    if (!cardData || !cardData.id) {
      return res.status(400).json({ success: false, message: "명함 데이터가 유효하지 않습니다." });
    }

    const cards = loadCardsFromStorage();
    const existingIndex = cards.findIndex((c: any) => c.id === cardData.id);

    if (existingIndex >= 0) {
      cards[existingIndex] = { ...cards[existingIndex], ...cardData };
    } else {
      cards.unshift(cardData);
    }

    saveCardsToStorage(cards);
    res.json({ success: true, card: cardData, total: cards.length });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Vote on a card
app.post("/api/cards/:id/vote", (req, res) => {
  try {
    const cardId = req.params.id;
    const { category } = req.body; // 'creative' | 'innovation' | 'visual' | 'funny' | 'invest'
    
    if (!category) {
      return res.status(400).json({ success: false, message: "투표 카테고리가 필요합니다." });
    }

    const cards = loadCardsFromStorage();
    const targetCard = cards.find((c: any) => c.id === cardId);

    if (!targetCard) {
      return res.status(404).json({ success: false, message: "명함을 찾을 수 없습니다." });
    }

    if (!targetCard.votes) {
      targetCard.votes = { creative: 0, innovation: 0, visual: 0, funny: 0, invest: 0 };
    }

    targetCard.votes[category] = (targetCard.votes[category] || 0) + 1;
    saveCardsToStorage(cards);

    res.json({ success: true, votes: targetCard.votes });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Add comment to a card
app.post("/api/cards/:id/comments", (req, res) => {
  try {
    const cardId = req.params.id;
    const { author, text, emoji } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: "댓글 내용을 입력해주세요." });
    }

    const cards = loadCardsFromStorage();
    const targetCard = cards.find((c: any) => c.id === cardId);

    if (!targetCard) {
      return res.status(404).json({ success: false, message: "명함을 찾을 수 없습니다." });
    }

    if (!targetCard.comments) {
      targetCard.comments = [];
    }

    const newComment = {
      id: `cm-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      author: author?.trim() || "익명 친구",
      text: text.trim(),
      emoji: emoji || "👏",
      createdAt: new Date().toISOString()
    };

    targetCard.comments.push(newComment);
    saveCardsToStorage(cards);

    res.json({ success: true, comment: newComment, comments: targetCard.comments });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Delete a card (Admin)
app.delete("/api/cards/:id", (req, res) => {
  try {
    const cardId = req.params.id;
    let cards = loadCardsFromStorage();
    cards = cards.filter((c: any) => c.id !== cardId);
    saveCardsToStorage(cards);

    res.json({ success: true, remaining: cards.length });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 6. Delete a specific comment from a card (Admin)
app.delete("/api/cards/:cardId/comments/:commentId", (req, res) => {
  try {
    const { cardId, commentId } = req.params;
    const cards = loadCardsFromStorage();
    const targetCard = cards.find((c: any) => c.id === cardId);

    if (targetCard && targetCard.comments) {
      targetCard.comments = targetCard.comments.filter((cm: any) => cm.id !== commentId);
      saveCardsToStorage(cards);
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 7. Reset all votes to 0 (Admin)
app.post("/api/cards/reset-votes", (req, res) => {
  try {
    const cards = loadCardsFromStorage();
    const updated = cards.map((c: any) => ({
      ...c,
      votes: { creative: 0, innovation: 0, visual: 0, funny: 0, invest: 0 }
    }));
    saveCardsToStorage(updated);

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 8. Reset to default initial seed cards (Admin)
app.post("/api/cards/reset-default", (req, res) => {
  try {
    saveCardsToStorage(SEED_CARDS);
    res.json({ success: true, cards: SEED_CARDS });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 1. Generate Startup Ideas (Gacha) based on Persona & Quiz Answers
app.post("/api/gemini/generate-items", async (req, res) => {
  try {
    const { personaTitle, personaKeywords, userInterests } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback curated creative items if API key is not set
      return res.json({
        items: [
          {
            title: "취향 저격 무드등 커스텀 키트",
            tagline: "내 방의 분위기를 코딩 없이 나만의 감성으로 디자인하다",
            category: "감성 굿즈 & 라이프스타일",
            problem: "획일화된 기성품 무드등은 개성을 표현하기 어려움",
            solution: "모듈형 아크릴과 감성 팔레트로 매일 바꾸는 조명 키트",
            target: "인테리어와 방 꾸미기를 좋아하는 1020 세대",
            revenueModel: "DIY 키트 판매 및 월간 디자인 리필 구독",
            difficulty: "보통",
            icon: "Sparkles",
            vibe: "감성/라이프스타일"
          },
          {
            title: "반려동물 마음 번역 일기앱",
            tagline: "우리 집 강아지/고양이의 표정을 AI로 기록하는 하루 일기",
            category: "반려동물 & AI 케어",
            problem: "반려동물이 무슨 생각을 하는지, 언제 아픈지 알기 어려움",
            solution: "사진과 행동 패턴을 분석해 귀여운 1인칭 일기로 바꿔주는 펫케어 앱",
            target: "반려동물을 가족처럼 아끼는 펫팸족",
            revenueModel: "프리미엄 건강 리포트 구독 및 맞춤 사료 큐레이션",
            difficulty: "신선함",
            icon: "HeartHandshake",
            vibe: "AI/테크"
          },
          {
            title: "급식 잔반 제로 챌린지 플랫폼",
            tagline: "친구들과 잔반 줄이고 학교 랭킹 올려 에코 포인트 획득!",
            category: "친환경 & 에듀테크",
            problem: "매일 버려지는 학교 급식 잔반과 환경 오염",
            solution: "급식 사진 인증 시 AI가 잔반을 판별하고 학급 대항 리워드 제공",
            target: "전국 초·중·고등학교 및 지자체 교육청",
            revenueModel: "학교 구독 B2B 라이선스 및 친환경 기업 스폰서십",
            difficulty: "사회혁신",
            icon: "Leaf",
            vibe: "ESG/친환경"
          }
        ]
      });
    }

    const prompt = `당신은 청소년 및 10대 대상 창업 멘토이자 아이디어 디렉터입니다.
학생의 창업가 유형: ${personaTitle} (키워드: ${personaKeywords})
학생의 관심사/성향 요약: ${userInterests || "창의적이고 재미있는 활동"}

이 학생에게 꼭 맞는, 신선하고 10대~청년층이 공감하며 직접 도전해볼 수 있는 '기발하고 트렌디한 창업 아이템 3개'를 추천해주세요.
각 아이템은 한국어로 쉽고 매력적으로 작성해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "아이템 명칭 (예: AI 업사이클링 패션 굿즈)" },
                  tagline: { type: Type.STRING, description: "한 줄 소개 문구" },
                  category: { type: Type.STRING, description: "카테고리 (예: 친환경 패션, AI 에듀테크 등)" },
                  problem: { type: Type.STRING, description: "해결하고자 하는 고객의 불편함/문제" },
                  solution: { type: Type.STRING, description: "이 아이템만의 기발한 해결책" },
                  target: { type: Type.STRING, description: "주요 타깃 고객" },
                  revenueModel: { type: Type.STRING, description: "돈을 버는 방법/수익 모델" },
                  difficulty: { type: Type.STRING, description: "신선함/도전성/감성 중 택1" },
                  icon: { type: Type.STRING, description: "추천 아이콘 (Sparkles, Rocket, HeartHandshake, Leaf, Palette, Laptop, Coffee, Music 중 1개)" },
                  vibe: { type: Type.STRING, description: "분위기 키워드 (예: 감성/힙합/테크/친환경)" }
                },
                required: ["title", "tagline", "category", "problem", "solution", "target", "revenueModel", "icon", "vibe"]
              }
            }
          },
          required: ["items"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error generating items:", error);
    res.status(500).json({ error: error.message || "Failed to generate items" });
  }
});

// 2. AI Brainstorm & Enhance Custom Idea
app.post("/api/gemini/enhance-idea", async (req, res) => {
  try {
    const { userIdea, personaTitle } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        enhancedItem: {
          title: `${userIdea} 넥스트`,
          tagline: `AI와 창의성을 더해 진화한 ${userIdea}`,
          category: "스마트 맞춤형 서비스",
          problem: "기존의 방식으로는 개인 맞춤형 경험을 제공하기 어려움",
          solution: "사용자 취향 데이터를 분석하여 초개인화된 가치를 전달",
          target: "새로운 라이프스타일을 추구하는 트렌드세터",
          revenueModel: "구독 멤버십 및 스페셜 에디션 판매",
          difficulty: "창의혁신",
          icon: "Sparkles",
          vibe: "트렌디"
        },
        coachFeedback: `"${userIdea}" 정말 훌륭하고 시의적절한 아이디어예요! ${personaTitle}의 강점을 살려 차별화 포인트를 극대화했습니다.`
      });
    }

    const prompt = `창업 멘토로서 학생이 제안한 창업 아이디어 "${userIdea}"(창업가 유형: ${personaTitle})를 구체화하고 매력적인 비즈니스 모델로 디벨롭해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            enhancedItem: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                tagline: { type: Type.STRING },
                category: { type: Type.STRING },
                problem: { type: Type.STRING },
                solution: { type: Type.STRING },
                target: { type: Type.STRING },
                revenueModel: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                icon: { type: Type.STRING },
                vibe: { type: Type.STRING }
              },
              required: ["title", "tagline", "category", "problem", "solution", "target", "revenueModel", "icon", "vibe"]
            },
            coachFeedback: { type: Type.STRING, description: "멘토의 따뜻하고 힘이 되는 조언 한마디 (2~3문장)" }
          },
          required: ["enhancedItem", "coachFeedback"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error enhancing idea:", error);
    res.status(500).json({ error: error.message || "Failed to enhance idea" });
  }
});

// 3. Generate Brand Naming, Slogans, and Logo Concepts
app.post("/api/gemini/generate-branding", async (req, res) => {
  try {
    const { itemTitle, itemCategory, itemTarget, personaTitle } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        brandNames: [
          { name: "루미나인 (LUMININE)", english: "LumiNine", meaning: "세상을 밝히는 빛(Lumi)과 완전함(9)의 조화" },
          { name: "모먼트랩 (MomentLab)", english: "MomentLab", meaning: "기억하고 싶은 특별한 순간들을 연구하는 브랜드" },
          { name: "어스웨이브 (EarthWave)", english: "EarthWave", meaning: "지구를 살리는 긍정적인 파동과 지속가능한 변화" }
        ],
        slogans: [
          "작은 아이디어로 일상의 온도를 1도 올립니다",
          "당신의 감성을 세상에 가장 선명하게 표현하는 법",
          "더 스마트하게, 더 따뜻하게, 우리 모두의 내일을 만듭니다"
        ],
        paletteSuggestions: [
          { primary: "#6366F1", secondary: "#A855F7", accent: "#EC4899", name: "사이버 네온 & 코스믹 바이올렛" },
          { primary: "#059669", secondary: "#10B981", accent: "#34D399", name: "에코 포레스트 & 민트 프레시" },
          { primary: "#EA580C", secondary: "#F59E0B", accent: "#FDE047", name: "선셋 오렌지 & 크리에이티브 골드" }
        ],
        emojis: ["✨", "🚀", "🌱", "💡", "🎨", "🌟"],
        logoDescription: "중앙에 빛나는 심볼과 모던한 타이포그래피가 어우러져 신뢰감과 창의성을 동시에 전달합니다."
      });
    }

    const prompt = `창업 아이템: "${itemTitle}" (카테고리: ${itemCategory}, 타깃: ${itemTarget}, 창업가 유형: ${personaTitle})
이 아이템을 위한 감각적인 브랜드 네이밍 후보 3개, 브랜드 슬로건 3개, 추천 컬러 팔레트 3종, 대표 이모지 6개를 추천해주세요.
브랜드명은 한글과 영문 표기, 깊이 있는 의미를 포함해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandNames: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "브랜드명 (한글+영문)" },
                  english: { type: Type.STRING, description: "영문 브랜드명" },
                  meaning: { type: Type.STRING, description: "이름에 담긴 의미와 스토리" }
                },
                required: ["name", "english", "meaning"]
              }
            },
            slogans: {
              type: Type.ARRAY,
              items: { type: Type.STRING, description: "간결하고 임팩트 있는 브랜드 슬로건" }
            },
            paletteSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  primary: { type: Type.STRING, description: "Hex 코드 (예: #4F46E5)" },
                  secondary: { type: Type.STRING, description: "Hex 코드" },
                  accent: { type: Type.STRING, description: "Hex 코드" },
                  name: { type: Type.STRING, description: "팔레트 테마명" }
                },
                required: ["primary", "secondary", "accent", "name"]
              }
            },
            emojis: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            logoDescription: { type: Type.STRING, description: "로고 심볼 디자인 팁 및 컨셉 설명" }
          },
          required: ["brandNames", "slogans", "paletteSuggestions", "emojis", "logoDescription"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error generating branding:", error);
    res.status(500).json({ error: error.message || "Failed to generate branding" });
  }
});

// 4. Generate Mini Elevator Pitches
app.post("/api/gemini/generate-pitches", async (req, res) => {
  try {
    const { founderName, brandName, itemTitle, problem, solution, target } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        pitches: [
          {
            style: "열정 임팩트형",
            template: `저는 [${brandName}]의 대표 [${founderName || "창업가"}]입니다. 저희는 [${problem || "일상의 불편함"}]으로 고민하는 [${target || "고객들"}]을 위해 [${solution || itemTitle}]으로 새로운 세상을 열어갑니다!`,
            fullText: `안녕하세요! 저는 ${brandName}의 대표 ${founderName || "홍길동"}입니다. 저희는 ${problem || "선택의 피로감"}으로 고민하는 사람들을 위해 ${solution || itemTitle}으로 쉽고 즐거운 혁신을 선물합니다.`
          },
          {
            style: "진정성 공감형",
            template: `누구나 한 번쯤 [${problem || "겪었던 고민"}]. [${brandName}]의 대표 [${founderName || "창업가"}]는 [${solution || itemTitle}]을 통해 사람들의 마음에 따뜻한 온기를 전합니다.`,
            fullText: `누구나 한 번쯤 겪었던 답답함. ${brandName}의 대표 ${founderName || "홍길동"}은 ${solution || itemTitle}을 통해 더 많은 이들의 일상을 따뜻하게 연결합니다.`
          },
          {
            style: "스마트 솔루션형",
            template: `데이터와 창의성의 결합! [${brandName}]의 대표 [${founderName || "창업가"}]는 [${target || "시장"}]의 문제를 [${solution || itemTitle}]이라는 솔루션으로 완벽히 해결합니다.`,
            fullText: `데이터와 창의성의 결합! ${brandName}의 대표 ${founderName || "홍길동"}은 ${target || "타깃층"}의 핵심 문제를 ${solution || itemTitle}이라는 스마트한 솔루션으로 완벽히 해결합니다.`
          }
        ]
      });
    }

    const prompt = `창업가 대표: ${founderName || "대표"}
브랜드명: ${brandName}
창업 아이템: ${itemTitle}
해결할 문제: ${problem}
해결 솔루션: ${solution}
타깃 고객: ${target}

10초 엘리베이터 피치 형식의 초안 3가지를 만들어주세요:
1) 열정 임팩트형 (에너지 넘치는 발표)
2) 진정성 공감형 (마음을 울리는 따뜻한 스토리)
3) 스마트 솔루션형 (논리적이고 명쾌한 비즈니스)` ;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pitches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  style: { type: Type.STRING, description: "스타일 명칭" },
                  template: { type: Type.STRING, description: "빈칸 []이 포함된 템플릿 문장" },
                  fullText: { type: Type.STRING, description: "완성된 예시 문장" }
                },
                required: ["style", "template", "fullText"]
              }
            }
          },
          required: ["pitches"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error generating pitches:", error);
    res.status(500).json({ error: error.message || "Failed to generate pitches" });
  }
});

// Vite middleware for development & static file server for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Mini-U Workshop Server] Running at http://localhost:${PORT}`);
  });
}

startServer();
