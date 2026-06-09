# 은퇴를 위한 퇴직설계 모델 (Retirement Planning System)

누구에게나 한번의 은퇴는 있다.

## 개요

현재 자산과 투자율을 기초로 입체적 미래를 분석하는 대한민국 직장인 전문 은퇴 설계 시뮬레이터입니다.

### 주요 기능

- 📊 **구글 시트 연동**: 자신의 금융 자료를 구글 드라이브에서 직접 로드
- 💰 **자산 수동 조정**: 세밀한 재무 파라미터 미세 조정
- 📈 **복리 연산 엔진**: 연 복리 효과를 고려한 자산 변화 시뮬레이션
- 🤖 **AI 컨설팅**: Google Gemini 3.5 기반 맞춤형 은퇴 전략 제안
- 🎯 **명예퇴직 판독**: 직장 유형별 명예퇴직 가능 자격 검증
- 🔐 **F.I.R.E 목표**: 평생 안심 은퇴 자산 목표액 계산

## 기술 스택

- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **Backend**: Express.js + Node.js
- **Build Tool**: Vite
- **AI**: Google Gemini 3.5 Flash API
- **Styling**: Tailwind CSS + Custom Motion Animations

## 로컬 실행

### 전제 조건
- Node.js 18+
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# .env.local 파일 생성 및 GEMINI_API_KEY 설정
cp .env.example .env.local
# .env.local 편집 후 GEMINI_API_KEY 추가

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드된 앱 실행
npm run start
```

개발 서버는 `http://localhost:3000`에서 실행됩니다.

## 배포

이 애플리케이션은 GitHub Pages에 자동으로 배포됩니다.

## 라이센스

MIT