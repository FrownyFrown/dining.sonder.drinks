// 상태 관리
let currentQuestionIndex = 0;
let responses = [];
let currentSelectedAnswer = null; // 현재 질문의 선택된 답변
let scoreWeights = {
  style: 0,
  taste: 0,
  alcohol: 0,
  sweet: 0,
  sour: 0,
  bitter: 0,
  sparkling: 0,
  body: 0,
  price: 0
};

// DOM 요소
const pages = {
  home: document.getElementById('home-page'),
  menu: document.getElementById('menu-page'),
  curationHome: document.getElementById('curation-home-page'),
  quiz: document.getElementById('quiz-page'),
  loading: document.getElementById('loading-page'),
  result: document.getElementById('result-page')
};

let currentMode = 'home'; // 'home', 'curation', or 'menu'

// 텍스트를 글자 단위로 분리하여 파도 애니메이션 적용
function applyWaveAnimation(element) {
  if (!element) return;
  
  const text = element.textContent;
  element.innerHTML = '';
  
  text.split('').forEach((char, index) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = char === ' ' ? '\u00A0' : char; // 공백 처리
    element.appendChild(span);
  });
}

// 페이지 전환 함수
function showPage(pageName) {
  Object.values(pages).forEach(page => {
    if (page) page.classList.remove('active');
  });
  if (pages[pageName]) {
    pages[pageName].classList.add('active');
  }
  
  // 홈 페이지로 이동 시 애니메이션 적용
  if (pageName === 'home') {
    // 메뉴 제목에 파도 애니메이션 적용
    setTimeout(() => {
      const menuTitle = document.querySelector('.menu-title');
      if (menuTitle && !menuTitle.querySelector('.char')) {
        applyWaveAnimation(menuTitle);
      }
    }, 100);
  }
}

// 술 아이콘 클릭 (홈 페이지 상단)
const drinkIcon = document.getElementById('drink-icon');

if (drinkIcon) {
  drinkIcon.addEventListener('click', () => {
    // 클릭 애니메이션
    drinkIcon.style.transform = 'scale(0.9)';
    setTimeout(() => {
      drinkIcon.style.transform = 'scale(1)';
    }, 100);
    
    // 클릭 시 바로 큐레이션 홈으로 이동
    currentMode = 'curation';
    showPage('curationHome');
  });
}

// 큐레이션 시작 버튼
document.getElementById('start-quiz-btn').addEventListener('click', () => {
  resetQuiz();
  currentMode = 'curation';
  showPage('quiz');
  loadQuestion();
});

// 홈으로 돌아가기 버튼 (큐레이션 홈 페이지)
if (document.getElementById('back-to-home-btn')) {
  document.getElementById('back-to-home-btn').addEventListener('click', () => {
    currentMode = 'home';
    showPage('home');
  });
}

// 메뉴 버튼 (메뉴 페이지로 이동)
if (document.getElementById('menu-btn')) {
  document.getElementById('menu-btn').addEventListener('click', () => {
    currentMode = 'menu';
    showPage('menu');
    loadMenu();
  });
}


// 이전 버튼
document.getElementById('prev-btn').addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    // 현재 질문의 응답이 저장되지 않았다면 저장
    const currentQuestion = questions[currentQuestionIndex];
    const currentResponse = responses.find(r => r.questionId === currentQuestion.id);
    if (currentSelectedAnswer && !currentResponse) {
      const option = currentQuestion.options.find(opt => opt.id === currentSelectedAnswer);
      if (option) {
        addWeights(option.value);
        responses.push({
          questionId: currentQuestion.id,
          answerId: currentSelectedAnswer,
          value: option.value
        });
      }
    }
    
    currentQuestionIndex--;
    currentSelectedAnswer = null;
    loadQuestion();
  }
});

