import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";

export const useHanhChinhCong = () => {
  const [hanhChinhCongData, setHanhChinhCongData] = useState<any>(null);
  const [thuTucHanhChinhData, setThuTucHanhChinhData] = useState<any>(null);
  const [chartData, setChartData] = useState<any>(null);
  useEffect(() => {
    setHanhChinhCongData(hanhChinhCongMock);
    const tt = baoCaoHanhChinhCongMock;
    setThuTucHanhChinhData({
      ...tt,
      soHoaOption: createBarOption(tt.soLuongHoSo, tt.tyLeHoSo, "#1FAF86", "#C6E5DC"),
      thanhToanOption: createBarOption(tt.tyLeThanhToan, tt.soLuongThanhToan, "#205AB7", "#D6E1F3"),
    });
    const danhGiaOption = createLineOption(dates, danhGiaSeries);
    const xepHangOption = createLineOption(dates, xepHangSeries);
    setChartData({
      danhGiaOption,
      xepHangOption,
    });
  }, []);

  return { hanhChinhCongData, thuTucHanhChinhData, chartData };
};

const createBarOption = (hienTai: number, tong: number, color: string, bgColor: string) => {
  const rem = getRootFontSizePx();
  const percent = Math.min((hienTai / tong) * 100, 100);
  const radius = 0.5 * rem;
  return {
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: { type: "value", show: false, max: 100 },
    yAxis: { type: "category", show: false },
    series: [
      {
        type: "bar",
        data: [100],
        barWidth: "100%",
        itemStyle: { color: bgColor, borderRadius: [0, radius, radius, 0] },
        silent: true,
        z: 1,
      },
      {
        type: "bar",
        data: [percent],
        barWidth: "100%",
        barGap: "-100%",
        itemStyle: {
          color: color,
          borderRadius: [0, radius, radius, 0],
        },
        z: 2,
      },
    ],
  };
};

const hanhChinhCongMock = {
  tiepNhan: 3052,
  daXuLy: 2890,
  treHan: 0,
  ton: 161,
};
const baoCaoHanhChinhCongMock = {
  soLuongHoSo: 28,
  tyLeHoSo: 28,
  soLuongThanhToan: 36,
  tyLeThanhToan: 30,
};
const createLineOption = (dates: any, seriesData: any) => {
  const rem = getRootFontSizePx();
  const isMobile = window.innerWidth < 768;

  return {
    tooltip: {
      trigger: "axis",
      backgroundColor: "#1F2937",
      textStyle: { color: "#fff", fontSize: 0.8 * rem },
    },

    legend: {
      type: "scroll",
      top: isMobile ? "bottom" : 0,
      itemWidth: isMobile ? 10 : 14,
      itemHeight: isMobile ? 6 : 10,
      textStyle: {
        fontSize: isMobile ? 0.65 * rem : 0.9 * rem,
      },
    },

    grid: {
      left: "3%",
      right: "3%",
      bottom: isMobile ? "15%" : "3%",
      top: isMobile ? "20%" : "18%",
      containLabel: true,
    },

    xAxis: {
      type: "category",
      data: dates,
      axisLabel: {
        interval: isMobile ? 2 : 0,
        rotate: isMobile ? 30 : 0,
        fontSize: 0.8 * rem,
      },
    },

    yAxis: {
      type: "value",
      axisLabel: {
        fontSize: 0.8 * rem,
      },
      splitLine: {
        lineStyle: { type: "dashed", color: "#e5e7eb" },
      },
    },

    series: seriesData.map((s: any) => {
      const isTongHop = s.name === "Điểm tổng hợp";

      return {
        name: s.name,
        type: "line",
        data: s.data,
        smooth: false,

        symbol: isMobile ? "none" : "circle",
        symbolSize: isMobile ? 0 : isTongHop ? 0.8 * rem : 0.6 * rem,

        lineStyle: {
          width: isTongHop ? 0.18 * rem : 0.18 * rem,
          color: s.color,
        },
        itemStyle: isTongHop
          ? {
              color: "#fff",
              borderColor: s.color,
              borderWidth: 0.3 * rem,
            }
          : {
              color: s.color,
            },
        opacity: isTongHop ? 1 : 0.7,

        z: isTongHop ? 10 : 1,
      };
    }),
  };
};

