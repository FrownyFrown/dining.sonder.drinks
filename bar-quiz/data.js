// 설문 질문 데이터 (위트 있고 모호한 질문 8개)
const questions = [
  {
    id: "q1",
    category: "philosophy",
    questionText: "당신이 바에서 처음 주문할 때 가장 먼저 보는 것은?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "메뉴판의 가격", value: { price: 3, style: 1, taste: 1 } },
      { id: "a2", text: "옆 테이블 사람들이 뭘 마시는지", value: { price: 1, style: 3, taste: 2 } },
      { id: "a3", text: "바텐더의 손놀림", value: { price: 2, style: 2, taste: 3 } },
      { id: "a4", text: "메뉴판에 적힌 이름의 이상함", value: { price: 1, style: 3, taste: 2 } }
    ]
  },
  {
    id: "q2",
    category: "mood",
    questionText: "지금 당신의 기분을 색으로 표현한다면?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "핑크 - 로맨틱하고 달콤한", value: { sweet: 4, sour: 1, bitter: 1, sparkling: 2 } },
      { id: "a2", text: "블루 - 차분하고 시원한", value: { sweet: 2, sour: 2, bitter: 2, sparkling: 4 } },
      { id: "a3", text: "레드 - 뜨겁고 강렬한", value: { sweet: 1, sour: 3, bitter: 3, sparkling: 1 } },
      { id: "a4", text: "옐로우 - 밝고 경쾌한", value: { sweet: 3, sour: 4, bitter: 1, sparkling: 3 } }
    ]
  },
  {
    id: "q3",
    category: "personality",
    questionText: "파티에서 당신의 역할은?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "분위기 메이커 - 내가 없으면 파티가 시작 안 돼", value: { alcohol: 2, style: 3, taste: 2 } },
      { id: "a2", text: "관찰자 - 구석에서 모든 걸 지켜보는 타입", value: { alcohol: 1, style: 1, taste: 3 } },
      { id: "a3", text: "의외의 인물 - 조용해 보이지만 술 한 잔 하면 변신", value: { alcohol: 3, style: 2, taste: 2 } },
      { id: "a4", text: "조용한 존재감 - 있지만 없는 것 같은", value: { alcohol: 0, style: 1, taste: 1 } }
    ]
  },
  {
    id: "q4",
    category: "taste",
    questionText: "당신이 가장 싫어하는 맛은?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "너무 달아서 목이 아픈 맛", value: { sweet: -2, sour: 1, bitter: 1 } },
      { id: "a2", text: "씁쓸해서 얼굴이 찡그려지는 맛", value: { sweet: 1, sour: 1, bitter: -2 } },
      { id: "a3", text: "시큼해서 이가 시린 맛", value: { sweet: 1, sour: -2, bitter: 1 } },
      { id: "a4", text: "뭔가 모호해서 설명하기 어려운 맛", value: { sweet: 0, sour: 0, bitter: 0 } }
    ]
  },
  {
    id: "q5",
    category: "lifestyle",
    questionText: "당신의 주말 밤은 보통?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "집에서 넷플릭스와 함께", value: { alcohol: 1, style: 1, taste: 2 } },
      { id: "a2", text: "친구들과 바에서 수다", value: { alcohol: 2, style: 2, taste: 2 } },
      { id: "a3", text: "헬스장에서 운동", value: { alcohol: 3, style: 3, taste: 1 } },
      { id: "a4", text: "밤 늦게 게임하기", value: { alcohol: 0, style: 0, taste: 1 } }
    ]
  },
  {
    id: "q6",
    category: "philosophy",
    questionText: "술을 마실 때 가장 중요한 것은?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "분위기 - 분위기가 안 나면 맛도 없어", value: { style: 4, taste: 1, alcohol: 1 } },
      { id: "a2", text: "맛 - 맛이 이상하면 절대 못 마셔", value: { style: 1, taste: 4, alcohol: 1 } },
      { id: "a3", text: "효과 - 목적이 있어야 마시지", value: { style: 1, taste: 1, alcohol: 4 } },
      { id: "a4", text: "사진 - 인스타에 올릴 게 중요해", value: { style: 3, taste: 2, alcohol: 1 } }
    ]
  },
  {
    id: "q7",
    category: "abstract",
    questionText: "당신을 하나의 질감으로 표현한다면?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "부드러운 벨벳", value: { sweet: 3, sour: 1, bitter: 1, body: 2 } },
      { id: "a2", text: "거친 사포", value: { sweet: 1, sour: 2, bitter: 3, body: 4 } },
      { id: "a3", text: "미끄러운 비단", value: { sweet: 2, sour: 2, bitter: 2, body: 1 } },
      { id: "a4", text: "딱딱한 돌", value: { sweet: 1, sour: 1, bitter: 4, body: 3 } }
    ]
  },
  {
    id: "q8",
    category: "mystery",
    questionText: "만약 당신이 칵테일이라면 어떤 칵테일일까?",
    questionType: "single-choice",
    options: [
      { id: "a1", text: "이름만 들어도 궁금해지는 신비로운 칵테일", value: { style: 4, taste: 2, alcohol: 2 } },
      { id: "a2", text: "보기만 해도 기분 좋아지는 예쁜 칵테일", value: { style: 3, taste: 3, alcohol: 1 } },
      { id: "a3", text: "한 모금에 모든 걸 알 수 있는 강렬한 칵테일", value: { style: 1, taste: 2, alcohol: 4 } },
      { id: "a4", text: "천천히 음미해야 진가가 드러나는 칵테일", value: { style: 2, taste: 4, alcohol: 2 } }
    ]
  }
];