// 다음 버튼
document.getElementById('next-btn').addEventListener('click', () => {
  const selectedAnswer = getSelectedAnswer();
  
  if (selectedAnswer) {
    const currentQuestion = questions[currentQuestionIndex];
    const option = currentQuestion.options.find(opt => opt.id === selectedAnswer);
    
    if (!option) {
      console.error('Option not found:', selectedAnswer);
      return;
    }
    
    // 기존 응답이 있으면 제거 (같은 질문에 다시 답변한 경우)
    responses = responses.filter(r => r.questionId !== currentQuestion.id);
    
    // 가중치 추가
    addWeights(option.value);
    
    // 응답 저장
    responses.push({
      questionId: currentQuestion.id,
      answerId: selectedAnswer,
      value: option.value
    });
    
    // 현재 선택 초기화
    currentSelectedAnswer = null;
    
    if (currentQuestionIndex === questions.length - 1) {
      // 마지막 질문이면 결과 계산
      showPage('loading');
      setTimeout(() => {
        calculateResult();
        showPage('result');
      }, 2000);
    } else {
      currentQuestionIndex++;
      loadQuestion();
    }
  } else {
    console.log('No answer selected');
  }
});

// 다시 시작 버튼
// 다시 시작하기 버튼 (결과 페이지)
document.getElementById('restart-btn').addEventListener('click', () => {
  currentMode = 'home';
  showPage('home');
  resetQuiz();
  currentMode = 'home';
  showPage('home');
});

// 메뉴 로드 함수
function loadMenu() {
  // Short 칵테일
  const shortDrinks = drinks.filter(d => d.group === 'A');
  renderDrinksList('short-drinks', shortDrinks);
  
  // Long - Peach
  const peachDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('peach'));
  renderDrinksList('long-peach-drinks', peachDrinks);
  
  // Long - Sparkling
  const sparklingDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('sparkling'));
  renderDrinksList('long-sparkling-drinks', sparklingDrinks);
  
  // Long - Juice
  const juiceDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('juice'));
  renderDrinksList('long-juice-drinks', juiceDrinks);
  
  // Non-Alcohol
  const nonAlcoholDrinks = drinks.filter(d => d.group === 'C');
  renderDrinksList('non-alcohol-drinks', nonAlcoholDrinks);
}

// 홈 화면 메뉴 로드 함수
function loadHomeMenu() {
  // Short 칵테일
  const shortDrinks = drinks.filter(d => d.group === 'A');
  renderDrinksList('home-short-drinks', shortDrinks);
  
  // Long - Peach
  const peachDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('peach'));
  renderDrinksList('home-long-peach-drinks', peachDrinks);
  
  // Long - Sparkling
  const sparklingDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('sparkling'));
  renderDrinksList('home-long-sparkling-drinks', sparklingDrinks);
  
  // Long - Juice
  const juiceDrinks = drinks.filter(d => d.group === 'B' && d.category.includes('juice'));
  renderDrinksList('home-long-juice-drinks', juiceDrinks);
  
  // Non-Alcohol
  const nonAlcoholDrinks = drinks.filter(d => d.group === 'C');
  renderDrinksList('home-non-alcohol-drinks', nonAlcoholDrinks);
}

// 칵테일 리스트 렌더링
function renderDrinksList(containerId, drinksList) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  
  if (drinksList.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #666;">칵테일이 없습니다.</p>';
    return;
  }
  
  drinksList.forEach(drink => {
    const card = document.createElement('div');
    card.className = 'menu-drink-card';
    card.innerHTML = createMenuDrinkCardHTML(drink);
    container.appendChild(card);
  });
}

// 메뉴 칵테일 카드 HTML 생성
function createMenuDrinkCardHTML(drink) {
  const tagsHTML = drink.tags ? drink.tags.map(tag => 
    `<span class="drink-tag">${tag}</span>`
  ).join('') : '';
  
  const alcoholText = drink.alcoholContent > 0 
    ? `알코올 도수: <strong>${drink.alcoholContent}%</strong>` 
    : '<strong>논알콜</strong>';
  
  // 색상 표시기 생성
  let colorIndicatorHTML = '';
  if (drink.color) {
    if (drink.color.type === 'solid') {
      colorIndicatorHTML = `<div class="drink-color-indicator" style="background-color: ${drink.color.value};"></div>`;
    } else if (drink.color.type === 'gradient') {
      const gradientColors = drink.color.colors.join(', ');
      const gradientDirection = drink.color.direction === 'vertical' ? 'to bottom' : 'to right';
      colorIndicatorHTML = `<div class="drink-color-indicator" style="background: linear-gradient(${gradientDirection}, ${gradientColors});"></div>`;
    }
  }
  
  return `
    <div class="drink-card-header">
      ${colorIndicatorHTML}
      <h3>${drink.name}</h3>
    </div>
    <p>${drink.description}</p>
    <div class="drink-meta">
      <span>${alcoholText}</span>
    </div>
    ${tagsHTML ? `<div class="drink-tags">${tagsHTML}</div>` : ''}
  `;
}

