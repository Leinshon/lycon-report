# 새 유저 보고서 생성 가이드

## 개요
이 프로젝트는 유저별로 완전히 독립된 보고서 파일(JSX + CSS)을 가집니다.
템플릿은 디자인 참고용이며, 각 유저 보고서는 하드코딩된 데이터를 가집니다.

## 새 유저 보고서 생성 방법

### 1단계: 템플릿 복사
```bash
cp -r src/templates/report/* src/reports/userXXX/
```
(userXXX를 실제 유저 ID로 변경)

### 2단계: index.jsx 생성
`src/reports/userXXX/index.jsx` 파일을 생성하고, 필요한 페이지만 import:

```jsx
import React, { useState } from 'react';

import CoverPage from './CoverPage';
import TableOfContentsPage from './TableOfContentsPage';
// ... 필요한 페이지 import

const PAGES = [
  { id: 1, component: CoverPage, name: '표지' },
  { id: 2, component: TableOfContentsPage, name: '목차' },
  // ... 필요한 페이지 추가
];

const TOTAL_PAGES = PAGES.length;

export default function UserXXXReport() {
  const [currentPage, setCurrentPage] = useState(1);

  const renderCurrentPage = () => {
    const page = PAGES.find(p => p.id === currentPage);
    if (!page) return null;
    const PageComponent = page.component;
    return <PageComponent />;
  };

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        setCurrentPage(prev => Math.max(1, prev - 1));
      } else if (event.key === 'ArrowRight') {
        setCurrentPage(prev => Math.min(TOTAL_PAGES, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return <div>{renderCurrentPage()}</div>;
}
```

### 3단계: 각 페이지 데이터 수정
각 JSX 파일에서 하드코딩된 값 수정:
- CoverPage.jsx: customerName, reportDate
- GoalVerificationPage.jsx: currentAge, retirementAge, targetAssets
- AssetOverviewPage.jsx: totalAssets, realEstate, financial 등
- 기타 페이지들도 해당 유저 데이터로 수정

### 4단계: App.jsx에 라우트 추가
```jsx
import UserXXXReport from './reports/userXXX';

// userReports 배열에 추가
{ id: 'userXXX', name: '유저이름', title: '은퇴 준비 현황 진단 보고서' },

// Routes에 추가
<Route path="/report/userXXX" element={<UserXXXReport />} />
```

## 폴더 구조
```
src/
├── templates/report/     # 디자인 참고용 템플릿 (수정X)
├── reports/
│   ├── user001/          # 홍길동 보고서
│   │   ├── index.jsx
│   │   ├── CoverPage.jsx
│   │   ├── CoverPage.module.css
│   │   └── ...
│   └── user002/          # 다른 유저 보고서
│       └── ...
```

## 페이지 목록 (26페이지)
1. CoverPage - 표지
2. TableOfContentsPage - 목차
3. SectionOverviewPage - STEP 1 개요
4. GoalVerificationPage - 목표 확인
5. AssetReadinessPage - 자산 준비도
6. CashflowReadinessPage - 현금흐름 준비도
7. Section2OverviewPage - STEP 2 개요
8. AssetOverviewPage - 자산 현황
9. CashflowAnalysisPage - 연도별 현금흐름
10. DebtManagementPage - 부채 관리
11. Section3OverviewPage - STEP 3 개요
12. IncomeStructurePage - 소득 구조
13. ExpensePatternPage - 지출 패턴
14. SavingsCapacityPage - 저축 가능액
15. ActionPlanPage - 재무 개선전략
16. RetirementRiskPage - 은퇴 리스크
17. SummaryPage - 종합 요약
18. Section4OverviewPage - STEP 4 개요
19. CashflowGapPage - 현금흐름 갭
20. DeficitBreakdownPage - 적자 구간
21. DeficitSolutionPage - 적자 해결
22. RetirementAssetStrategyPage - 목표 자산 전략
23. PortfolioHoldingsPage - 포트폴리오 현황
24. InvestmentSuitabilityPage - 투자 성향
25. RiskReturnAnalysisPage - 리스크-수익률
26. PortfolioExamplesPage - 포트폴리오 예시