const dates = [
  "5/1",
  "6/1",
  "7/1",
  "8/1",
  "9/1",
  "10/1",
  "12/1",
  "13/1",
  "14/1",
  "15/1",
  "16/1",
  "19/1",
  "20/1",
  "21/1",
  "22/1",
  "23/1",
  "26/1",
  "27/1",
  "28/1",
  "29/1",
  "30/1",
  "2/2",
  "3/2",
  "4/2",
  "5/2",
  "6/2",
  "9/2",
  "10/2",
  "11/2",
  "12/2",
  "13/2",
  "23/2",
  "24/2",
  "25/2",
  "26/2",
  "27/2",
  "2/3",
  "3/3",
  "4/3",
  "5/3",
  "6/3",
  "9/3",
  "10/3",
  "11/3",
  "12/3",
  "13/3",
  "16/6",
  "17/3",
  "18/3",
  "19/3",
  "20/3",
  "23/3",
  "24/3",
  "25/3",
  "26/3",
  "27/3",
  "30/3",
  "31/3",
  "1/4",
  "2/4",
  "3/4",
  "6/4",
  "7/4",
];

const danhGiaSeries = [
  { name: "Công khai minh bạch", data: [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18], color: "#3B82F6" },
  { name: "Tiến độ giải quyết", data: [19.55, 19.55, 19.55, 19.55, 19.56, 16.7, 16.79, 17.19, 17.61, 17.78, 17.7, 17.9, 18.15, 18.47, 18.56, 18.95, 19.04, 19.16, 19.21, 19.3, 19.34, 19.37, 19.39, 19.42, 19.45, 19.47, 19.48, 19.5, 19.52, 19.54, 19.55, 19.55, 19.55, 19.55, 19.58, 19.58, 19.6, 19.59, 19.6, 19.6, 19.61, 19.61, 19.62, 19.62, 19.63, 19.65, 19.62, 19.62, 19.63, 19.63, 19.64, 19.64, 19.65, 19.66, 19.65, 19.67, 19.68, 19.67, 19.69, 19.69, 19.69, 19.68, 19.68], color: "#22C55E" },
  { name: "DVC trực tuyến", data: [8.64, 8.64, 8.64, 8.64, 8.64, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10], color: "#F59E0B" },
  { name: "Thanh toán trực tuyến", data: [9.16, 9.16, 9.16, 9.16, 9.16, 7.99, 8.03, 8.1, 8.11, 8.21, 8.21, 8.45, 8.59, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10], color: "#EF4444" },
  { name: "Mức độ hài lòng", data: [18, 18, 18, 18, 18, 17.57, 17.6, 17.73, 17.87, 17.93, 17.9, 17.97, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18], color: "#8B5CF6" },
  { name: "Số hóa hồ sơ", data: [19.82, 19.85, 19.86, 19.87, 19.88, 17.02, 18.78, 18.26, 19.04, 19.06, 19.06, 20.29, 20.18, 20.47, 20.56, 20.6, 20.69, 20.81, 21.07, 21.1, 21.2, 21.21, 21.21, 21.24, 21.26, 21.27, 21.32, 21.31, 21.41, 21.41, 21.45, 21.45, 21.45, 21.45, 21.44, 21.42, 21.41, 21.33, 21.4, 21.44, 21.42, 21.47, 21.45, 21.42, 21.41, 21.43, 21.45, 21.42, 21.42, 21.44, 21.37, 21.43, 21.38, 21.4, 21.43, 21.42, 21.43, 21.39, 21.41, 21.4, 21.43, 21.43, 21.43], color: "#06B6D4" },
  { name: "Điểm tổng hợp", data: [93.17, 93.2, 93.21, 93.22, 93.24, 87.28, 89.2, 89.28, 90.63, 90.98, 90.87, 92.61, 92.92, 94.78, 95.12, 95.55, 95.73, 95.97, 96.28, 96.4, 96.54, 96.58, 96.6, 96.66, 96.71, 96.74, 96.8, 96.81, 96.93, 96.95, 97, 97, 97, 97, 97.02, 97, 97.01, 96.92, 97, 97.4, 97.03, 97.08, 97.07, 97.04, 97.04, 97.06, 97.07, 97.04, 97.05, 97.07, 97.01, 97.07, 97.03, 97.06, 97.08, 97.09, 97.11, 97.06, 97.1, 97.09, 97.12, 97.11, 97.11], color: "#F43F5E" },
];

