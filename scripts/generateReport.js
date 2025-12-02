/**
 * 새 사용자 보고서 생성 스크립트
 *
 * 사용법:
 *   node scripts/generateReport.js <userId> <dataFilePath>
 *
 * 예시:
 *   node scripts/generateReport.js user002 ./data/user002-data.json
 *
 * 이 스크립트는:
 * 1. 지정된 userId로 새 폴더를 생성 (src/reports/userXXX)
 * 2. 제공된 재무 데이터를 기반으로 모든 26개 페이지 파일 생성
 * 3. 각 페이지에 하드코딩된 데이터 삽입
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 보고서 페이지 순서 정의 (26페이지)
const REPORT_PAGES = [
  { id: "CoverPage", name: "표지", section: 0 },
  { id: "TableOfContentsPage", name: "목차", section: 0 },
  { id: "SectionOverviewPage", name: "STEP 1 개요", section: 1 },
  { id: "GoalVerificationPage", name: "목표 확인 및 데이터 검증", section: 1 },
  { id: "AssetReadinessPage", name: "자산 준비도 진단", section: 1 },
  { id: "CashflowReadinessPage", name: "현금흐름 준비도 진단", section: 1 },
  { id: "Section2OverviewPage", name: "STEP 2 개요", section: 2 },
  { id: "AssetOverviewPage", name: "자산 현황 브리핑", section: 2 },
  { id: "CashflowAnalysisPage", name: "연도별 현금흐름 현황", section: 2 },
  { id: "DebtManagementPage", name: "부채 관리 및 상환 계획", section: 2 },
  { id: "Section3OverviewPage", name: "STEP 3 개요", section: 3 },
  { id: "IncomeStructurePage", name: "소득 구조 분석", section: 3 },
  { id: "ExpensePatternPage", name: "지출 패턴 분석", section: 3 },
  { id: "SavingsCapacityPage", name: "저축/투자 가능 현금흐름", section: 3 },
  { id: "ActionPlanPage", name: "재무 구조 개선전략", section: 3 },
  { id: "RetirementRiskPage", name: "은퇴 리스크 진단", section: 3 },
  { id: "SummaryPage", name: "종합 요약", section: 3 },
  { id: "Section4OverviewPage", name: "STEP 4 개요", section: 4 },
  { id: "CashflowGapPage", name: "현금흐름 갭 분석", section: 4 },
  { id: "DeficitBreakdownPage", name: "적자 구간 분석", section: 4 },
  { id: "DeficitSolutionPage", name: "적자 해결 방안", section: 4 },
  {
    id: "RetirementAssetStrategyPage",
    name: "은퇴 시점 목표 자산 달성 전략",
    section: 4,
  },
  { id: "PortfolioHoldingsPage", name: "포트폴리오 보유 현황", section: 4 },
  { id: "InvestmentSuitabilityPage", name: "투자 성향 진단", section: 4 },
  { id: "RiskReturnAnalysisPage", name: "리스크-수익률 분석", section: 4 },
  { id: "PortfolioExamplesPage", name: "포트폴리오 예시", section: 4 },
];

/**
 * 메인 index.jsx 파일 생성
 */
function generateIndexFile(userId, data) {
  const userName = data.profile?.name || "고객";
  const userAge = data.profile?.age || 55;

  const imports = REPORT_PAGES.map(
    (page) => `import ${page.id} from './${page.id}';`
  ).join("\n");

  const pagesArray = REPORT_PAGES.map(
    (page, idx) =>
      `  { id: ${idx + 1}, component: ${page.id}, name: '${page.name}' },`
  ).join("\n");

  return `import React, { useState } from 'react';
import styles from './Report.module.css';

/**
 * ${userId} 보고서 - ${userName} (${userAge}세)
 *
 * 보고서 페이지 순서 (총 ${REPORT_PAGES.length}페이지):
 * ================================
${REPORT_PAGES.map(
  (p, i) => ` * ${String(i + 1).padStart(2, " ")}. ${p.id} - ${p.name}`
).join("\n")}
 */

// 페이지 컴포넌트 임포트
${imports}

// 보고서 페이지 순서 정의
const PAGES = [
${pagesArray}
];

const TOTAL_PAGES = PAGES.length;

export default function ${capitalize(userId)}Report() {
  const [currentPage, setCurrentPage] = useState(1);

  // 현재 페이지 컴포넌트 렌더링
  const renderCurrentPage = () => {
    const page = PAGES.find(p => p.id === currentPage);
    if (!page) return null;
    const PageComponent = page.component;
    return <PageComponent />;
  };

  // 키보드 네비게이션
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

  return (
    <div className={styles.reportContainer}>
      {/* 현재 페이지 렌더링 */}
      {renderCurrentPage()}

      {/* 페이지 네비게이션 */}
      <div className={styles.pageNavigation}>
        <button
          className={styles.navButton}
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
        >
          ◀
        </button>
        <div className={styles.pageInfo}>
          <span className={styles.currentPage}>{currentPage}</span>
          <span className={styles.pageSeparator}>/</span>
          <span className={styles.totalPages}>{TOTAL_PAGES}</span>
        </div>
        <button
          className={styles.navButton}
          onClick={() => setCurrentPage(prev => Math.min(TOTAL_PAGES, prev + 1))}
          disabled={currentPage === TOTAL_PAGES}
        >
          ▶
        </button>
      </div>
    </div>
  );
}
`;
}

