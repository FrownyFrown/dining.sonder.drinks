# Netlify 배포 가이드

## 📋 배포 전 체크리스트

### ✅ 1. 파일 위치 확인
- `index.html` 파일이 `bar-quiz` 폴더의 **최상위**에 있는지 확인하세요.
- 현재 구조:
  ```
  bar-quiz/
  ├── index.html      ✅ (최상위에 위치)
  ├── styles.css      ✅
  ├── script.js       ✅
  ├── data.js         ✅
  ├── netlify.toml    ✅ (SPA 리다이렉트 설정)
  └── _redirects      ✅ (추가 리다이렉트 설정)
  ```

### ✅ 2. 빌드 필요 여부
- **이 프로젝트는 순수 HTML/CSS/JavaScript로 작성되었습니다.**
- **빌드 과정이 필요 없습니다.**
- `dist` 또는 `build` 폴더를 만들 필요가 없습니다.

### ✅ 3. 파일명 확인
- `index.html` (소문자) ✅
- `styles.css` (소문자) ✅
- `script.js` (소문자) ✅
- `data.js` (소문자) ✅

---

## 🚀 Netlify 배포 방법

### 방법 1: 드래그 앤 드롭 (가장 간단)

1. **Netlify 사이트 접속**: https://app.netlify.com
2. **"Sites"** 탭 클릭
3. **"Add new site"** → **"Deploy manually"** 선택
4. **`bar-quiz` 폴더 안의 모든 파일을 선택하여 업로드**:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `data.js`
   - `netlify.toml`
   - `_redirects`
   
   ⚠️ **중요**: `bar-quiz` 폴더 자체를 업로드하는 것이 아니라, **폴더 안의 파일들**을 선택하여 업로드해야 합니다.
5. 배포 완료 후 제공되는 URL로 접속하여 확인

### 방법 2: Git 연동 (권장)

1. **GitHub/GitLab/Bitbucket에 저장소 생성**
2. **프로젝트 파일들을 Git에 커밋 및 푸시**
3. **Netlify에서 "Add new site" → "Import an existing project" 선택**
4. **Git 저장소 연결**
5. **빌드 설정**:
   - Build command: (비워두기)
   - Publish directory: `.` (현재 디렉토리)
6. **"Deploy site"** 클릭

---

## 🔧 문제 해결: "Page not found" 오류

### 가장 가능성이 높은 원인 3가지

#### 1️⃣ `index.html` 위치가 잘못됨 (가장 흔한 실수)

**문제 상황:**
- `bar-quiz` 폴더를 업로드했는데, `index.html`이 `bar-quiz/src/index.html`처럼 안쪽 폴더에 있는 경우

**해결 방법:**
- ✅ **현재 프로젝트는 이미 올바르게 설정되어 있습니다**: `index.html`이 `bar-quiz` 폴더의 최상위에 위치
- 업로드 시 `bar-quiz` 폴더 안의 **모든 파일**을 선택하여 업로드하세요
- 또는 사이트 주소 뒤에 경로를 붙여서 확인: `https://사이트주소.netlify.app/src/` (만약 `src` 폴더에 있다면)

**현재 구조 확인:**
```
bar-quiz/
├── index.html      ✅ (최상위에 위치 - 올바름!)
├── styles.css
├── script.js
├── data.js
├── netlify.toml
└── _redirects
```

#### 2️⃣ SPA 리다이렉트 설정 누락

**문제 상황:**
- 메인 페이지는 잘 나오는데, 새로고침하거나 특정 주소로 바로 들어가면 "Page not found"가 뜸

**해결 방법:**
- ✅ **이미 설정되어 있습니다**: `netlify.toml`과 `_redirects` 파일이 모두 포함되어 있음
- 두 파일 모두 업로드되었는지 확인하세요

**설정 파일 확인:**
- `netlify.toml`: SPA 리다이렉트 규칙 포함 ✅
- `_redirects`: 추가 안전장치 ✅

#### 3️⃣ 빌드 결과물이 아닌 소스 코드 업로드

**문제 상황:**
- React, Next.js 등을 사용한 경우, `src` 폴더가 있는 개발용 폴더 전체를 업로드한 경우

**해결 방법:**
- ✅ **이 프로젝트는 순수 HTML/CSS/JavaScript입니다**
- ✅ **빌드 과정이 필요 없습니다**
- ✅ **현재 폴더를 그대로 업로드하면 됩니다**

**현재 프로젝트 특징:**
- ❌ `package.json` 없음 (빌드 불필요)
- ❌ `src` 폴더 없음 (소스 파일이 최상위에 있음)
- ✅ `index.html`이 바로 실행 가능한 파일

---

### 추가 문제 해결

#### 4. Netlify 설정 확인
- Netlify 대시보드 → Site settings → Build & deploy
- **Publish directory**: `.` (또는 비워두기)
- **Build command**: (비워두기)

#### 5. 브라우저 캐시 삭제
- 배포 후에도 이전 버전이 보일 수 있습니다
- 브라우저 캐시를 삭제하거나 시크릿 모드로 접속해보세요

---

## 📝 참고사항

- 이 프로젝트는 **클라이언트 사이드만** 사용합니다 (서버 없음).
- `localStorage`를 사용하여 칵테일 선택 횟수를 저장합니다.
- 브라우저를 닫아도 선택 기록이 유지됩니다.
- 선택 기록을 초기화하려면 브라우저 개발자 도구에서 `localStorage`를 삭제하세요.

---

## 🎯 배포 후 확인사항

1. ✅ 메인 페이지가 정상적으로 표시되는가?
2. ✅ 메뉴 페이지가 정상적으로 표시되는가?
3. ✅ 큐레이션 설문이 정상적으로 작동하는가?
4. ✅ 결과 페이지가 정상적으로 표시되는가?
5. ✅ 반응형 디자인이 모바일/태블릿/PC에서 모두 잘 작동하는가?

