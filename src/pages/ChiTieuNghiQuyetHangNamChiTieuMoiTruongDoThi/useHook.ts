import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardVanHoaXaHoi } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
export const useChiTieuNghiQuyetHangNamChiTieuMoiTruongDoThi = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  // văn hóa xã hội
  const [moiTruongOverviewData, setMoiTruongOverviewData] = useState<any>(null);
  const [moiTruongChartData, setMoiTruongChartData] = useState<any>(null);
  const [vanHoaXaHoiData, setVanHoaXaHoiData] = useState<any>(null);

  useEffect(() => {
    // van hoa xa hoi
    const fetchVanHoaXaHoi = async () => {
      const response = await getDashboardVanHoaXaHoi(1, "2026");
      if (response.status === EResponseStatus.SUCCESS) {
        setVanHoaXaHoiData(response.data.van_hoa_xa_hoi);
      }

      // cchc chuyen doi so mock
      // hoc tap dat
      setMoiTruongOverviewData({
        textHoDanDungNuocSach: "1354/1736",
        tyLeHoDanDungNuocSach: 78,
        textCoSoKiemTraMoiTruong: "48/48",
        tyLeCoSoKiemTraMoiTruong: 100,
        textRacThaiThuGom: "375/546",
        tyLeRacThaiThuGom: 68.7,
      });
      setMoiTruongChartData(createMoiTruongOption(moiTruongItems));
    };
    (async () => {
      showLoading();
      await Promise.all([fetchVanHoaXaHoi()]);
      hideLoading();
    })();
  }, []);

  return {
    vanHoaXaHoiData,
    moiTruongOverviewData,
    moiTruongChartData,
  };
};
// vanw hoas xa hoi
const moiTruongItems = [
  { label: "Thu gom rác theo quy định", thucHien: 1354, keHoach: 1736 },
  { label: "Tuyến, kênh thu gom", thucHien: 54, keHoach: 54 },
  { label: "Khu dân cư xanh sạch", thucHien: 34, keHoach: 44 },
  { label: "Phân loại nguồn", thucHien: 34, keHoach: 98 },
  { label: "Không vi phạm ra ngoài", thucHien: 4, keHoach: 4 },
];
const createMoiTruongOption = (data: any, containerWidth?: number) => {
  const rem = getRootFontSizePx();
  const COLOR_KE_HOACH = "#FFC146";
  const COLOR_THUC_HIEN = "#1FAF86";
  const FONT_FAMILY = "Inter, sans-serif";
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const chartWidth = containerWidth ?? (typeof window !== "undefined" ? window.innerWidth : 1024);
  const isMobile = chartWidth <= 768;
  const isSmallSE = chartWidth <= 375;

  const xAxisLabelConfig = (() => {
    if (isMobile) {
      return {
        color: "#4b5563",
        fontSize: rem * (isSmallSE ? 0.8 : 0.9),
        fontStyle: "italic",
        interval: 0,
        rotate: 45,
        width: isSmallSE ? 4 * rem : 6 * rem,
        overflow: "truncate",
        ellipsis: "...",
        lineHeight: (14 / 12) * rem,
        align: "right",
        verticalAlign: "middle",
        margin: 1 * rem,
      };
    }
    return {
      color: "#4b5563",
      fontSize: rem,
      fontStyle: "normal",
      interval: 0,
      rotate: 0,
      overflow: "break",
      lineHeight: (14 / 12) * rem,
      align: "center",
      margin: 1 * rem,
    };
  })();

  return {
    textStyle: { fontFamily: "Inter" },
    grid: {
      left: 4 * rem,
      right: 2 * rem,
      top: 24,
      bottom: isMobile ? (110 / 12) * rem : (60 / 12) * rem,
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
    },
    legend: {
      data: ["Kế hoạch", "Thực hiện"],
      bottom: 0,
      itemGap: 16,
      textStyle: { fontSize: rem, fontFamily: FONT_FAMILY },
      itemWidth: 12,
      itemHeight: 12,
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisTick: { alignWithLabel: true },
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisLabel: xAxisLabelConfig,
    },
    yAxis: {
      type: "value",
      max: Math.max(...yAxisDataKeHoach, ...yAxisDataThucHien),
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: "#9ca3af",
        fontSize: rem,
        fontStyle: "normal",
        fontFamily: FONT_FAMILY,
      },
      splitLine: { lineStyle: { color: "#e5e7eb" } },
    },
    series: [
      {
        name: "Kế hoạch",
        type: "bar",
        barWidth: isMobile ? 12 : 20,
        data: yAxisDataKeHoach,
        itemStyle: { color: COLOR_KE_HOACH, borderRadius: [4, 4, 0, 0] },
      },
      {
        name: "Thực hiện",
        type: "bar",
        barWidth: isMobile ? 12 : 20,
        data: yAxisDataThucHien,
        itemStyle: { color: COLOR_THUC_HIEN, borderRadius: [4, 4, 0, 0] },
      },
    ],
  };
};