/**
 * data.js 파일 생성
 */
function generateDataFile(data) {
  return `/**
 * 보고서 데이터
 * 이 파일은 자동 생성되었습니다.
 */

export const profile = ${JSON.stringify(data.profile || {}, null, 2)};

export const assets = ${JSON.stringify(data.assets || {}, null, 2)};

export const cashflow = ${JSON.stringify(data.cashflow || {}, null, 2)};

export const debt = ${JSON.stringify(data.debt || {}, null, 2)};

export const retirement = ${JSON.stringify(data.retirement || {}, null, 2)};

export const portfolio = ${JSON.stringify(data.portfolio || {}, null, 2)};
`;
}

/**
 * CSS 모듈 파일 생성
 */
function generateCssFile() {
  return `.reportContainer {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(180deg, #0B1828 0%, #1A2744 100%);
  position: relative;
}

.pageNavigation {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(11, 24, 40, 0.9);
  padding: 12px 24px;
  border-radius: 50px;
  border: 1px solid rgba(212, 175, 55, 0.3);
  z-index: 1000;
}

.navButton {
  background: rgba(212, 175, 55, 0.2);
  border: 1px solid rgba(212, 175, 55, 0.5);
  color: #D4AF37;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.navButton:hover:not(:disabled) {
  background: rgba(212, 175, 55, 0.4);
}

.navButton:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pageInfo {
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: 'Inter', sans-serif;
}

.currentPage {
  color: #D4AF37;
  font-size: 18px;
  font-weight: 600;
}

.pageSeparator {
  color: #6B7280;
  font-size: 16px;
}

.totalPages {
  color: #9CA3AF;
  font-size: 16px;
}
`;
}

/**
 * 개별 페이지 컴포넌트 생성
 */
function generatePageComponent(pageId, data) {
  const profile = data.profile || {};
  const assets = data.assets || {};
  const cashflow = data.cashflow || {};
  const debt = data.debt || {};
  const retirement = data.retirement || {};
  const portfolio = data.portfolio || {};

  // 각 페이지별 컴포넌트 생성
  switch (pageId) {
    case "CoverPage":
      return generateCoverPage(profile);
    case "TableOfContentsPage":
      return generateTableOfContentsPage();
    case "SectionOverviewPage":
      return generateSectionOverviewPage(1, profile);
    case "GoalVerificationPage":
      return generateGoalVerificationPage(profile, retirement);
    case "AssetReadinessPage":
      return generateAssetReadinessPage(profile, assets, retirement);
    case "CashflowReadinessPage":
      return generateCashflowReadinessPage(profile, cashflow, retirement);
    case "Section2OverviewPage":
      return generateSectionOverviewPage(2, profile);
    case "AssetOverviewPage":
      return generateAssetOverviewPage(assets, debt);
    case "CashflowAnalysisPage":
      return generateCashflowAnalysisPage(profile, cashflow);
    case "DebtManagementPage":
      return generateDebtManagementPage(debt);
    case "Section3OverviewPage":
      return generateSectionOverviewPage(3, profile);
    case "IncomeStructurePage":
      return generateIncomeStructurePage(cashflow);
    case "ExpensePatternPage":
      return generateExpensePatternPage(cashflow);
    case "SavingsCapacityPage":
      return generateSavingsCapacityPage(cashflow);
    case "ActionPlanPage":
      return generateActionPlanPage(cashflow);
    case "RetirementRiskPage":
      return generateRetirementRiskPage(profile, assets, cashflow);
    case "SummaryPage":
      return generateSummaryPage(profile, assets, cashflow);
    case "Section4OverviewPage":
      return generateSectionOverviewPage(4, profile);
    case "CashflowGapPage":
      return generateCashflowGapPage(profile, cashflow, retirement);
    case "DeficitBreakdownPage":
      return generateDeficitBreakdownPage(profile, cashflow);
    case "DeficitSolutionPage":
      return generateDeficitSolutionPage(profile, cashflow);
    case "RetirementAssetStrategyPage":
      return generateRetirementAssetStrategyPage(profile, assets, retirement);
    case "PortfolioHoldingsPage":
      return generatePortfolioHoldingsPage(portfolio);
    case "InvestmentSuitabilityPage":
      return generateInvestmentSuitabilityPage(portfolio);
    case "RiskReturnAnalysisPage":
      return generateRiskReturnAnalysisPage(portfolio);
    case "PortfolioExamplesPage":
      return generatePortfolioExamplesPage(portfolio);
    default:
      return generatePlaceholderPage(pageId);
  }
}

// ============================================
// 개별 페이지 생성 함수들
// ============================================

