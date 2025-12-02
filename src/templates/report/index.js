/**
 * 보고서 템플릿 - 기본 페이지 순서 및 구성
 *
 * 이 파일은 보고서의 기본 구조를 정의합니다.
 * 새로운 사용자 보고서 생성 시 이 순서를 따릅니다.
 */

// 페이지 컴포넌트 임포트
import CoverPage from "./CoverPage";
import TableOfContentsPage from "./TableOfContentsPage";
import SectionOverviewPage from "./SectionOverviewPage";
import GoalVerificationPage from "./GoalVerificationPage";
import AssetReadinessPage from "./AssetReadinessPage";
import CashflowReadinessPage from "./CashflowReadinessPage";
import Section2OverviewPage from "./Section2OverviewPage";
import AssetOverviewPage from "./AssetOverviewPage";
import CashflowAnalysisPage from "./CashflowAnalysisPage";
import DebtManagementPage from "./DebtManagementPage";
import Section3OverviewPage from "./Section3OverviewPage";
import IncomeStructurePage from "./IncomeStructurePage";
import ExpensePatternPage from "./ExpensePatternPage";
import SavingsCapacityPage from "./SavingsCapacityPage";
import ActionPlanPage from "./ActionPlanPage";
import RetirementRiskPage from "./RetirementRiskPage";
import SummaryPage from "./SummaryPage";
import Section4OverviewPage from "./Section4OverviewPage";
import CashflowGapPage from "./CashflowGapPage";
import DeficitBreakdownPage from "./DeficitBreakdownPage";
import DeficitSolutionPage from "./DeficitSolutionPage";
import RetirementAssetStrategyPage from "./RetirementAssetStrategyPage";
import PortfolioHoldingsPage from "./PortfolioHoldingsPage";
import InvestmentSuitabilityPage from "./InvestmentSuitabilityPage";
import RiskReturnAnalysisPage from "./RiskReturnAnalysisPage";
import PortfolioExamplesPage from "./PortfolioExamplesPage";

/**
 * 보고서 페이지 순서 정의
 *
 * 각 페이지 정보:
 * - id: 고유 식별자 (파일명으로도 사용)
 * - name: 페이지 한글명
 * - component: React 컴포넌트
 * - section: 소속 섹션 (1~4)
 * - description: 페이지 설명
 */
