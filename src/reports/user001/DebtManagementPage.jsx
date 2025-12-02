import React from "react";
import styles from "./DebtManagementPage.module.css";

/**
 * 부채 관리 및 상환 계획 (Page 10)
 */
function DebtManagementPage() {
  // 하드코딩 값
  const totalDebt = 21210; // 2.12억원 (만원 단위)
  const totalAssets = 852000; // 85.2억원
  const mainDebtName = "상가담보대출";

  const rentalIncome = 1200; // 월 100만원 * 12
  const monthlyRentalIncome = 100;
  const debtInterest = 954; // 연 954만원
  const monthlyDebtInterest = 79.5;

  const debtRatio = 2.5; // 부채비율 2.5%
  const dsr = 14.2; // DSR 14.2%
  const interestCoverageRatio = 1.26; // 이자보상배율
  const plannedRepaymentYear = 2035;

  const riskLevel = { level: "낮음", color: "#10B981" };
  const leverageEffect = true; // 수익률 > 이자율

  return (
    <div className={styles.slideContainer}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerBadges}>
            <span className={styles.stepBadge}>STEP 2-3</span>
            <span className={styles.sectionBadge}>DEBT MANAGEMENT</span>
          </div>
          <h1 className={styles.headerTitle}>부채 관리 및 상환 계획</h1>
        </div>
        <div className={styles.headerDescription}>
          <p>보유 중인 부채의 효율적 관리와 금리 리스크 방어 전략입니다.</p>
          <p>안정적인 현금흐름 유지를 위한 구체적인 상환 로드맵을 제시합니다.</p>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.cardGrid}>
          {/* Card 1: 부채 현황 */}
          <div className={styles.card}>
            <div className={styles.cardAccent} style={{ backgroundColor: "#EF4444" }}></div>
            <div className={styles.iconBox} style={{
              backgroundColor: "rgba(239, 68, 68, 0.2)",
              borderColor: "#EF4444"
            }}>
              <i className="fas fa-building" style={{ color: "#EF4444" }}></i>
            </div>
            <h3 className={styles.cardTitle}>부채 현황 진단</h3>
            <p className={styles.cardSubtitle} style={{ color: "#EF4444" }}>
              {mainDebtName} 보유 중
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>대출 잔액:</span> {totalDebt.toFixed(1)}만원
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>담보 물건:</span> {mainDebtName}
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>대출 성격:</span> 레버리지 투자형
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>부채 건수:</span> 1건
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>총 대출금</span>
              <span className={styles.footerValue}>
                {(totalDebt / 10000).toFixed(1)}<span className={styles.footerUnit}>억원</span>
              </span>
            </div>
          </div>

          {/* Card 2: 상환 계획 */}
          <div className={styles.card}>
            <div className={styles.cardAccent} style={{ backgroundColor: "#3B82F6" }}></div>
            <div className={styles.iconBox} style={{
              backgroundColor: "rgba(59, 130, 246, 0.2)",
              borderColor: "#3B82F6"
            }}>
              <i className="fas fa-file-invoice-dollar" style={{ color: "#3B82F6" }}></i>
            </div>
            <h3 className={styles.cardTitle}>상환 로드맵</h3>
            <p className={styles.cardSubtitle} style={{ color: "#3B82F6" }}>
              임대 소득 활용 전략
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>이자 상환:</span> 임대 수입으로 충당
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>원금 상환:</span> 자산 매도 후 상환
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>목표 시점:</span> {plannedRepaymentYear}년
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>월 이자:</span> {monthlyDebtInterest.toFixed(1)}만원
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>월 상환 재원</span>
              <span className={styles.footerValue}>
                임대수익<span className={styles.footerUnit}>활용</span>
              </span>
            </div>
          </div>

          {/* Card 3: 금리 리스크 */}
          <div className={styles.card}>
            <div className={styles.cardAccent} style={{ backgroundColor: "#F59E0B" }}></div>
            <div className={styles.iconBox} style={{
              backgroundColor: "rgba(245, 158, 11, 0.2)",
              borderColor: "#F59E0B"
            }}>
              <i className="fas fa-chart-line" style={{ color: "#F59E0B" }}></i>
            </div>
            <h3 className={styles.cardTitle}>리스크 관리</h3>
            <p className={styles.cardSubtitle} style={{ color: "#F59E0B" }}>
              금리 변동성 방어 전략
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>금리 모니터링:</span> 6개월 단위 금리 점검
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>대환 전략:</span> 금리 인하기 고정금리 전환
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>유동성:</span> 비상금 확보로 이자 연체 방지
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>DSR:</span> {dsr.toFixed(1)}% (소득 대비 이자)
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>리스크 등급</span>
              <span className={styles.footerValue}>
                {riskLevel.level}<span className={styles.footerUnit}>(안정)</span>
              </span>
            </div>
          </div>

          {/* Card 4: 건전성 지표 */}
          <div className={styles.card}>
            <div className={styles.cardAccent} style={{ backgroundColor: "#10B981" }}></div>
            <div className={styles.iconBox} style={{
              backgroundColor: "rgba(16, 185, 129, 0.2)",
              borderColor: "#10B981"
            }}>
              <i className="fas fa-balance-scale" style={{ color: "#10B981" }}></i>
            </div>
            <h3 className={styles.cardTitle}>재무 건전성</h3>
            <p className={styles.cardSubtitle} style={{ color: "#10B981" }}>
              부채 비율 및 상환 여력
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>레버리지:</span> 수익률 {">"} 이자율 (양호)
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>DSCR:</span> 임대소득으로 이자 커버 가능
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>출구 전략:</span> 자산 매각으로 상환
              </p>
              <p className={styles.checkItem}>
                <span className={styles.itemLabel}>부채 비율:</span> {debtRatio.toFixed(1)}%
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>이자보상배율</span>
              <span className={styles.footerValue}>
                {interestCoverageRatio.toFixed(1)}<span className={styles.footerUnit}>배 이상</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DebtManagementPage;
