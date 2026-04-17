import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";

export const useHanhChinhCong = () => {
  const [hanhChinhCongData, setHanhChinhCongData] = useState<any>(null);
  const [thuTucHanhChinhData, setThuTucHanhChinhData] = useState<any>(null);
  const [chartData, setChartData] = useState<any>(null);
  useEffect(() => {
    const rem = getRootFontSizePx();
    setHanhChinhCongData(hanhChinhCongMock);
    const tt = baoCaoHanhChinhCongMock;
    setThuTucHanhChinhData({
      ...tt,
      soHoaOption: createBarOption(tt.soLuongHoSo, tt.tyLeHoSo, "#1FAF86", "#C6E5DC", rem),
      thanhToanOption: createBarOption(tt.tyLeThanhToan, tt.soLuongThanhToan, "#205AB7", "#D6E1F3", rem),
    });
    const danhGiaOption = createLineOption(dates, danhGiaSeries, rem);
    const xepHangOption = createLineOption(dates, xepHangSeries, rem);
    setChartData({
      danhGiaOption,
      xepHangOption,
    });
  }, []);

  return { hanhChinhCongData, thuTucHanhChinhData, chartData };
};

const createBarOption = (hienTai: number, tong: number, color: string, bgColor: string, rem: number) => {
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
  tiepNhan: 3304,
  daXuLy: 1222,
  treHan: 235,
  ton: 42,
};
const baoCaoHanhChinhCongMock = {
  soLuongHoSo: 28,
  tyLeHoSo: 28,
  soLuongThanhToan: 36,
  tyLeThanhToan: 30,
};
const createLineOption = (dates: any, seriesData: any, rem: any) => {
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
  "11/1",
  "12/1",
  "13/1",
  "14/1",
  "15/1",
  "16/1",
  "17/1",
  "18/1",
  "19/1",
  "20/1",
  "21/1",
  "22/1",
  "23/1",
  "24/1",
  "25/1",
  "26/1",
  "27/1",
  "28/1",
  "29/1",
  "30/1",
];
const danhGiaSeries = [
  { name: "Công khai minh bạch", data: [18, 18, 18, 18, 18, 14, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16], color: "#3B82F6" },
  { name: "Tiến độ giải quyết", data: [19, 19, 19, 19, 19, 15, 14, 14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17], color: "#22C55E" },
  { name: "DVC trực tuyến", data: [8, 8, 8, 8, 8, 5, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8], color: "#F59E0B" },
  { name: "Thanh toán trực tuyến", data: [9, 9, 9, 9, 9, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8], color: "#EF4444" },
  { name: "Mức độ hài lòng", data: [18, 18, 18, 18, 18, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17], color: "#8B5CF6" },
  { name: "Số hóa hồ sơ", data: [19, 19, 19, 19, 19, 13, 14, 14, 18, 18, 18, 18, 18, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21], color: "#06B6D4" },
  { name: "Điểm tổng hợp", data: [90, 91, 91, 92, 92, 90, 91, 92, 93, 93, 93, 93, 93, 94, 94, 95, 96, 96, 96, 96, 96, 96, 97, 97, 98, 98], color: "#F43F5E" },
];

const xepHangSeries = [
  { name: "Công khai minh bạch", data: [117, 118, 118, 119, 120, 150, 148, 147, 146, 146, 146, 146, 146, 146, 145, 144, 143, 142, 140, 140, 139, 138, 137, 136, 135, 134], color: "#3B82F6" },
  { name: "Tiến độ giải quyết", data: [129, 129, 130, 130, 131, 160, 158, 157, 156, 156, 156, 156, 156, 156, 155, 154, 153, 150, 145, 144, 143, 142, 140, 138, 135, 133], color: "#22C55E" },
  { name: "DVC trực tuyến", data: [147, 147, 147, 147, 147, 160, 160, 158, 156, 156, 156, 156, 156, 156, 155, 154, 153, 152, 151, 150, 149, 148, 147, 146, 145, 144], color: "#F59E0B" },
  { name: "Thanh toán trực tuyến", data: [123, 123, 124, 124, 125, 90, 92, 100, 105, 110, 110, 112, 113, 113, 80, 78, 75, 75, 75, 75, 75, 70, 68, 65, 63, 60], color: "#EF4444" },
  { name: "Mức độ hài lòng", data: [117, 117, 118, 118, 119, 160, 160, 158, 156, 156, 156, 156, 156, 156, 70, 72, 73, 74, 75, 75, 75, 75, 74, 73, 72, 71], color: "#8B5CF6" },
  { name: "Số hóa hồ sơ", data: [95, 95, 95, 95, 95, 120, 110, 115, 100, 102, 70, 75, 70, 72, 72, 74, 75, 73, 72, 70, 68, 65, 60, 55, 55, 50], color: "#06B6D4" },
  { name: "Điểm tổng hợp", data: [118, 118, 119, 119, 120, 140, 135, 138, 132, 134, 135, 135, 130, 130, 90, 88, 80, 78, 78, 78, 78, 75, 72, 70, 68, 66], color: "#F43F5E" },
];