export const REPORT_PAGES = [
  // === 표지 및 목차 ===
  {
    id: "CoverPage",
    name: "표지",
    component: CoverPage,
    section: 0,
    description: "보고서 표지 페이지",
  },
  {
    id: "TableOfContentsPage",
    name: "목차",
    component: TableOfContentsPage,
    section: 0,
    description: "보고서 목차",
  },

  // === STEP 1: 목표 확인 및 데이터 검증 ===
  {
    id: "SectionOverviewPage",
    name: "STEP 1 개요",
    component: SectionOverviewPage,
    section: 1,
    description: "정밀 진단 섹션 개요",
  },
  {
    id: "GoalVerificationPage",
    name: "목표 확인 및 데이터 검증",
    component: GoalVerificationPage,
    section: 1,
    description: "재무 목표 및 기초 데이터 검증",
  },
  {
    id: "AssetReadinessPage",
    name: "자산 준비도 진단",
    component: AssetReadinessPage,
    section: 1,
    description: "은퇴 시점 목표 자산 달성 가능성 진단",
  },
  {
    id: "CashflowReadinessPage",
    name: "현금흐름 준비도 진단",
    component: CashflowReadinessPage,
    section: 1,
    description: "은퇴 후 현금흐름 지속 가능성 진단",
  },

  // === STEP 2: 재무 현황 진단 ===
  {
    id: "Section2OverviewPage",
    name: "STEP 2 개요",
    component: Section2OverviewPage,
    section: 2,
    description: "재무 현황 진단 섹션 개요",
  },
  {
    id: "AssetOverviewPage",
    name: "자산 현황 브리핑",
    component: AssetOverviewPage,
    section: 2,
    description: "총자산 구성 및 부채 건전성 진단",
  },
  {
    id: "CashflowAnalysisPage",
    name: "연도별 현금흐름 현황",
    component: CashflowAnalysisPage,
    section: 2,
    description: "은퇴 시점까지 연간 현금흐름 시뮬레이션",
  },
  {
    id: "DebtManagementPage",
    name: "부채 관리 및 상환 계획",
    component: DebtManagementPage,
    section: 2,
    description: "부채 현황 및 상환 로드맵",
  },

  // === STEP 3: 현금흐름 상세 분석 ===
  {
    id: "Section3OverviewPage",
    name: "STEP 3 개요",
    component: Section3OverviewPage,
    section: 3,
    description: "현금흐름 상세 분석 섹션 개요",
  },
  {
    id: "IncomeStructurePage",
    name: "소득 구조 분석",
    component: IncomeStructurePage,
    section: 3,
    description: "소득원별 구성 및 추이 분석",
  },
  {
    id: "ExpensePatternPage",
    name: "지출 패턴 분석",
    component: ExpensePatternPage,
    section: 3,
    description: "지출 항목별 구성 및 트렌드",
  },
  {
    id: "SavingsCapacityPage",
    name: "저축/투자 가능 현금흐름",
    component: SavingsCapacityPage,
    section: 3,
    description: "저축 여력 및 권장 수준 비교",
  },
  {
    id: "ActionPlanPage",
    name: "재무 구조 개선전략",
    component: ActionPlanPage,
    section: 3,
    description: "지출 절감 및 저축 확대 실행 계획",
  },
  {
    id: "RetirementRiskPage",
    name: "은퇴 리스크 진단",
    component: RetirementRiskPage,
    section: 3,
    description: "4대 핵심 리스크 매트릭스",
  },
  {
    id: "SummaryPage",
    name: "종합 요약",
    component: SummaryPage,
    section: 3,
    description: "현금흐름 분석 종합 요약",
  },

  // === STEP 4: 은퇴 전략 및 포트폴리오 ===
  {
    id: "Section4OverviewPage",
    name: "STEP 4 개요",
    component: Section4OverviewPage,
    section: 4,
    description: "은퇴 전략 섹션 개요",
  },
  {
    id: "CashflowGapPage",
    name: "현금흐름 갭 분석",
    component: CashflowGapPage,
    section: 4,
    description: "은퇴 후 현금흐름 부족분 분석",
  },
  {
    id: "DeficitBreakdownPage",
    name: "적자 구간 분석",
    component: DeficitBreakdownPage,
    section: 4,
    description: "적자 발생 구간 상세 분석",
  },
  {
    id: "DeficitSolutionPage",
    name: "적자 해결 방안",
    component: DeficitSolutionPage,
    section: 4,
    description: "적자 해결을 위한 전략 제시",
  },
  {
    id: "RetirementAssetStrategyPage",
    name: "은퇴 시점 목표 자산 달성 전략",
    component: RetirementAssetStrategyPage,
    section: 4,
    description: "목표 자산 달성률 및 시나리오 분석",
  },
  {
    id: "PortfolioHoldingsPage",
    name: "포트폴리오 보유 현황",
    component: PortfolioHoldingsPage,
    section: 4,
    description: "현재 투자 포트폴리오 구성",
  },
  {
    id: "InvestmentSuitabilityPage",
    name: "투자 성향 진단",
    component: InvestmentSuitabilityPage,
    section: 4,
    description: "투자자 성향 및 적합 포트폴리오",
  },
  {
    id: "RiskReturnAnalysisPage",
    name: "리스크-수익률 분석",
    component: RiskReturnAnalysisPage,
    section: 4,
    description: "자산별 리스크-수익률 매트릭스",
  },
  {
    id: "PortfolioExamplesPage",
    name: "포트폴리오 예시",
    component: PortfolioExamplesPage,
    section: 4,
    description: "권장 포트폴리오 구성 예시",
  },
];

/**
 * 총 페이지 수
 */
export const TOTAL_PAGES = REPORT_PAGES.length;

/**
 * 섹션별 페이지 그룹핑
 */
export const SECTIONS = {
  0: { name: "표지/목차", pages: REPORT_PAGES.filter(p => p.section === 0) },
  1: { name: "STEP 1: 정밀 진단", pages: REPORT_PAGES.filter(p => p.section === 1) },
  2: { name: "STEP 2: 재무 현황", pages: REPORT_PAGES.filter(p => p.section === 2) },
  3: { name: "STEP 3: 현금흐름 분석", pages: REPORT_PAGES.filter(p => p.section === 3) },
  4: { name: "STEP 4: 은퇴 전략", pages: REPORT_PAGES.filter(p => p.section === 4) },
};

/**
 * 페이지 ID로 페이지 정보 찾기
 */
export const getPageById = (id) => REPORT_PAGES.find(p => p.id === id);

/**
 * 페이지 번호로 페이지 정보 찾기 (1-indexed)
 */
export const getPageByNumber = (pageNumber) => REPORT_PAGES[pageNumber - 1];

/**
 * 기본 내보내기 - 모든 컴포넌트
 */
export {
  CoverPage,
  TableOfContentsPage,
  SectionOverviewPage,
  GoalVerificationPage,
  AssetReadinessPage,
  CashflowReadinessPage,
  Section2OverviewPage,
  AssetOverviewPage,
  CashflowAnalysisPage,
  DebtManagementPage,
  Section3OverviewPage,
  IncomeStructurePage,
  ExpensePatternPage,
  SavingsCapacityPage,
  ActionPlanPage,
  RetirementRiskPage,
  SummaryPage,
  Section4OverviewPage,
  CashflowGapPage,
  DeficitBreakdownPage,
  DeficitSolutionPage,
  RetirementAssetStrategyPage,
  PortfolioHoldingsPage,
  InvestmentSuitabilityPage,
  RiskReturnAnalysisPage,
  PortfolioExamplesPage,
};