function generateCoverPage(profile) {
  const name = profile.name || "고객";
  const today = new Date();
  const reportDate = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

  return `import React from "react";
import styles from "../../templates/report/CoverPage.module.css";

function CoverPage() {
  const customerName = "${name}";
  const reportDate = "${reportDate}";

  return (
    <div className={styles.slideContainer}>
      <div className={styles.coverContent}>
        <div className={styles.topSection}>
          <div className={styles.logoArea}>
            <span className={styles.logoText}>LYCON</span>
          </div>
        </div>
        <div className={styles.centerSection}>
          <p className={styles.reportType}>은퇴 재무 진단 보고서</p>
          <h1 className={styles.mainTitle}>
            {customerName}
            <span className={styles.titleSuffix}>님의</span>
          </h1>
          <h2 className={styles.subTitle}>맞춤형 은퇴 설계 리포트</h2>
          <div className={styles.dividerLine}></div>
          <p className={styles.reportDate}>Report Date: {reportDate}</p>
        </div>
        <div className={styles.bottomSection}>
          <p className={styles.disclaimer}>
            본 보고서는 제공된 정보를 기반으로 작성되었으며, 투자 권유가 아닙니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CoverPage;
`;
}

function generateTableOfContentsPage() {
  return `import React from "react";
import styles from "../../templates/report/TableOfContentsPage.module.css";

function TableOfContentsPage() {
  const sections = [
    { step: "STEP 1", title: "정밀 진단", pages: "3-6", description: "목표 확인 및 데이터 검증" },
    { step: "STEP 2", title: "재무 현황 진단", pages: "7-10", description: "자산 및 현금흐름 현황" },
    { step: "STEP 3", title: "현금흐름 상세 분석", pages: "11-17", description: "소득/지출 구조 분석" },
    { step: "STEP 4", title: "은퇴 전략", pages: "18-26", description: "포트폴리오 및 전략" },
  ];

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>목차</h1>
        <p className={styles.headerSubtitle}>Table of Contents</p>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.tocContent}>
        {sections.map((section, index) => (
          <div key={index} className={styles.tocItem}>
            <div className={styles.tocStep}>{section.step}</div>
            <div className={styles.tocInfo}>
              <h3 className={styles.tocTitle}>{section.title}</h3>
              <p className={styles.tocDescription}>{section.description}</p>
            </div>
            <div className={styles.tocPages}>{section.pages}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableOfContentsPage;
`;
}

function generateSectionOverviewPage(step, profile) {
  const stepTitles = {
    1: { title: "정밀 진단", subtitle: "목표 확인 및 데이터 검증" },
    2: { title: "재무 현황 진단", subtitle: "자산 및 현금흐름 현황 분석" },
    3: { title: "현금흐름 상세 분석", subtitle: "소득/지출 구조 심층 분석" },
    4: { title: "은퇴 전략 및 포트폴리오", subtitle: "목표 달성 전략 수립" },
  };

  const info = stepTitles[step] || stepTitles[1];
  const componentName =
    step === 1 ? "SectionOverviewPage" : `Section${step}OverviewPage`;

  return `import React from "react";
import styles from "../../templates/report/${componentName}.module.css";

function ${componentName}() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.stepBadge}>STEP ${step}</span>
        <h1 className={styles.headerTitle}>${info.title}</h1>
        <p className={styles.headerSubtitle}>${info.subtitle}</p>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.content}>
        <p className={styles.description}>
          이 섹션에서는 ${info.subtitle.toLowerCase()}을 진행합니다.
        </p>
      </div>
    </div>
  );
}

export default ${componentName};
`;
}

function generateGoalVerificationPage(profile, retirement) {
  const currentAge = profile.age || 55;
  const retirementAge = retirement.retirementAge || 65;
  const targetAssets = retirement.targetAssets || 700000;

  return `import React from "react";
import styles from "../../templates/report/GoalVerificationPage.module.css";

function GoalVerificationPage() {
  const currentAge = ${currentAge};
  const retirementAge = ${retirementAge};
  const yearsToRetirement = retirementAge - currentAge;
  const targetAssetsInBillion = ${(targetAssets / 10000).toFixed(1)};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 1-1</span>
          <span className={styles.sectionBadge}>GOAL VERIFICATION</span>
        </div>
        <h1 className={styles.headerTitle}>목표 확인 및 데이터 검증</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.goalCard}>
          <h3 className={styles.cardTitle}>은퇴 목표</h3>
          <div className={styles.goalItem}>
            <span className={styles.goalLabel}>현재 나이</span>
            <span className={styles.goalValue}>{currentAge}세</span>
          </div>
          <div className={styles.goalItem}>
            <span className={styles.goalLabel}>목표 은퇴 나이</span>
            <span className={styles.goalValue}>{retirementAge}세</span>
          </div>
          <div className={styles.goalItem}>
            <span className={styles.goalLabel}>은퇴까지 남은 기간</span>
            <span className={styles.goalValue}>{yearsToRetirement}년</span>
          </div>
          <div className={styles.goalItem}>
            <span className={styles.goalLabel}>목표 자산</span>
            <span className={styles.goalValue}>{targetAssetsInBillion}억원</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GoalVerificationPage;
`;
}

