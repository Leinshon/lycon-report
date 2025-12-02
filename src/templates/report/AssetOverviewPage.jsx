import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "./AssetOverviewPage.module.css";

/**
 * 자산 현황 브리핑 (Page 8)
 */
function AssetOverviewPage() {
  // 하드코딩 값
  const totalAssets = 852000; // 85.2억원 (만원 단위)
  const totalDebt = 21210; // 2.12억원
  const netAssets = 830790; // 83.08억원

  // 자산 구성 (억원 단위)
  const chartData = [
    { name: "부동산", value: 74.3, ratio: 87.2 },
    { name: "저축투자", value: 6.8, ratio: 8.0 },
    { name: "연금", value: 2.9, ratio: 3.4 },
    { name: "현금", value: 1.2, ratio: 1.4 },
  ];

  // 부채 정보
  const debtRatio = 2.5; // 부채비율 2.5%
  const dsr = 14.2; // DSR 14.2%
  const annualIncome = 6720; // 연소득 6,720만원
  const annualInterestManwon = 954.5; // 연 이자비용
  const monthlyInterestManwon = 79.5; // 월 이자

  // 유동성 정보
  const emergencyFundMonths = 19.5; // 비상자금 19.5개월분
  const liquidAssets = 10366; // 유동자산 10,366만원

  // 부채 목록
  const debtList = [{ name: "상가담보대출", amount: 2.12 }];

  // 차트 옵션
  const getChartOption = () => ({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(11, 24, 40, 0.95)",
      borderColor: "#4B5563",
      textStyle: { color: "#fff", fontSize: 12 },
      formatter: function (params) {
        return `<div class="font-bold mb-1">${params.name}</div>
                <div class="text-xs">금액: ${params.value.toFixed(1)}억원</div>
                <div class="text-xs">비중: ${params.percent}%</div>`;
      },
    },
    legend: {
      show: false,
    },
    series: [
      {
        name: "자산 구성",
        type: "pie",
        radius: ["45%", "70%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 4,
          borderColor: "#0B1828",
          borderWidth: 2,
        },
        label: {
          show: true,
          position: "outside",
          color: "#9CA3AF",
          fontSize: 11,
          formatter: "{b}\n{d}%",
          edgeDistance: "10%",
        },
        labelLine: {
          show: true,
          length: 15,
          length2: 0,
          lineStyle: {
            color: "#4B5563",
          },
        },
        data: chartData.map((item) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color:
              item.name === "부동산"
                ? "#D4AF37"
                : item.name === "저축투자"
                  ? "#3B82F6"
                  : item.name === "연금"
                    ? "#10B981"
                    : item.name === "현금"
                      ? "#F59E0B"
                      : "#6B7280",
          },
        })),
      },
    ],
  });

  // DSR 상태
  const dsrStatus = { text: "매우 양호", color: "#10B981" };

  return (
    <div className={styles.slideContainer}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerBadges}>
            <span className={styles.stepBadge}>STEP 2-1</span>
            <span className={styles.sectionBadge}>Financial Overview</span>
          </div>
          <h1 className={styles.headerTitle}>자산 현황 브리핑</h1>
        </div>
        <div className={styles.headerDescription}>
          <p>가계의 총자산 구성과 부채 건전성을 진단하여</p>
          <p>재무적 안정성과 리스크 요인을 파악합니다.</p>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Column: Asset Composition */}
        <div className={styles.leftColumn}>
          <div className={styles.assetCard}>
            <h3 className={styles.cardTitle}>
              <i className="fas fa-chart-pie"></i> 자산 포트폴리오
            </h3>

            {/* Chart */}
            <div className={styles.chartArea}>
              <ReactECharts
                option={getChartOption()}
                style={{ height: "100%", width: "100%" }}
              />
            </div>

            {/* Summary Table */}
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>자산 항목</th>
                    <th>금액 (억원)</th>
                    <th>비중</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <span
                          className={styles.colorDot}
                          style={{
                            backgroundColor:
                              item.name === "부동산"
                                ? "#D4AF37"
                                : item.name === "저축투자"
                                  ? "#3B82F6"
                                  : item.name === "연금"
                                    ? "#10B981"
                                    : item.name === "현금"
                                      ? "#F59E0B"
                                      : "#6B7280",
                          }}
                        ></span>
                        <span>{item.name}</span>
                      </td>
                      <td className={styles.monospace}>{item.value.toFixed(1)}</td>
                      <td
                        className={styles.monospace}
                        style={{
                          color: index === 0 ? "#F59E0B" : "inherit",
                          fontWeight: index === 0 ? "700" : "normal",
                        }}
                      >
                        {item.ratio.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td>총 자산 (Total)</td>
                    <td className={styles.monospace}>85.2</td>
                    <td className={styles.monospace}>100%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          {/* 1. AI Insight Box */}
          <div className={styles.insightBox}>
            <div className={styles.insightHeader}>
              <div className={styles.insightIcon}>
                <i className="fas fa-lightbulb"></i>
              </div>
              <h4 className={styles.insightTitle}>핵심 인사이트</h4>
            </div>
            <p className={styles.insightText}>
              부동산 비중이 87.2%로 여전히 높으나, 여행자금 등 현금성 자산 확보로 유동성이 크게 개선(비상자금 19.5개월분)되었습니다.
            </p>
          </div>

          {/* 2. Liquidity Check */}
          <div className={styles.liquidityCard}>
            <div className={styles.accentBar}></div>
            <div className={styles.liquidityLeft}>
              <h3 className={styles.liquidityTitle}>유동성 진단 (비상자금)</h3>
              <div className={styles.liquidityValue}>
                <p className={styles.valueNumber}>{emergencyFundMonths}</p>
                <p className={styles.valueUnit}>개월분 보유</p>
              </div>
              <p className={styles.liquidityNote}>
                보유 현금성 자산: {(liquidAssets / 10000 * 10000).toLocaleString()}만원(여행자금)
              </p>
            </div>
            <div className={styles.liquidityRight}>
              <div className={styles.progressHeader}>
                <span>현재 수준</span>
                <span>권장 수준 (6개월 이상)</span>
              </div>
              <div className={styles.progressBarBg}>
                <div
                  className={styles.progressBar}
                  style={{
                    width: "100%",
                    backgroundColor: "#3B82F6",
                  }}
                ></div>
              </div>
              <div className={styles.liquidityWarning}>
                <i
                  className="fas fa-check-circle"
                  style={{ color: "#3B82F6" }}
                ></i>
                <p>
                  비상자금이 권장 수준을 크게 상회하여 매우 안정적입니다. 향후 의료비 재원 등으로 활용 가능합니다.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Debt Analysis */}
          <div className={styles.debtCard}>
            <div className={styles.debtHeader}>
              <h3 className={styles.cardTitle}>
                <i className="fas fa-file-invoice-dollar"></i> 부채 건전성 진단
              </h3>
              <span className={styles.unit}>단위: 만원</span>
            </div>

            <div className={styles.debtContent}>
              {/* Left: DSR Circle */}
              <div className={styles.dsrSection}>
                <div className={styles.circleContainer}>
                  <svg className={styles.circularChart} viewBox="0 0 36 36">
                    <path
                      className={styles.circleBg}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    ></path>
                    <path
                      className={styles.circle}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      style={{
                        stroke: dsrStatus.color,
                        strokeDasharray: `${dsr}, 100`,
                      }}
                    ></path>
                  </svg>
                  <div className={styles.circleCenter}>
                    <span className={styles.circleLabel}>DSR</span>
                    <span className={styles.circleValue}>{dsr}%</span>
                  </div>
                </div>
                <div className={styles.dsrStatus}>
                  <p className={styles.statusText}>상태: {dsrStatus.text}</p>
                  <p className={styles.statusNote}>
                    DSR은 총소득 대비 원리금 상환액 비율로, 30% 이하가 안정적입니다.
                  </p>
                </div>
              </div>

              {/* Right: 2x2 Grid */}
              <div className={styles.debtGrid}>
                {/* Annual Income */}
                <div className={styles.debtGridItem}>
                  <div className={styles.itemHeader}>
                    <div className={styles.itemIcon} style={{ backgroundColor: "rgba(59, 130, 246, 0.2)" }}>
                      <i className="fas fa-wallet" style={{ color: "#3B82F6" }}></i>
                    </div>
                    <span>연 소득</span>
                  </div>
                  <p className={styles.itemValue}>{annualIncome.toFixed(1)}</p>
                  <p className={styles.itemNote}>근로+임대+기타 (만원)</p>
                </div>

                {/* Total Debt */}
                <div className={styles.debtGridItem}>
                  <div className={styles.itemHeader}>
                    <div className={styles.itemIcon} style={{ backgroundColor: "rgba(251, 191, 36, 0.2)" }}>
                      <i className="fas fa-coins" style={{ color: "#FBBF24" }}></i>
                    </div>
                    <span>총 부채 규모</span>
                  </div>
                  <p className={styles.itemValue}>{totalDebt.toFixed(1)}</p>
                  <p className={styles.itemNote}>
                    {debtList[0].name} (만원)
                  </p>
                </div>

                {/* Annual Interest */}
                <div className={styles.debtGridItem}>
                  <div className={styles.itemHeader}>
                    <div className={styles.itemIcon} style={{ backgroundColor: "rgba(239, 68, 68, 0.2)" }}>
                      <i className="fas fa-receipt" style={{ color: "#EF4444" }}></i>
                    </div>
                    <span>연 이자비용</span>
                  </div>
                  <p className={styles.itemValue}>{annualInterestManwon.toFixed(1)}</p>
                  <p className={styles.itemNote}>
                    월 약 {monthlyInterestManwon.toFixed(1)} (만원)
                  </p>
                </div>

                {/* Debt Ratio */}
                <div className={styles.debtGridItem}>
                  <div className={styles.itemHeader}>
                    <div className={styles.itemIcon} style={{ backgroundColor: "rgba(16, 185, 129, 0.2)" }}>
                      <i className="fas fa-balance-scale" style={{ color: "#10B981" }}></i>
                    </div>
                    <span>부채 비율</span>
                  </div>
                  <p className={styles.itemValue}>{debtRatio.toFixed(1)}%</p>
                  <p
                    className={styles.itemNote}
                    style={{ color: "#10B981" }}
                  >
                    재무 건전성 우수
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetOverviewPage;