// 질문 로드
function loadQuestion() {
  const question = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  
  // 진행률 업데이트
  document.getElementById('question-number').textContent = currentQuestionIndex + 1;
  document.getElementById('total-questions').textContent = totalQuestions;
  updateProgress();
  
  // 질문 텍스트
  document.getElementById('question-text').textContent = question.questionText;
  
  // 현재 질문의 저장된 답변 확인
  const savedResponse = responses.find(r => r.questionId === question.id);
  currentSelectedAnswer = savedResponse ? savedResponse.answerId : null;
  
  // 옵션 렌더링
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  
  question.options.forEach(option => {
    const optionElement = createOptionElement(option, question.questionType, currentSelectedAnswer);
    optionsContainer.appendChild(optionElement);
  });
  
  // 버튼 상태 업데이트
  updateButtons();
}

// 옵션 요소 생성
function createOptionElement(option, questionType, selectedAnswer) {
  const div = document.createElement('div');
  div.className = 'option-button';
  div.dataset.optionId = option.id;
  
  const isSelected = selectedAnswer === option.id;
  
  if (isSelected) {
    div.classList.add('selected');
  }
  
  div.innerHTML = `
    <span>${option.text}</span>
    <div class="option-indicator radio">
      ${isSelected ? '●' : ''}
    </div>
  `;
  
  div.addEventListener('click', () => {
    selectOption(option.id);
  });
  
  return div;
}

// 옵션 선택
function selectOption(optionId) {
  // 현재 선택된 답변 업데이트
  currentSelectedAnswer = optionId;
  
  // 모든 옵션의 선택 상태 제거
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.querySelectorAll('.option-button').forEach(btn => {
    btn.classList.remove('selected');
    btn.querySelector('.option-indicator').textContent = '';
  });
  
  // 선택된 옵션에 선택 상태 추가
  const selectedButton = optionsContainer.querySelector(`[data-option-id="${optionId}"]`);
  if (selectedButton) {
    selectedButton.classList.add('selected');
    selectedButton.querySelector('.option-indicator').textContent = '●';
  }
  
  updateButtons();
}

// 선택된 답변 가져오기
function getSelectedAnswer() {
  // 먼저 현재 선택된 답변 확인
  if (currentSelectedAnswer) {
    return currentSelectedAnswer;
  }
  
  // 저장된 답변 확인
  const currentQuestion = questions[currentQuestionIndex];
  const response = responses.find(r => r.questionId === currentQuestion.id);
  return response ? response.answerId : null;
}

// 진행 가능 여부 확인
function canProceed() {
  const answer = getSelectedAnswer();
  return answer !== null && answer !== undefined;
}

// 버튼 상태 업데이트
function updateButtons() {
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  
  prevBtn.disabled = currentQuestionIndex === 0;
  nextBtn.disabled = !canProceed();
  
  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.textContent = '완료';
  } else {
    nextBtn.textContent = '다음';
  }
}

// 진행률 업데이트
function updateProgress() {
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';
}

// 가중치 추가
function addWeights(value) {
  Object.keys(value).forEach(key => {
    if (scoreWeights.hasOwnProperty(key)) {
      scoreWeights[key] += value[key];
    }
  });
}

// 가중치 제거
function removeWeights(value) {
  Object.keys(value).forEach(key => {
    if (scoreWeights.hasOwnProperty(key)) {
      scoreWeights[key] -= value[key];
    }
  });
}

// 칵테일 선택 횟수 관리 (공평한 분배를 위해)
function getDrinkCounts() {
  const counts = localStorage.getItem('drinkCounts');
  return counts ? JSON.parse(counts) : {};
}

function updateDrinkCount(drinkId) {
  const counts = getDrinkCounts();
  counts[drinkId] = (counts[drinkId] || 0) + 1;
  localStorage.setItem('drinkCounts', JSON.stringify(counts));
  return counts;
}

function getMinCount(counts) {
  const values = Object.values(counts);
  return values.length > 0 ? Math.min(...values) : 0;
}