function generateAssetReadinessPage(profile, assets, retirement) {
  const totalAssets = assets.totalAssets || 850000;
  const targetAssets = retirement.targetAssets || 700000;
  const readinessRate = ((totalAssets / targetAssets) * 100).toFixed(1);

  return `import React from "react";
import styles from "../../templates/report/AssetReadinessPage.module.css";

function AssetReadinessPage() {
  const totalAssets = ${totalAssets};
  const targetAssets = ${targetAssets};
  const readinessRate = ${readinessRate};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 1-2</span>
          <span className={styles.sectionBadge}>ASSET READINESS</span>
        </div>
        <h1 className={styles.headerTitle}>자산 준비도 진단</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.readinessCard}>
          <h3 className={styles.cardTitle}>자산 준비도</h3>
          <div className={styles.readinessValue}>{readinessRate}%</div>
          <div className={styles.readinessBar}>
            <div className={styles.readinessProgress} style={{ width: \`\${Math.min(readinessRate, 100)}%\` }}></div>
          </div>
          <p className={styles.readinessNote}>
            현재 자산 {(totalAssets / 10000).toFixed(1)}억원 / 목표 {(targetAssets / 10000).toFixed(1)}억원
          </p>
        </div>
      </div>
    </div>
  );
}

export default AssetReadinessPage;
`;
}

function generateCashflowReadinessPage(profile, cashflow, retirement) {
  const annualIncome = cashflow.annualIncome || 6720;
  const annualExpense = cashflow.annualExpense || 6120;
  const netCashflow = annualIncome - annualExpense;

  return `import React from "react";
import styles from "../../templates/report/CashflowReadinessPage.module.css";

function CashflowReadinessPage() {
  const annualIncome = ${annualIncome};
  const annualExpense = ${annualExpense};
  const netCashflow = ${netCashflow};
  const isPositive = netCashflow >= 0;

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 1-3</span>
          <span className={styles.sectionBadge}>CASHFLOW READINESS</span>
        </div>
        <h1 className={styles.headerTitle}>현금흐름 준비도 진단</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryItem}>
            <span className={styles.label}>연간 수입</span>
            <span className={styles.value}>{annualIncome.toLocaleString()}만원</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.label}>연간 지출</span>
            <span className={styles.value}>{annualExpense.toLocaleString()}만원</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.label}>순 현금흐름</span>
            <span className={styles.value} style={{ color: isPositive ? '#10B981' : '#EF4444' }}>
              {isPositive ? '+' : ''}{netCashflow.toLocaleString()}만원
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CashflowReadinessPage;
`;
}

function generateAssetOverviewPage(assets, debt) {
  const totalAssets = assets.totalAssets || 852000;
  const realEstate = assets.realEstate || 681600;
  const financial = assets.financial || 126900;
  const other = assets.other || 43500;
  const totalDebt = debt.totalDebt || 21210;

  return `import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "../../templates/report/AssetOverviewPage.module.css";

function AssetOverviewPage() {
  const totalAssets = ${totalAssets};
  const realEstate = ${realEstate};
  const financial = ${financial};
  const other = ${other};
  const totalDebt = ${totalDebt};
  const netAssets = totalAssets - totalDebt;

  const chartOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c}만원 ({d}%)",
    },
    series: [
      {
        type: "pie",
        radius: ["45%", "70%"],
        data: [
          { value: realEstate, name: "부동산", itemStyle: { color: "#3B82F6" } },
          { value: financial, name: "금융자산", itemStyle: { color: "#10B981" } },
          { value: other, name: "기타자산", itemStyle: { color: "#F59E0B" } },
        ],
        label: { color: "#fff" },
      },
    ],
  };

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 2-1</span>
          <span className={styles.sectionBadge}>ASSET OVERVIEW</span>
        </div>
        <h1 className={styles.headerTitle}>자산 현황 브리핑</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <p className={styles.kpiLabel}>총 자산</p>
            <p className={styles.kpiValue}>{(totalAssets / 10000).toFixed(1)}억원</p>
          </div>
          <div className={styles.kpiCard}>
            <p className={styles.kpiLabel}>총 부채</p>
            <p className={styles.kpiValue}>{(totalDebt / 10000).toFixed(2)}억원</p>
          </div>
          <div className={styles.kpiCard}>
            <p className={styles.kpiLabel}>순 자산</p>
            <p className={styles.kpiValue}>{(netAssets / 10000).toFixed(1)}억원</p>
          </div>
        </div>
        <div className={styles.chartCard}>
          <ReactECharts option={chartOption} style={{ height: "300px" }} />
        </div>
      </div>
    </div>
  );
}

export default AssetOverviewPage;
`;
}