const xepHangSeries = [
  { name: "Công khai minh bạch", data: [117, 117, 117, 118, 117, 146, 134, 144, 131, 139, 141, 127, 123, 86, 84, 76, 74, 62, 51, 46, 44, 45, 48, 51, 51, 49, 53, 56, 52, 55, 52, 52, 52, 52, 48, 51, 51, 55, 49, 46, 53, 51, 51, 59, 64, 65, 64, 66, 67, 60, 71, 71, 72, 72, 73, 71, 68, 72, 69, 72, 72, 76, 73], color: "#3B82F6" },
  { name: "Tiến độ giải quyết", data: [129, 129, 129, 129, 127, 159, 160, 159, 154, 154, 155, 156, 155, 153, 151, 139, 137, 132, 130, 123, 120, 122, 121, 119, 118, 117, 118, 116, 118, 116, 114, 114, 114, 114, 107, 110, 107, 109, 108, 109, 110, 110, 108, 109, 106, 107, 107, 108, 106, 108, 105, 106, 105, 102, 106, 98, 91, 98, 87, 88, 91, 92, 89], color: "#22C55E" },
  { name: "DVC trực tuyến", data: [147, 146, 146, 146, 146, 146, 134, 144, 131, 139, 141, 127, 123, 86, 84, 76, 74, 62, 51, 46, 44, 45, 48, 51, 51, 49, 53, 56, 52, 55, 52, 52, 52, 52, 48, 51, 51, 55, 49, 46, 53, 51, 52, 59, 64, 65, 64, 66, 67, 66, 71, 71, 72, 72, 73, 71, 68, 72, 69, 72, 72, 76, 73], color: "#F59E0B" },
  { name: "Thanh toán trực tuyến", data: [123, 123, 123, 123, 123, 86, 96, 96, 109, 103, 103, 107, 107, 81, 79, 73, 72, 60, 50, 45, 44, 44, 46, 49, 49, 47, 49, 53, 49, 51, 49, 49, 49, 49, 45, 48, 48, 51, 46, 43, 50, 47, 48, 55, 60, 61, 60, 62, 63, 62, 67, 67, 68, 68, 69, 67, 62, 65, 63, 66, 66, 68, 67], color: "#EF4444" },
  { name: "Mức độ hài lòng", data: [117, 117, 117, 118, 116, 159, 160, 159, 154, 154, 155, 156, 123, 86, 84, 76, 74, 62, 51, 46, 44, 45, 48, 51, 51, 49, 53, 56, 52, 55, 52, 52, 52, 52, 48, 51, 51, 55, 49, 46, 53, 51, 52, 59, 64, 65, 64, 66, 67, 66, 71, 71, 72, 72, 73, 71, 68, 72, 69, 72, 72, 76, 73], color: "#8B5CF6" },
  { name: "Số hóa hồ sơ", data: [95, 95, 95, 95, 95, 119, 85, 115, 98, 107, 107, 51, 66, 51, 53, 54, 56, 48, 30, 31, 29, 31, 32, 34, 38, 40, 41, 43, 35, 40, 37, 37, 37, 37, 39, 44, 48, 55, 41, 42, 44, 42, 45, 52, 55, 55, 57, 59, 59, 57, 71, 62, 76, 70, 68, 74, 75, 78, 78, 79, 75, 77, 77], color: "#06B6D4" },
  { name: "Điểm tổng hợp", data: [118, 118, 118, 119, 117, 146, 134, 144, 131, 139, 141, 127, 123, 86, 84, 76, 74, 62, 51, 46, 44, 45, 48, 51, 51, 49, 53, 56, 52, 55, 52, 52, 52, 52, 48, 51, 51, 55, 49, 46, 53, 51, 52, 59, 64, 65, 64, 66, 67, 66, 71, 71, 72, 72, 73, 71, 68, 72, 69, 72, 72, 76, 73], color: "#F43F5E" },
];
