import React from "react";
import ReactECharts from "echarts-for-react";
import styles from "./CashflowAnalysisPage.module.css";

/**
 * 연도별 현금흐름 현황 (Page 9)
 */
function CashflowAnalysisPage() {
  // 하드코딩 값
  const currentAge = 55;
  const retirementAge = 65;
  const currentYear = 2025;
  const displayCount = 11; // 2025~2035년 (은퇴까지)

  // 첫 해 데이터
  const firstYearIncome = 6720; // 연 6,720만원
  const firstYearExpense = 6120; // 연 6,120만원
  const firstYearNet = 600; // 연 600만원 흑자
  const expenseRatio = 91.1; // 수입 대비 91.1%
  const cumulativeNet = 7200; // 10년 누적 7,200만원 흑자

  // 연도별 데이터 (하드코딩)
  const chartData = [
    { year: 2025, yearLabel: "2025", age: 55, income: 6720, expense: 6120, net: 600 },
    { year: 2026, yearLabel: "2026", age: 56, income: 6850, expense: 6200, net: 650 },
    { year: 2027, yearLabel: "2027", age: 57, income: 6900, expense: 6300, net: 600 },
    { year: 2028, yearLabel: "2028", age: 58, income: 7100, expense: 6400, net: 700 },
    { year: 2029, yearLabel: "2029", age: 59, income: 7200, expense: 6500, net: 700 },
    { year: 2030, yearLabel: "2030", age: 60, income: 7300, expense: 6600, net: 700 },
    { year: 2031, yearLabel: "2031", age: 61, income: 7400, expense: 6700, net: 700 },
    { year: 2032, yearLabel: "2032", age: 62, income: 7500, expense: 6800, net: 700 },
    { year: 2033, yearLabel: "2033", age: 63, income: 7600, expense: 6900, net: 700 },
    { year: 2034, yearLabel: "2034", age: 64, income: 7700, expense: 7000, net: 700 },
    { year: 2035, yearLabel: "2035(은퇴)", age: 65, income: 5500, expense: 4200, net: 1300 },
  ];

  // 차트 옵션
  const getChartOption = () => ({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      backgroundColor: "rgba(11, 24, 40, 0.9)",
      borderColor: "#374151",
      textStyle: {
        color: "#fff",
      },
      formatter: function (params) {
        let result = params[0].axisValue + "<br/>";
        params.forEach((item) => {
          let valueStr = (item.value / 10000).toFixed(2);
          if (item.seriesName === "순현금흐름" && item.value > 0) {
            valueStr = "+" + valueStr;
          }
          result +=
            item.marker + " " + item.seriesName + ": " + valueStr + "억원<br/>";
        });
        return result;
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "3%",
      containLabel: true,
    },
    legend: {
      show: false,
    },
    xAxis: {
      type: "category",
      data: chartData.map((d) => d.yearLabel),
      axisLine: {
        lineStyle: {
          color: "#4B5563",
        },
      },
      axisLabel: {
        color: "#9CA3AF",
        fontFamily: "Inter",
      },
    },
    yAxis: {
      type: "value",
      name: "",
      axisLabel: {
        formatter: (value) => {
          return (value / 10000).toFixed(1) + "억";
        },
        color: "#9CA3AF",
      },
      splitLine: {
        lineStyle: {
          color: "#1F2937",
          type: "dashed",
        },
      },
    },
    series: [
      {
        name: "연 수입",
        type: "bar",
        barWidth: "20%",
        itemStyle: {
          color: "#3B82F6",
          borderRadius: [4, 4, 0, 0],
        },
        data: chartData.map((d) => d.income),
      },
      {
        name: "연 지출",
        type: "bar",
        barWidth: "20%",
        barGap: "5%",
        itemStyle: {
          color: "#9CA3AF",
          borderRadius: [4, 4, 0, 0],
        },
        data: chartData.map((d) => d.expense),
      },
      {
        name: "순현금흐름",
        type: "line",
        symbol: "circle",
        symbolSize: 8,
        lineStyle: {
          width: 2,
          color: "#9CA3AF",
        },
        itemStyle: {
          color: function (params) {
            return params.data >= 0 ? "#10B981" : "#EF4444";
          },
        },
        data: chartData.map((d) => d.net),
      },
    ],
  });

  return (
    <div className={styles.slideContainer}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.headerBadges}>
            <span className={styles.stepBadge}>STEP 2-2</span>
            <span className={styles.sectionBadge}>
              ANNUAL CASHFLOW ANALYSIS
            </span>
          </div>
          <h1 className={styles.headerTitle}>
            연도별 현금흐름 현황 ({currentYear}-{currentYear + displayCount - 1}년, 은퇴 {retirementAge}세)
          </h1>
        </div>
        <div className={styles.headerDescription}>
          <p>은퇴 시점까지의 연간 소득 및 지출 추이를 시뮬레이션하여</p>
          <p>구조적인 적자 현금흐름을 진단합니다.</p>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* KPI Cards */}
        <div className={styles.kpiGrid}>
          {/* 첫 해 연 수입 */}
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <p className={styles.kpiLabel}>{currentYear}년 연 수입</p>
              <div className={styles.kpiIcon} style={{ color: "#3B82F6" }}>
                <i className="fas fa-won-sign"></i>
              </div>
            </div>
            <p className={styles.kpiValue}>
              {firstYearIncome.toFixed(1)}{" "}
              <span className={styles.kpiUnit}>만원</span>
            </p>
            <p className={styles.kpiNote}>근로+연금+임대+매각+만기 등</p>
          </div>

          {/* 첫 해 연 지출 */}
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <p className={styles.kpiLabel}>{currentYear}년 연 지출</p>
              <div className={styles.kpiIcon} style={{ color: "#9CA3AF" }}>
                <i className="fas fa-shopping-cart"></i>
              </div>
            </div>
            <p className={styles.kpiValue}>
              {firstYearExpense.toFixed(1)}{" "}
              <span className={styles.kpiUnit}>만원</span>
            </p>
            <p className={styles.kpiNote}>
              수입 대비 {expenseRatio.toFixed(1)}% 지출
            </p>
          </div>

          {/* 연간 순현금흐름 */}
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <p className={styles.kpiLabel}>
                연간 순현금흐름 (흑자)
              </p>
              <div
                className={styles.kpiIcon}
                style={{ color: "#10B981" }}
              >
                <i className="fas fa-arrow-trend-up"></i>
              </div>
            </div>
            <p
              className={styles.kpiValue}
              style={{ color: "#10B981" }}
            >
              +{firstYearNet.toFixed(1)}{" "}
              <span className={styles.kpiUnit}>만원</span>
            </p>
            <p
              className={styles.kpiNote}
              style={{ color: "#10B981" }}
            >
              건전한 현금흐름
            </p>
          </div>

          {/* 누적 예상 */}
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <p className={styles.kpiLabel}>
                {displayCount}년 누적 예상 흑자
              </p>
              <div
                className={styles.kpiIcon}
                style={{ color: "#10B981" }}
              >
                <i className="fas fa-chart-line"></i>
              </div>
            </div>
            <p
              className={styles.kpiValue}
              style={{ color: "#10B981" }}
            >
              +{cumulativeNet.toFixed(1)}{" "}
              <span className={styles.kpiUnit}>만원</span>
            </p>
            <p className={styles.kpiNote}>
              {currentYear + displayCount - 1}년 은퇴 시점까지 누적
            </p>
          </div>
        </div>

        {/* Chart and Table */}
        <div className={styles.contentRow}>
          {/* Left: Chart */}
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <p className={styles.chartTitle}>
                연도별 현금흐름 시뮬레이션 ({currentYear}-{currentYear + displayCount - 1})
              </p>
              <div className={styles.legendContainer}>
                <div className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ backgroundColor: "#3B82F6" }}
                  ></span>
                  <span className={styles.legendLabel}>연 수입</span>
                </div>
                <div className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ backgroundColor: "#9CA3AF" }}
                  ></span>
                  <span className={styles.legendLabel}>연 지출</span>
                </div>
                <div className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ backgroundColor: "#10B981" }}
                  ></span>
                  <span className={styles.legendLabel}>순현금흐름</span>
                </div>
              </div>
            </div>
            <div className={styles.chartArea}>
              <ReactECharts
                option={getChartOption()}
                style={{ height: "100%", width: "100%" }}
              />
            </div>
          </div>

          {/* Right: Table */}
          <div className={styles.tableCard}>
            <p className={styles.tableTitle}>
              연도별 상세 데이터{" "}
              <span className={styles.tableUnit}>(단위: 만원)</span>
            </p>
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>연도</th>
                    <th className={styles.textRight}>수입</th>
                    <th className={styles.textRight}>지출</th>
                    <th className={styles.textRight}>수지</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((data, index) => (
                    <tr key={index}>
                      <td>{data.yearLabel}</td>
                      <td className={styles.textRight}>
                        {data.income.toFixed(1)}
                      </td>
                      <td className={styles.textRight}>
                        {data.expense.toFixed(1)}
                      </td>
                      <td
                        className={styles.textRight}
                        style={{ color: data.net >= 0 ? "#10B981" : "#EF4444" }}
                      >
                        {data.net >= 0 ? "+" : ""}
                        {data.net.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.tableNote}>
              <i className="fas fa-circle-info"></i>
              <p>
                중기계획을 통해 은퇴 자산 확보 가능
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CashflowAnalysisPage;