// 칵테일 데이터베이스
const drinks = [
  // A그룹: Short 칵테일 (도수 높음)
  {
    id: "cosmopolitan",
    name: "코스모폴리탄",
    group: "A",
    category: "short",
    description: "도시적인 세련미가 느껴지는 칵테일. 크랜베리의 상큼함과 핑크빛 무드가 매력적입니다.",
    tags: ["#도시적", "#세련미", "#크랜베리"],
    color: {
      type: "solid",
      value: "#E93B81"
    },
    alcoholContent: 20,
    tasteProfile: {
      sweet: 5,
      sour: 7,
      bitter: 2,
      body: 6,
      sparkling: 1
    },
    weights: {
      style: 3,
      taste: 3,
      alcohol: 4,
      sweet: 3,
      sour: 4,
      bitter: 1
    }
  },
  {
    id: "balalaika",
    name: "발랄라이카",
    group: "A",
    category: "short",
    description: "레몬의 강렬한 상큼함이 특징인 짜릿한 신맛의 칵테일입니다.",
    tags: ["#짜릿한", "#신맛", "#레몬"],
    color: {
      type: "solid",
      value: "#FFEB3B"
    },
    alcoholContent: 25,
    tasteProfile: {
      sweet: 2,
      sour: 9,
      bitter: 3,
      body: 5,
      sparkling: 1
    },
    weights: {
      style: 2,
      taste: 4,
      alcohol: 5,
      sweet: 1,
      sour: 5,
      bitter: 2
    }
  },
  {
    id: "limoncello-martini",
    name: "리몬첼로 마티니",
    group: "A",
    category: "short",
    description: "이탈리아 레몬 사탕 같은 달콤함이 느껴지는 디저트 칵테일입니다.",
    tags: ["#달콤한", "#디저트", "#레몬"],
    color: {
      type: "solid",
      value: "#FFF9C4"
    },
    alcoholContent: 22,
    tasteProfile: {
      sweet: 8,
      sour: 4,
      bitter: 1,
      body: 4,
      sparkling: 1
    },
    weights: {
      style: 3,
      taste: 4,
      alcohol: 4,
      sweet: 5,
      sour: 2,
      bitter: 0
    }
  },
  
  // B그룹: Long 칵테일 (도수 낮음/중간)
  {
    id: "sex-on-the-beach",
    name: "섹스 온 더 비치",
    group: "B",
    category: "long-peach",
    description: "화려하고 섹시한 이름의 칵테일. 복숭아와 크랜베리의 달콤함이 조화롭습니다.",
    tags: ["#달콤복숭아", "#화려한", "#섹시한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#FF4E50", "#FC913A", "#F9D423"]
    },
    alcoholContent: 12,
    tasteProfile: {
      sweet: 8,
      sour: 3,
      bitter: 1,
      body: 5,
      sparkling: 1
    },
    weights: {
      style: 5,
      taste: 3,
      alcohol: 2,
      sweet: 5,
      sour: 1,
      bitter: 0
    }
  },
  {
    id: "peach-crush",
    name: "피치 크러쉬",
    group: "B",
    category: "long-peach",
    description: "상큼한 파인애플과 복숭아가 만나 신선한 맛을 선사합니다.",
    tags: ["#달콤복숭아", "#파인애플", "#상큼한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#D63447", "#F6E58D", "#FF9A9E"]
    },
    alcoholContent: 10,
    tasteProfile: {
      sweet: 7,
      sour: 5,
      bitter: 1,
      body: 4,
      sparkling: 2
    },
    weights: {
      style: 3,
      taste: 4,
      alcohol: 2,
      sweet: 4,
      sour: 3,
      bitter: 0
    }
  },
  {
    id: "fuzzy-navel",
    name: "퍼지 네이블",
    group: "B",
    category: "long-peach",
    description: "복숭아와 오렌지의 완벽한 조화. 부드럽고 달콤한 맛이 특징입니다.",
    tags: ["#달콤복숭아", "#오렌지", "#부드러운"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#FF9966", "#FF5E62", "#FFEAA7"]
    },
    alcoholContent: 11,
    tasteProfile: {
      sweet: 7,
      sour: 3,
      bitter: 1,
      body: 4,
      sparkling: 1
    },
    weights: {
      style: 2,
      taste: 4,
      alcohol: 2,
      sweet: 4,
      sour: 1,
      bitter: 0
    }
  },
  {
    id: "blue-lagoon",
    name: "블루 라군",
    group: "B",
    category: "long-sparkling",
    description: "눈이 시원해지는 푸른 바다 색의 청량한 칵테일입니다.",
    tags: ["#청량탄산", "#푸른색", "#시원한"],
    color: {
      type: "solid",
      value: "#00B4DB"
    },
    alcoholContent: 12,
    tasteProfile: {
      sweet: 4,
      sour: 3,
      bitter: 2,
      body: 3,
      sparkling: 5
    },
    weights: {
      style: 4,
      taste: 3,
      alcohol: 2,
      sweet: 2,
      sour: 2,
      bitter: 1,
      sparkling: 5
    }
  },
  {
    id: "moscow-mule",
    name: "모스크 뮬",
    group: "B",
    category: "long-sparkling",
    description: "진저에일의 알싸하고 개운한 맛이 특징인 탄산 칵테일입니다.",
    tags: ["#청량탄산", "#진저에일", "#개운한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#D4AF37", "#F5DEB3"]
    },
    alcoholContent: 10,
    tasteProfile: {
      sweet: 3,
      sour: 4,
      bitter: 5,
      body: 4,
      sparkling: 4
    },
    weights: {
      style: 2,
      taste: 4,
      alcohol: 2,
      sweet: 1,
      sour: 2,
      bitter: 3,
      sparkling: 4
    }
  },
  {
    id: "vodka-sunrise",
    name: "보드카 선라이즈",
    group: "B",
    category: "long-juice",
    description: "해 돋는 붉은 비주얼과 달콤한 시럽 맛이 매력적인 칵테일입니다.",
    tags: ["#상큼과일", "#선라이즈", "#달콤한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#B20A2C", "#FF4B1F", "#FF9068"]
    },
    alcoholContent: 11,
    tasteProfile: {
      sweet: 7,
      sour: 4,
      bitter: 1,
      body: 4,
      sparkling: 1
    },
    weights: {
      style: 4,
      taste: 3,
      alcohol: 2,
      sweet: 4,
      sour: 2,
      bitter: 0
    }
  },
  {
    id: "orange-blossom",
    name: "오렌지 블라썸",
    group: "B",
    category: "long-juice",
    description: "깔끔한 오렌지 맛 뒤에 숨은 알코올의 조화가 인상적입니다.",
    tags: ["#상큼과일", "#오렌지", "#깔끔한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#FF8008", "#FFC837"]
    },
    alcoholContent: 13,
    tasteProfile: {
      sweet: 5,
      sour: 5,
      bitter: 2,
      body: 4,
      sparkling: 1
    },
    weights: {
      style: 2,
      taste: 4,
      alcohol: 3,
      sweet: 3,
      sour: 3,
      bitter: 1
    }
  },
  {
    id: "sea-breeze",
    name: "씨 브리즈",
    group: "B",
    category: "long-juice",
    description: "바닷바람처럼 쌉싸름하고 시원한 과일 맛이 특징입니다.",
    tags: ["#상큼과일", "#쌉싸름한", "#시원한"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#D63447", "#F6E58D", "#FF9A9E"]
    },
    alcoholContent: 10,
    tasteProfile: {
      sweet: 4,
      sour: 6,
      bitter: 3,
      body: 4,
      sparkling: 2
    },
    weights: {
      style: 3,
      taste: 4,
      alcohol: 2,
      sweet: 2,
      sour: 4,
      bitter: 2
    }
  },
  
  // C그룹: 논알콜
  {
    id: "sunrise-mocktail",
    name: "선라이즈 모크테일",
    group: "C",
    category: "non-alcohol",
    description: "오렌지의 달콤함과 그라데이션이 아름다운 예쁜 비주얼의 모크테일입니다.",
    tags: ["#예쁜비주얼", "#그라데이션", "#오렌지"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#FF8008", "#FFC837"]
    },
    alcoholContent: 0,
    tasteProfile: {
      sweet: 7,
      sour: 3,
      bitter: 0,
      body: 2,
      sparkling: 1
    },
    weights: {
      style: 5,
      taste: 3,
      alcohol: 0,
      sweet: 4,
      sour: 1,
      bitter: 0
    }
  },
  {
    id: "shirley-temple",
    name: "셜리 템플",
    group: "C",
    category: "non-alcohol",
    description: "진저에일과 석류 시럽의 깔끔한 조화. 탄산의 청량감이 매력적입니다.",
    tags: ["#탄산청량감", "#진저에일", "#석류"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#FF6B6B", "#FFD93D"]
    },
    alcoholContent: 0,
    tasteProfile: {
      sweet: 6,
      sour: 2,
      bitter: 2,
      body: 2,
      sparkling: 5
    },
    weights: {
      style: 3,
      taste: 3,
      alcohol: 0,
      sweet: 3,
      sour: 1,
      bitter: 1,
      sparkling: 5
    }
  },
  {
    id: "cinderella",
    name: "신데렐라",
    group: "C",
    category: "non-alcohol",
    description: "오렌지, 파인애플, 레몬의 새콤달콤한 조화가 풍부한 과일맛을 선사합니다.",
    tags: ["#풍부한과일맛", "#새콤달콤", "#과일주스"],
    color: {
      type: "gradient",
      direction: "vertical",
      colors: ["#F8D800", "#FFA751", "#FFE259"]
    },
    alcoholContent: 0,
    tasteProfile: {
      sweet: 6,
      sour: 5,
      bitter: 0,
      body: 3,
      sparkling: 1
    },
    weights: {
      style: 3,
      taste: 5,
      alcohol: 0,
      sweet: 3,
      sour: 3,
      bitter: 0
    }
  }
];

// 프로필 데이터
const profiles = {
  "A": {
    name: "[Short] 짧고 굵은 한 방 타입",
    description: "도수 높은 강렬한 한 잔을 즐기는 당신",
    traits: ["강렬함", "도전적", "단호함"]
  },
  "B-peach": {
    name: "[Long] 달콤/복숭아 파",
    description: "달달하고 향긋한 복숭아 향을 사랑하는 당신",
    traits: ["달콤함", "로맨틱", "향긋함"]
  },
  "B-sparkling": {
    name: "[Long] 청량/탄산 파",
    description: "속이 뻥 뚫리는 탄산과 시원함을 추구하는 당신",
    traits: ["청량함", "시원함", "개운함"]
  },
  "B-juice": {
    name: "[Long] 상큼/과일 파",
    description: "새콤달콤한 과일 주스 맛을 좋아하는 당신",
    traits: ["상큼함", "과일", "신선함"]
  },
  "C": {
    name: "[Non-Alcohol] 분위기 메이커",
    description: "알코올 없이도 완벽한 분위기를 만드는 당신",
    traits: ["건강함", "분위기", "자유로움"]
  }
};