function generateCashflowAnalysisPage(profile, cashflow) {
  const currentAge = profile.age || 55;
  const retirementAge = profile.retirementAge || 65;
  const currentYear = new Date().getFullYear();

  return `import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "../../templates/report/CashflowAnalysisPage.module.css";

function CashflowAnalysisPage() {
  const currentAge = ${currentAge};
  const retirementAge = ${retirementAge};
  const currentYear = ${currentYear};
  const yearsToRetirement = retirementAge - currentAge;

  const chartData = [];
  for (let i = 0; i <= yearsToRetirement; i++) {
    chartData.push({
      year: currentYear + i,
      income: ${cashflow.annualIncome || 6720} + (i * 100),
      expense: ${cashflow.annualExpense || 6120} + (i * 80),
    });
  }

  const chartOption = {
    backgroundColor: "transparent",
    tooltip: { trigger: "axis" },
    legend: { data: ["수입", "지출"], textStyle: { color: "#9CA3AF" } },
    xAxis: {
      type: "category",
      data: chartData.map(d => d.year),
      axisLine: { lineStyle: { color: "#4B5563" } },
      axisLabel: { color: "#9CA3AF" },
    },
    yAxis: {
      type: "value",
      axisLabel: { formatter: (v) => (v / 10000).toFixed(1) + "억", color: "#9CA3AF" },
      splitLine: { lineStyle: { color: "#1F2937" } },
    },
    series: [
      { name: "수입", type: "bar", data: chartData.map(d => d.income), itemStyle: { color: "#3B82F6" } },
      { name: "지출", type: "bar", data: chartData.map(d => d.expense), itemStyle: { color: "#9CA3AF" } },
    ],
  };

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 2-2</span>
          <span className={styles.sectionBadge}>CASHFLOW ANALYSIS</span>
        </div>
        <h1 className={styles.headerTitle}>연도별 현금흐름 현황</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <ReactECharts option={chartOption} style={{ height: "400px" }} />
      </div>
    </div>
  );
}

export default CashflowAnalysisPage;
`;
}

function generateDebtManagementPage(debt) {
  const totalDebt = debt.totalDebt || 21210;

  return `import React from "react";
import styles from "../../templates/report/DebtManagementPage.module.css";

function DebtManagementPage() {
  const totalDebt = ${totalDebt};
  const debtItems = ${JSON.stringify(debt.items || [{ name: "주택담보대출", amount: 18000, rate: 4.5 }])};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 2-3</span>
          <span className={styles.sectionBadge}>DEBT MANAGEMENT</span>
        </div>
        <h1 className={styles.headerTitle}>부채 관리 및 상환 계획</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.debtSummary}>
          <h3>총 부채: {(totalDebt / 10000).toFixed(2)}억원</h3>
        </div>
        <div className={styles.debtList}>
          {debtItems.map((item, idx) => (
            <div key={idx} className={styles.debtItem}>
              <span className={styles.debtName}>{item.name}</span>
              <span className={styles.debtAmount}>{item.amount.toLocaleString()}만원</span>
              <span className={styles.debtRate}>{item.rate}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DebtManagementPage;
`;
}

function generateIncomeStructurePage(cashflow) {
  return `import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "../../templates/report/IncomeStructurePage.module.css";

function IncomeStructurePage() {
  const incomeData = ${JSON.stringify(
    cashflow.incomeBreakdown || [
      { name: "근로소득", value: 4200 },
      { name: "연금소득", value: 1320 },
      { name: "임대소득", value: 1200 },
    ]
  )};

  const chartOption = {
    backgroundColor: "transparent",
    tooltip: { trigger: "item" },
    series: [{
      type: "pie",
      radius: ["40%", "65%"],
      data: incomeData.map(d => ({ value: d.value, name: d.name })),
      label: { color: "#fff" },
    }],
  };

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-1</span>
          <span className={styles.sectionBadge}>INCOME STRUCTURE</span>
        </div>
        <h1 className={styles.headerTitle}>소득 구조 분석</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <ReactECharts option={chartOption} style={{ height: "350px" }} />
      </div>
    </div>
  );
}

export default IncomeStructurePage;
`;
}

function generateExpensePatternPage(cashflow) {
  return `import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "../../templates/report/ExpensePatternPage.module.css";

function ExpensePatternPage() {
  const expenseData = ${JSON.stringify(
    cashflow.expenseBreakdown || [
      { name: "생활비", value: 3000 },
      { name: "주거비", value: 1500 },
      { name: "교육비", value: 800 },
      { name: "의료비", value: 400 },
      { name: "기타", value: 420 },
    ]
  )};

  const chartOption = {
    backgroundColor: "transparent",
    tooltip: { trigger: "item" },
    series: [{
      type: "pie",
      radius: ["40%", "65%"],
      data: expenseData.map(d => ({ value: d.value, name: d.name })),
      label: { color: "#fff" },
    }],
  };

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-2</span>
          <span className={styles.sectionBadge}>EXPENSE PATTERN</span>
        </div>
        <h1 className={styles.headerTitle}>지출 패턴 분석</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <ReactECharts option={chartOption} style={{ height: "350px" }} />
      </div>
    </div>
  );
}

export default ExpensePatternPage;
`;
}

function generateSavingsCapacityPage(cashflow) {
  const annualIncome = cashflow.annualIncome || 6720;
  const annualExpense = cashflow.annualExpense || 6120;
  const savingsRate = (((annualIncome - annualExpense) / annualIncome) * 100).toFixed(1);

  return `import React from "react";
import styles from "../../templates/report/SavingsCapacityPage.module.css";

function SavingsCapacityPage() {
  const annualIncome = ${annualIncome};
  const annualExpense = ${annualExpense};
  const annualSavings = annualIncome - annualExpense;
  const monthlySavings = (annualSavings / 12).toFixed(1);
  const savingsRate = ${savingsRate};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-3</span>
          <span className={styles.sectionBadge}>SAVINGS CAPACITY</span>
        </div>
        <h1 className={styles.headerTitle}>저축/투자 가능 현금흐름</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.savingsCard}>
          <div className={styles.savingsItem}>
            <span className={styles.label}>연간 저축 가능액</span>
            <span className={styles.value}>{annualSavings.toLocaleString()}만원</span>
          </div>
          <div className={styles.savingsItem}>
            <span className={styles.label}>월 평균 저축액</span>
            <span className={styles.value}>{monthlySavings}만원</span>
          </div>
          <div className={styles.savingsItem}>
            <span className={styles.label}>저축률</span>
            <span className={styles.value}>{savingsRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SavingsCapacityPage;
`;
}

