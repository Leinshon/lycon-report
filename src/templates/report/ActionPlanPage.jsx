import React from "react";
import styles from "./ActionPlanPage.module.css";

/**
 * 재무 구조 개선전략 (Action Plan) (Page 15)
 */
function ActionPlanPage() {
  // 하드코딩 값
  const totalIncome = 6720; // 연 6,720만원
  const totalExpense = 6120; // 연 6,120만원
  const monthlyBalance = 50; // 월 50만원 흑자

  const monthlyExpense = 510; // 월 510만원

  // 주요 지출 항목 (월 기준)
  const foodExpense = 168.3; // 식비 33% (168.3만원)
  const clothingExpense = 56.1; // 의류·잡화 11% (56.1만원)
  const cultureExpense = 25.5; // 문화·여가 5% (25.5만원)
  const utilitiesExpense = 40.8; // 공과금 8%
  const communicationExpense = 7.65; // 통신비 1.5%

  // 고정비 절감 목표
  const fixedCostSavings = 6.4; // 약 6.4만원

  // 변동비 절감 목표
  const variableCostSavings = 58.0; // 약 58만원

  // 총 절감액
  const totalSavings = 64.4;

  // 목표 흑자
  const targetSurplus = 114.4; // 현재 50 + 절감 64.4

  // 예비비 목표
  const monthlyIncome = 560; // 월 560만원
  const emergencyFundMonthly = 42; // 7.5% (42만원)
  const emergencyFundAnnual = 504; // 연 504만원

  return (
    <div className={styles.slideContainer}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerBadges}>
            <span className={styles.stepBadge}>STEP 3-4</span>
            <span className={styles.sectionBadge}>ACTION PLAN STRATEGY</span>
          </div>
          <h1 className={styles.headerTitle}>재무 구조 개선전략 (Action Plan)</h1>
        </div>
        <div className={styles.headerDescription}>
          <p>
            현재의 월 {monthlyBalance.toFixed(1)}만원 흑자 구조를 월{" "}
            {targetSurplus.toFixed(0)}만원 흑자로 전환하기 위한 실질적 실행 계획입니다.
          </p>
          <p>변동비 중심의 강도 높은 지출 통제와 고정비 관리 효율화가 핵심입니다.</p>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.cardsGrid}>
          {/* Card 1: 고정비 구조조정 */}
          <div className={styles.actionCard}>
            <div
              className={styles.cardAccent}
              style={{ backgroundColor: "#3B82F6" }}
            ></div>
            <div
              className={styles.actionIconBox}
              style={{
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                borderColor: "#1E40AF",
                color: "#60A5FA",
              }}
            >
              <i className="fas fa-sliders-h"></i>
            </div>
            <h3 className={styles.cardTitle}>고정비 관리 최적화</h3>
            <p className={styles.cardSubtitle} style={{ color: "#60A5FA" }}>
              고정 지출의 효율성 제고
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>고정 지출 관리:</span> 자동이체일
                조정 및 월할 적립
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>통신/구독료:</span> 알뜰폰 전환 및
                미사용 구독 해지
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>주거비 최적화:</span> 대출 금리
                비교 및 대환 검토
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>월 예상 절감액</span>
              <span className={styles.footerValue}>
                {fixedCostSavings.toFixed(1)}
                <span className={styles.footerUnit}>만원</span>
              </span>
            </div>
          </div>

          {/* Card 2: 변동비 구조조정 */}
          <div className={styles.actionCard}>
            <div
              className={styles.cardAccent}
              style={{ backgroundColor: "#F59E0B" }}
            ></div>
            <div
              className={styles.actionIconBox}
              style={{
                backgroundColor: "rgba(245, 158, 11, 0.2)",
                borderColor: "#D97706",
                color: "#FBBF24",
              }}
            >
              <i className="fas fa-scissors"></i>
            </div>
            <h3 className={styles.cardTitle}>변동비 통제</h3>
            <p className={styles.cardSubtitle} style={{ color: "#FBBF24" }}>
              식비/문화비 집중 감축 (-20%)
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>
                  식비({foodExpense.toFixed(1)}만):
                </span>{" "}
                주단위 예산 및 배달 축소
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>
                  의류/잡화({clothingExpense.toFixed(1)}만):
                </span>{" "}
                구매 횟수 제한 (30% 절감)
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>
                  문화/여가({cultureExpense.toFixed(1)}만):
                </span>{" "}
                무료 혜택 활용 및 긴축
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>월 예상 절감액</span>
              <span className={styles.footerValue}>
                {variableCostSavings.toFixed(1)}
                <span className={styles.footerUnit}>만원</span>
              </span>
            </div>
          </div>

          {/* Card 3: 선저축 습관 */}
          <div className={styles.actionCard}>
            <div
              className={styles.cardAccent}
              style={{ backgroundColor: "#10B981" }}
            ></div>
            <div
              className={styles.actionIconBox}
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.2)",
                borderColor: "#059669",
                color: "#34D399",
              }}
            >
              <i className="fas fa-piggy-bank"></i>
            </div>
            <h3 className={styles.cardTitle}>선저축 시스템</h3>
            <p className={styles.cardSubtitle} style={{ color: "#34D399" }}>
              흑자 확대 및 강제 저축
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>흑자 전환:</span> 월{" "}
                {monthlyBalance.toFixed(1)}만원 흑자 →{" "}
                {targetSurplus.toFixed(1)}만원 흑자
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>자동이체:</span> 급여일 익일
                100% 자동 이체
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>파킹통장:</span> 단기
                유동자금(CMA) 활용
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>월 목표 흑자</span>
              <span className={styles.footerValue}>
                {targetSurplus.toFixed(0)}
                <span className={styles.footerUnit}>만원+</span>
              </span>
            </div>
          </div>

          {/* Card 4: 이벤트 지출 관리 */}
          <div className={styles.actionCard}>
            <div
              className={styles.cardAccent}
              style={{ backgroundColor: "#EF4444" }}
            ></div>
            <div
              className={styles.actionIconBox}
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.2)",
                borderColor: "#DC2626",
                color: "#F87171",
              }}
            >
              <i className="fas fa-calendar-check"></i>
            </div>
            <h3 className={styles.cardTitle}>이벤트 예비비</h3>
            <p className={styles.cardSubtitle} style={{ color: "#F87171" }}>
              비정기 지출 리스크 방어
            </p>
            <div className={styles.cardContent}>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>연간 예산:</span> 명절, 휴가,
                경조사비 별도 책정
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>예비비 적립:</span> 월 소득의
                5~10% 별도 계좌 이체
              </p>
              <p className={styles.checkItem}>
                <span className={styles.checkItemLabel}>보너스 활용:</span> 상여금 전액
                예비비 충당
              </p>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>연간 예비비 목표</span>
              <span className={styles.footerValue}>
                {emergencyFundAnnual.toFixed(0)}
                <span className={styles.footerUnit}>만원</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActionPlanPage;
