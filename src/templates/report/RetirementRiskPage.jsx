import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import styles from "./RetirementRiskPage.module.css";

/**
 * 은퇴 리스크 진단 (Page 16)
 */
function RetirementRiskPage() {
  const chartRef = useRef(null);

  // 하드코딩 값
  const currentAge = 55;
  const retirementAge = 65;
  const currentYear = 2025;

  const totalIncome = 6720; // 연 6,720만원
  const totalExpense = 6120;
  const annualBalance = 600;
  const monthlyBalance = 50;
  const savingsRate = 8.9;

  const totalAssets = 852000; // 85.2억원 (만원 단위)
  const realEstateValue = 681600; // 68.16억원 (80%)

  const otherIncome = 2520; // 기타 소득
  const otherIncomeDependency = 37.5; // 기타소득 의존도 37.5%

  const rentalIncome = 1200; // 연 1,200만원
  const monthlyRental = 100;

  // 리스크 매트릭스 데이터 (하드코딩)
  const risks = [
    {
      name: "유동성 리스크",
      probability: 5,
      impact: 6,
      severity: 30,
      color: "#F59E0B",
    },
    {
      name: "소득 의존도",
      probability: 4,
      impact: 5,
      severity: 20,
      color: "#3B82F6",
    },
    {
      name: "적자 구조",
      probability: 5,
      impact: 4,
      severity: 20,
      color: "#3B82F6",
    },
    {
      name: "임대 중단",
      probability: 4,
      impact: 3,
      severity: 12,
      color: "#3B82F6",
    },
  ];

  // Chart
  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option = {
      backgroundColor: "transparent",
      grid: {
        top: "10%",
        right: "10%",
        bottom: "10%",
        left: "10%",
        containLabel: true,
      },
      xAxis: {
        type: "value",
        name: "발생 가능성",
        nameLocation: "center",
        nameGap: 25,
        min: 0,
        max: 10,
        splitLine: { show: false },
        axisLine: { lineStyle: { color: "#6B7280" } },
        axisLabel: { show: false },
      },
      yAxis: {
        type: "value",
        name: "재무적 영향도",
        nameLocation: "center",
        nameGap: 25,
        min: 0,
        max: 10,
        splitLine: { show: false },
        axisLine: { lineStyle: { color: "#6B7280" } },
        axisLabel: { show: false },
      },
      series: [
        {
          type: "scatter",
          symbolSize: (data) => data[2] * 1.5,
          data: risks.map((risk) => ({
            value: [risk.probability, risk.impact, risk.severity],
            name: risk.name,
            itemStyle: {
              color: risk.color,
              shadowBlur: 10,
              shadowColor: risk.color,
            },
          })),
          label: {
            show: true,
            formatter: (param) => param.data.name,
            position: "top",
            color: "#fff",
            fontSize: 12,
            fontWeight: "bold",
          },
          markArea: {
            silent: true,
            itemStyle: {
              color: "transparent",
              borderWidth: 1,
              borderType: "dashed",
            },
            data: [
              [
                {
                  name: "High Risk Zone",
                  xAxis: 5,
                  yAxis: 5,
                  itemStyle: { color: "rgba(239, 68, 68, 0.1)" },
                  label: {
                    position: "insideTopRight",
                    color: "rgba(239, 68, 68, 0.5)",
                    fontSize: 10,
                  },
                },
                { xAxis: 10, yAxis: 10 },
              ],
              [
                {
                  xAxis: 0,
                  yAxis: 0,
                  itemStyle: { color: "rgba(59, 130, 246, 0.05)" },
                },
                { xAxis: 5, yAxis: 5 },
              ],
            ],
          },
          markLine: {
            silent: true,
            lineStyle: { color: "#4B5563", type: "dashed", width: 1 },
            data: [{ xAxis: 5 }, { yAxis: 5 }],
            symbol: "none",
            label: { show: false },
          },
        },
      ],
    };

    chart.setOption(option);

    return () => chart.dispose();
  }, []);

  return (
    <div className={styles.slideContainer}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerBadges}>
            <span className={styles.stepBadge}>STEP 4</span>
            <span className={styles.sectionBadge}>RISK ASSESSMENT MATRIX</span>
          </div>
          <h1 className={styles.headerTitle}>은퇴 리스크 진단</h1>
        </div>
        <div className={styles.headerDescription}>
          <p>재무 시뮬레이션 결과 도출된 4대 핵심 리스크입니다.</p>
          <p>현금흐름과 소득 구조의 취약성에 대한 대비가 필요합니다.</p>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>
              <i className="fas fa-crosshairs" style={{ color: "#D4AF37" }}></i>
              리스크 매트릭스 (영향도 × 가능성)
            </h3>
            <div className={styles.chartContainer} ref={chartRef}></div>
            <div className={styles.chartLegend}>
              <div className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: "#EF4444" }}
                ></span>
                Critical Risk
              </div>
              <div className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: "#F59E0B" }}
                ></span>
                Warning Risk
              </div>
              <div className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: "#3B82F6" }}
                ></span>
                Managed Risk
              </div>
            </div>
          </div>

          {/* Key Insight */}
          <div className={styles.keyInsightBox}>
            <div className={styles.keyInsightContent}>
              <i className={`fas fa-triangle-exclamation ${styles.keyInsightIcon}`}></i>
              <div>
                <p className={styles.keyInsightTitle}>
                  핵심 경고: 현금흐름 관리 필요
                </p>
                <p className={styles.keyInsightText}>
                  현재 월 {monthlyBalance.toFixed(1)}만원의 흑자 구조로, 저축률{" "}
                  <strong>{savingsRate.toFixed(1)}%</strong>입니다. 은퇴 준비를 위해 저축률 개선이 권장됩니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Risk Cards */}
        <div className={styles.rightColumn}>
          {/* Card 1: 대규모 유동성 리스크 */}
          <div
            className={`${styles.riskCard} ${styles.riskCardAccent}`}
            style={{ borderTopColor: "#F59E0B" }}
          >
            <div className={`${styles.riskBadge} ${styles.badgeMedium}`}>
              주의 (Warning)
            </div>
            <div className={styles.riskCardHeader}>
              <div className={styles.riskIconBox}>
                <i
                  className="fas fa-money-bill-wave"
                  style={{ color: "#FBBF24" }}
                ></i>
              </div>
              <h3 className={styles.riskCardTitle}>대규모 유동성 리스크</h3>
            </div>
            <p className={styles.riskCardDescription}>
              향후 대규모 현금 유출 이벤트 모니터링 필요
            </p>
            <div className={styles.riskSolutionBox}>
              <p
                className={styles.riskSolutionTitle}
                style={{ color: "#FCD34D" }}
              >
                <i className="fas fa-shield-halved"></i>대응 솔루션
              </p>
              <p className={styles.riskSolutionText}>
                • 정기적인 자산 포트폴리오 리밸런싱
                <br />• 유동성 비율 20% 이상 유지
              </p>
            </div>
          </div>

          {/* Card 2: 현금흐름 적자 구조 */}
          <div
            className={`${styles.riskCard} ${styles.riskCardAccent}`}
            style={{ borderTopColor: "#3B82F6" }}
          >
            <div className={`${styles.riskBadge} ${styles.badgeLow}`}>
              관리 (Managed)
            </div>
            <div className={styles.riskCardHeader}>
              <div className={styles.riskIconBox}>
                <i
                  className="fas fa-arrow-trend-down"
                  style={{ color: "#60A5FA" }}
                ></i>
              </div>
              <h3 className={styles.riskCardTitle}>현금흐름 구조</h3>
            </div>
            <p className={styles.riskCardDescription}>
              연간 {annualBalance.toFixed(1)}만원 (월 약 {monthlyBalance.toFixed(1)}만원) 구조적 흑자(저축률 {savingsRate.toFixed(1)}%) 지속 중
            </p>
            <div className={styles.riskSolutionBox}>
              <p
                className={styles.riskSolutionTitle}
                style={{ color: "#93C5FD" }}
              >
                <i className="fas fa-shield-halved"></i>대응 솔루션
              </p>
              <p className={styles.riskSolutionText}>
                • 생활비(월 {(totalExpense / 12).toFixed(1)}만원) 10% 절감 목표 실행
                <br />• 고정비 재설계로 월 50만원 이상 잉여 현금 확보
              </p>
            </div>
          </div>

          {/* Card 3: 소득 구조 취약성 */}
          <div
            className={`${styles.riskCard} ${styles.riskCardAccent}`}
            style={{ borderTopColor: "#3B82F6" }}
          >
            <div className={`${styles.riskBadge} ${styles.badgeLow}`}>
              관리 (Managed)
            </div>
            <div className={styles.riskCardHeader}>
              <div className={styles.riskIconBox}>
                <i
                  className="fas fa-hand-holding-dollar"
                  style={{ color: "#60A5FA" }}
                ></i>
              </div>
              <h3 className={styles.riskCardTitle}>기타소득 의존도</h3>
            </div>
            <p className={styles.riskCardDescription}>
              총 소득의 {otherIncomeDependency.toFixed(1)}%({(otherIncome / 10000).toFixed(2)}억원)가 근로소득 외 수입에 의존적인 구조
            </p>
            <div className={styles.riskSolutionBox}>
              <p
                className={styles.riskSolutionTitle}
                style={{ color: "#93C5FD" }}
              >
                <i className="fas fa-shield-halved"></i>대응 솔루션
              </p>
              <p className={styles.riskSolutionText}>
                • 기타 소득 의존도를 40% 미만으로 축소 계획 수립
                <br />• 개인연금 조기 인출 등으로 자체 소득 비중 확대
              </p>
            </div>
          </div>

          {/* Card 4: 임대소득 중단 리스크 */}
          <div
            className={`${styles.riskCard} ${styles.riskCardAccent}`}
            style={{ borderTopColor: "#3B82F6" }}
          >
            <div className={`${styles.riskBadge} ${styles.badgeLow}`}>
              관리 (Managed)
            </div>
            <div className={styles.riskCardHeader}>
              <div className={styles.riskIconBox}>
                <i
                  className="fas fa-store-slash"
                  style={{ color: "#60A5FA" }}
                ></i>
              </div>
              <h3 className={styles.riskCardTitle}>임대소득 관리</h3>
            </div>
            <p className={styles.riskCardDescription}>
              현재 월 {monthlyRental.toFixed(1)}만원 임대소득 안정적 유지 중
            </p>
            <div className={styles.riskSolutionBox}>
              <p
                className={styles.riskSolutionTitle}
                style={{ color: "#93C5FD" }}
              >
                <i className="fas fa-shield-halved"></i>대응 솔루션
              </p>
              <p className={styles.riskSolutionText}>
                • 임대 계약 갱신 시 장기 계약 우선 고려
                <br />• 배당주 등 대체 소득원 점진적 확대
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RetirementRiskPage;