// 결과 계산
function calculateResult() {
  // 칵테일 선택 횟수 가져오기
  const drinkCounts = getDrinkCounts();
  const minCount = getMinCount(drinkCounts);
  
  // 각 칵테일의 매칭 점수 계산
  const drinkScores = drinks.map(drink => {
    let score = 0;
    
    // 가중치 기반 점수 계산 (기본 점수)
    if (drink.weights) {
      Object.keys(drink.weights).forEach(key => {
        if (scoreWeights.hasOwnProperty(key)) {
          const drinkWeight = drink.weights[key];
          const userWeight = scoreWeights[key];
          // 점수 차이가 작을수록 높은 점수
          score += Math.max(0, 10 - Math.abs(drinkWeight - userWeight));
        }
      });
    }
    
    // 알코올 선호도 매칭
    if (scoreWeights.alcohol === 0 && drink.alcoholContent === 0) {
      score += 20; // 논알콜 선호 시 논알콜 칵테일에 보너스
    } else if (scoreWeights.alcohol > 0 && drink.alcoholContent > 0) {
      // 알코올 선호도와 도수 차이 계산
      const alcoholDiff = Math.abs(drink.alcoholContent - (scoreWeights.alcohol * 5));
      score += Math.max(0, 15 - alcoholDiff);
    }
    
    // 맛 프로필 매칭
    if (drink.tasteProfile) {
      const tasteKeys = ['sweet', 'sour', 'bitter', 'sparkling'];
      tasteKeys.forEach(key => {
        if (scoreWeights.hasOwnProperty(key) && drink.tasteProfile.hasOwnProperty(key)) {
          const diff = Math.abs(drink.tasteProfile[key] - scoreWeights[key]);
          score += Math.max(0, 5 - diff);
        }
      });
    }
    
    // 공평한 분배를 위한 보너스 점수
    // 덜 나온 칵테일에게 더 높은 보너스
    const currentCount = drinkCounts[drink.id] || 0;
    const bonusScore = (minCount - currentCount) * 30; // 덜 나온 칵테일에게 큰 보너스
    score += bonusScore;
    
    // 랜덤 요소 추가 (0~20점) - 완전히 동일한 점수 방지
    score += Math.random() * 20;
    
    return {
      drink: drink,
      score: score
    };
  });
  
  // 점수 순으로 정렬
  drinkScores.sort((a, b) => b.score - a.score);
  
  const primaryDrink = drinkScores[0].drink;
  const alternativeDrinks = drinkScores.slice(1, 3).map(ds => ds.drink);
  
  // 선택된 칵테일의 카운트 업데이트
  updateDrinkCount(primaryDrink.id);
  
  // 프로필 결정
  const profile = determineProfile(primaryDrink);
  
  // 추천 이유 생성
  const reasons = generateReasons(primaryDrink, scoreWeights);
  
  displayResult(profile, primaryDrink, alternativeDrinks, reasons);
}

// 프로필 결정
function determineProfile(drink) {
  if (drink.group === 'A') {
    return profiles['A'];
  } else if (drink.group === 'B') {
    if (drink.category.includes('peach')) {
      return profiles['B-peach'];
    } else if (drink.category.includes('sparkling')) {
      return profiles['B-sparkling'];
    } else {
      return profiles['B-juice'];
    }
  } else {
    return profiles['C'];
  }
}

// 추천 이유 생성
function generateReasons(drink, weights) {
  const reasons = [];
  
  // 스타일 기반 이유
  if (weights.style >= 3) {
    reasons.push('당신의 스타일 중시 성향과 완벽하게 맞습니다.');
  }
  
  // 맛 기반 이유
  if (weights.sweet >= 3 && drink.tasteProfile.sweet >= 6) {
    reasons.push('달콤한 맛을 좋아하는 당신에게 딱 맞는 선택입니다.');
  } else if (weights.sour >= 3 && drink.tasteProfile.sour >= 5) {
    reasons.push('상큼한 맛을 선호하는 당신의 취향과 일치합니다.');
  } else if (weights.sparkling >= 3 && drink.tasteProfile.sparkling >= 4) {
    reasons.push('탄산의 청량감을 좋아하는 당신에게 추천합니다.');
  }
  
  // 알코올 기반 이유
  if (weights.alcohol === 0) {
    reasons.push('알코올 없이도 완벽한 분위기를 만들어줍니다.');
  } else if (weights.alcohol >= 3) {
    reasons.push('강렬한 한 잔을 원하는 당신에게 적합합니다.');
  } else {
    reasons.push('적당한 도수로 오래 즐길 수 있습니다.');
  }
  
  // 태그 기반 이유
  if (drink.tags && drink.tags.length > 0) {
    reasons.push(`태그: ${drink.tags.join(' ')}`);
  }
  
  return reasons;
}