function generateActionPlanPage(cashflow) {
  return `import React from "react";
import styles from "../../templates/report/ActionPlanPage.module.css";

function ActionPlanPage() {
  const monthlyExpense = ${(cashflow.annualExpense || 6120) / 12};
  const targetSavingsRate = 15;
  const currentSavingsRate = ${(
    (((cashflow.annualIncome || 6720) - (cashflow.annualExpense || 6120)) /
      (cashflow.annualIncome || 6720)) *
    100
  ).toFixed(1)};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-4</span>
          <span className={styles.sectionBadge}>ACTION PLAN</span>
        </div>
        <h1 className={styles.headerTitle}>재무 구조 개선전략</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.planCards}>
          <div className={styles.planCard}>
            <h3>고정비 관리</h3>
            <p>월 고정 지출 최적화</p>
          </div>
          <div className={styles.planCard}>
            <h3>변동비 통제</h3>
            <p>식비, 문화비 절감</p>
          </div>
          <div className={styles.planCard}>
            <h3>저축률 목표</h3>
            <p>현재 {currentSavingsRate}% → 목표 {targetSavingsRate}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActionPlanPage;
`;
}

function generateRetirementRiskPage(profile, assets, cashflow) {
  return `import React from "react";
import styles from "../../templates/report/RetirementRiskPage.module.css";

function RetirementRiskPage() {
  const risks = [
    { name: "유동성 리스크", level: "중간", color: "#F59E0B" },
    { name: "소득 의존도", level: "낮음", color: "#3B82F6" },
    { name: "적자 구조", level: "낮음", color: "#10B981" },
    { name: "임대 중단", level: "낮음", color: "#3B82F6" },
  ];

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-5</span>
          <span className={styles.sectionBadge}>RISK ASSESSMENT</span>
        </div>
        <h1 className={styles.headerTitle}>은퇴 리스크 진단</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.riskGrid}>
          {risks.map((risk, idx) => (
            <div key={idx} className={styles.riskCard} style={{ borderColor: risk.color }}>
              <h3 className={styles.riskName}>{risk.name}</h3>
              <span className={styles.riskLevel} style={{ color: risk.color }}>{risk.level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RetirementRiskPage;
`;
}

function generateSummaryPage(profile, assets, cashflow) {
  return `import React from "react";
import styles from "../../templates/report/SummaryPage.module.css";

function SummaryPage() {
  const summary = {
    totalAssets: ${assets.totalAssets || 852000},
    annualIncome: ${cashflow.annualIncome || 6720},
    annualExpense: ${cashflow.annualExpense || 6120},
    savingsRate: ${(
      (((cashflow.annualIncome || 6720) - (cashflow.annualExpense || 6120)) /
        (cashflow.annualIncome || 6720)) *
      100
    ).toFixed(1)},
  };

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 3-6</span>
          <span className={styles.sectionBadge}>SUMMARY</span>
        </div>
        <h1 className={styles.headerTitle}>종합 요약</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <span className={styles.label}>총 자산</span>
            <span className={styles.value}>{(summary.totalAssets / 10000).toFixed(1)}억원</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.label}>연간 수입</span>
            <span className={styles.value}>{summary.annualIncome.toLocaleString()}만원</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.label}>저축률</span>
            <span className={styles.value}>{summary.savingsRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryPage;
`;
}

function generateCashflowGapPage(profile, cashflow, retirement) {
  return `import React from "react";
import styles from "../../templates/report/CashflowGapPage.module.css";

function CashflowGapPage() {
  const monthlyExpenseAfterRetirement = ${(cashflow.annualExpense || 6120) / 12 * 0.8};
  const monthlyIncomeAfterRetirement = ${(cashflow.annualIncome || 6720) / 12 * 0.4};
  const gap = monthlyExpenseAfterRetirement - monthlyIncomeAfterRetirement;

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-1</span>
          <span className={styles.sectionBadge}>CASHFLOW GAP</span>
        </div>
        <h1 className={styles.headerTitle}>현금흐름 갭 분석</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.gapAnalysis}>
          <div className={styles.gapItem}>
            <span className={styles.label}>은퇴 후 예상 월 지출</span>
            <span className={styles.value}>{monthlyExpenseAfterRetirement.toFixed(0)}만원</span>
          </div>
          <div className={styles.gapItem}>
            <span className={styles.label}>은퇴 후 예상 월 수입</span>
            <span className={styles.value}>{monthlyIncomeAfterRetirement.toFixed(0)}만원</span>
          </div>
          <div className={styles.gapItem}>
            <span className={styles.label}>월 현금흐름 갭</span>
            <span className={styles.value} style={{ color: gap > 0 ? '#EF4444' : '#10B981' }}>
              {gap > 0 ? '-' : '+'}{Math.abs(gap).toFixed(0)}만원
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CashflowGapPage;
`;
}