// 결과 표시
function displayResult(profile, primaryDrink, alternativeDrinks, reasons) {
  // 프로필
  document.getElementById('profile-name').textContent = profile.name;
  const traitsContainer = document.getElementById('profile-traits');
  traitsContainer.innerHTML = '';
  profile.traits.forEach(trait => {
    const span = document.createElement('span');
    span.className = 'trait-badge';
    span.textContent = trait;
    traitsContainer.appendChild(span);
  });
  
  // 추천 이유
  const reasonsList = document.getElementById('reasons-list');
  reasonsList.innerHTML = '';
  reasons.forEach(reason => {
    const li = document.createElement('li');
    li.textContent = reason;
    reasonsList.appendChild(li);
  });
  
  // 주 추천
  const primaryContainer = document.getElementById('primary-drink');
  primaryContainer.innerHTML = createDrinkCardHTML(primaryDrink, true);
  
  // 대안 추천
  const alternativesContainer = document.getElementById('alternatives-container');
  alternativesContainer.innerHTML = '';
  if (alternativeDrinks.length > 0) {
    alternativeDrinks.forEach(drink => {
      const div = document.createElement('div');
      div.className = 'drink-card';
      div.innerHTML = createDrinkCardHTML(drink, false);
      alternativesContainer.appendChild(div);
    });
  } else {
    alternativesContainer.innerHTML = '<p style="text-align: center; color: #666;">추가 추천이 없습니다.</p>';
  }
}

// 술 카드 HTML 생성
function createDrinkCardHTML(drink, isPrimary) {
  const tagsHTML = drink.tags ? drink.tags.map(tag => 
    `<span class="pairing-badge">${tag}</span>`
  ).join('') : '';
  
  const alcoholText = drink.alcoholContent > 0 
    ? `알코올 도수: <strong>${drink.alcoholContent}%</strong>` 
    : '<strong>논알콜</strong>';
  
  // 색상 표시기 생성
  let colorIndicatorHTML = '';
  if (drink.color) {
    if (drink.color.type === 'solid') {
      colorIndicatorHTML = `<div class="drink-color-indicator" style="background-color: ${drink.color.value};"></div>`;
    } else if (drink.color.type === 'gradient') {
      const gradientColors = drink.color.colors.join(', ');
      const gradientDirection = drink.color.direction === 'vertical' ? 'to bottom' : 'to right';
      colorIndicatorHTML = `<div class="drink-color-indicator" style="background: linear-gradient(${gradientDirection}, ${gradientColors});"></div>`;
    }
  }
  
  return `
    ${isPrimary ? '<div class="recommendation-badge">추천</div>' : ''}
    <div class="drink-content">
      <div class="drink-info">
        <div class="drink-card-header">
          ${colorIndicatorHTML}
          <h3>${drink.name}</h3>
        </div>
        <p>${drink.description}</p>
        <div class="drink-details">
          <span>${alcoholText}</span>
        </div>
        ${tagsHTML ? `
        <div class="pairing-section">
          <p class="pairing-label">태그:</p>
          <div class="pairing-badges">${tagsHTML}</div>
        </div>
        ` : ''}
      </div>
    </div>
  `;
}

// 퀴즈 리셋
function resetQuiz() {
  currentQuestionIndex = 0;
  responses = [];
  currentSelectedAnswer = null;
  scoreWeights = {
    style: 0,
    taste: 0,
    alcohol: 0,
    sweet: 0,
    sour: 0,
    bitter: 0,
    sparkling: 0,
    body: 0,
    price: 0
  };
}

// 초기화 시 홈 메뉴 로드 및 애니메이션 적용
document.addEventListener('DOMContentLoaded', () => {
  loadHomeMenu();
  
  // 메뉴 제목에 파도 애니메이션 적용
  const menuTitle = document.querySelector('.menu-title');
  if (menuTitle) {
    applyWaveAnimation(menuTitle);
  }
});