function generateDeficitBreakdownPage(profile, cashflow) {
  return `import React from "react";
import styles from "../../templates/report/DeficitBreakdownPage.module.css";

function DeficitBreakdownPage() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-2</span>
          <span className={styles.sectionBadge}>DEFICIT ANALYSIS</span>
        </div>
        <h1 className={styles.headerTitle}>적자 구간 분석</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.analysisContent}>
          <p className={styles.description}>
            은퇴 후 현금흐름 시뮬레이션 결과, 예상 적자 구간을 분석합니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DeficitBreakdownPage;
`;
}

function generateDeficitSolutionPage(profile, cashflow) {
  return `import React from "react";
import styles from "../../templates/report/DeficitSolutionPage.module.css";

function DeficitSolutionPage() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-3</span>
          <span className={styles.sectionBadge}>DEFICIT SOLUTION</span>
        </div>
        <h1 className={styles.headerTitle}>적자 해결 방안</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.solutionCards}>
          <div className={styles.solutionCard}>
            <h3>자산 재배치</h3>
            <p>부동산 비중 조정 및 금융자산 확대</p>
          </div>
          <div className={styles.solutionCard}>
            <h3>소득원 다양화</h3>
            <p>배당소득, 연금소득 확대</p>
          </div>
          <div className={styles.solutionCard}>
            <h3>지출 최적화</h3>
            <p>은퇴 후 생활비 조정</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeficitSolutionPage;
`;
}

function generateRetirementAssetStrategyPage(profile, assets, retirement) {
  return `import React from "react";
import styles from "../../templates/report/RetirementAssetStrategyPage.module.css";

function RetirementAssetStrategyPage() {
  const currentAssets = ${assets.totalAssets || 852000};
  const targetAssets = ${retirement.targetAssets || 700000};
  const achievementRate = ((currentAssets / targetAssets) * 100).toFixed(1);

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-4</span>
          <span className={styles.sectionBadge}>ASSET STRATEGY</span>
        </div>
        <h1 className={styles.headerTitle}>은퇴 시점 목표 자산 달성 전략</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.strategyContent}>
          <div className={styles.achievementCard}>
            <h3>목표 달성률</h3>
            <span className={styles.achievementValue}>{achievementRate}%</span>
          </div>
          <div className={styles.targetInfo}>
            <p>현재 자산: {(currentAssets / 10000).toFixed(1)}억원</p>
            <p>목표 자산: {(targetAssets / 10000).toFixed(1)}억원</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RetirementAssetStrategyPage;
`;
}

function generatePortfolioHoldingsPage(portfolio) {
  return `import React from "react";
import styles from "../../templates/report/PortfolioHoldingsPage.module.css";

function PortfolioHoldingsPage() {
  const holdings = ${JSON.stringify(
    portfolio.holdings || [
      { name: "국내주식", value: 30000, ratio: 25 },
      { name: "해외주식", value: 24000, ratio: 20 },
      { name: "채권", value: 36000, ratio: 30 },
      { name: "예금", value: 30000, ratio: 25 },
    ]
  )};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-5</span>
          <span className={styles.sectionBadge}>PORTFOLIO</span>
        </div>
        <h1 className={styles.headerTitle}>포트폴리오 보유 현황</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.holdingsList}>
          {holdings.map((item, idx) => (
            <div key={idx} className={styles.holdingItem}>
              <span className={styles.holdingName}>{item.name}</span>
              <span className={styles.holdingValue}>{item.value.toLocaleString()}만원</span>
              <span className={styles.holdingRatio}>{item.ratio}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortfolioHoldingsPage;
`;
}

function generateInvestmentSuitabilityPage(portfolio) {
  return `import React from "react";
import styles from "../../templates/report/InvestmentSuitabilityPage.module.css";

function InvestmentSuitabilityPage() {
  const investorType = "${portfolio.investorType || "안정추구형"}";
  const riskTolerance = ${portfolio.riskTolerance || 40};

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-6</span>
          <span className={styles.sectionBadge}>SUITABILITY</span>
        </div>
        <h1 className={styles.headerTitle}>투자 성향 진단</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.suitabilityCard}>
          <h3 className={styles.investorType}>{investorType}</h3>
          <div className={styles.riskMeter}>
            <span className={styles.riskLabel}>위험 감수도</span>
            <div className={styles.riskBar}>
              <div className={styles.riskFill} style={{ width: \`\${riskTolerance}%\` }}></div>
            </div>
            <span className={styles.riskValue}>{riskTolerance}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvestmentSuitabilityPage;
`;
}

function generateRiskReturnAnalysisPage(portfolio) {
  return `import React from "react";
import styles from "../../templates/report/RiskReturnAnalysisPage.module.css";

function RiskReturnAnalysisPage() {
  const assetClasses = [
    { name: "국내주식", risk: 18, return: 8 },
    { name: "해외주식", risk: 22, return: 10 },
    { name: "채권", risk: 5, return: 4 },
    { name: "예금", risk: 1, return: 2 },
  ];

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-7</span>
          <span className={styles.sectionBadge}>RISK-RETURN</span>
        </div>
        <h1 className={styles.headerTitle}>리스크-수익률 분석</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.analysisTable}>
          <div className={styles.tableHeader}>
            <span>자산군</span>
            <span>리스크</span>
            <span>기대수익률</span>
          </div>
          {assetClasses.map((asset, idx) => (
            <div key={idx} className={styles.tableRow}>
              <span>{asset.name}</span>
              <span>{asset.risk}%</span>
              <span>{asset.return}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RiskReturnAnalysisPage;
`;
}

function generatePortfolioExamplesPage(portfolio) {
  return `import React from "react";
import styles from "../../templates/report/PortfolioExamplesPage.module.css";

function PortfolioExamplesPage() {
  const portfolioExamples = [
    { name: "안정형", stocks: 20, bonds: 60, cash: 20 },
    { name: "균형형", stocks: 40, bonds: 40, cash: 20 },
    { name: "성장형", stocks: 60, bonds: 30, cash: 10 },
  ];

  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.headerBadges}>
          <span className={styles.stepBadge}>STEP 4-8</span>
          <span className={styles.sectionBadge}>PORTFOLIO EXAMPLES</span>
        </div>
        <h1 className={styles.headerTitle}>포트폴리오 예시</h1>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.mainContent}>
        <div className={styles.examplesGrid}>
          {portfolioExamples.map((portfolio, idx) => (
            <div key={idx} className={styles.exampleCard}>
              <h3 className={styles.portfolioName}>{portfolio.name}</h3>
              <div className={styles.allocation}>
                <div className={styles.allocItem}>
                  <span>주식</span>
                  <span>{portfolio.stocks}%</span>
                </div>
                <div className={styles.allocItem}>
                  <span>채권</span>
                  <span>{portfolio.bonds}%</span>
                </div>
                <div className={styles.allocItem}>
                  <span>현금</span>
                  <span>{portfolio.cash}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortfolioExamplesPage;
`;
}

function generatePlaceholderPage(pageId) {
  return `import React from "react";

function ${pageId}() {
  return (
    <div style={{ padding: "40px", color: "#fff", background: "#0B1828", minHeight: "100vh" }}>
      <h1>${pageId}</h1>
      <p>이 페이지는 아직 구현되지 않았습니다.</p>
    </div>
  );
}

export default ${pageId};
`;
}

// ============================================
// 유틸리티 함수
// ============================================

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============================================
// 메인 실행
// ============================================

async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log("사용법: node scripts/generateReport.js <userId> <dataFilePath>");
    console.log("예시: node scripts/generateReport.js user002 ./data/user002-data.json");
    console.log("\n데이터 파일 형식 예시:");
    console.log(
      JSON.stringify(
        {
          profile: { name: "김철수", age: 50, retirementAge: 60 },
          assets: {
            totalAssets: 500000,
            realEstate: 300000,
            financial: 150000,
            other: 50000,
          },
          cashflow: { annualIncome: 8000, annualExpense: 6000 },
          debt: { totalDebt: 10000, items: [{ name: "주택담보대출", amount: 10000, rate: 4.0 }] },
          retirement: { targetAssets: 600000, retirementAge: 60 },
          portfolio: { investorType: "균형추구형", riskTolerance: 50 },
        },
        null,
        2
      )
    );
    process.exit(1);
  }

  const userId = args[0];
  const dataFilePath = args[1];

  // 데이터 파일 읽기
  let data;
  try {
    const dataContent = fs.readFileSync(dataFilePath, "utf-8");
    data = JSON.parse(dataContent);
  } catch (error) {
    console.error(`데이터 파일을 읽을 수 없습니다: ${dataFilePath}`);
    console.error(error.message);
    process.exit(1);
  }

  // 보고서 폴더 생성
  const reportDir = path.join(__dirname, "..", "src", "reports", userId);

  if (fs.existsSync(reportDir)) {
    console.log(`경고: ${reportDir} 폴더가 이미 존재합니다. 덮어쓰시겠습니까? (y/n)`);
    // 실제 구현에서는 readline으로 입력 받기
  }

  fs.mkdirSync(reportDir, { recursive: true });

  console.log(`\n📁 보고서 폴더 생성: ${reportDir}`);

  // 파일 생성
  const filesToCreate = [
    { name: "index.jsx", content: generateIndexFile(userId, data) },
    { name: "data.js", content: generateDataFile(data) },
    { name: "Report.module.css", content: generateCssFile() },
  ];

  // 각 페이지 컴포넌트 파일 생성
  for (const page of REPORT_PAGES) {
    filesToCreate.push({
      name: `${page.id}.jsx`,
      content: generatePageComponent(page.id, data),
    });
  }

  // 파일 쓰기
  for (const file of filesToCreate) {
    const filePath = path.join(reportDir, file.name);
    fs.writeFileSync(filePath, file.content);
    console.log(`✅ ${file.name} 생성 완료`);
  }

  console.log(`\n🎉 ${userId} 보고서 생성 완료!`);
  console.log(`총 ${filesToCreate.length}개 파일이 생성되었습니다.`);
  console.log(`\n보고서 확인: src/reports/${userId}/`);
}

main().catch(console.error);
