import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardKinhTe } from "../../api/dashboardApi";
export const useKinhTeHaTangDoThi = () => {
  const { showLoading, hideLoading } = useLoadingActions();

  // kinh tế
  const [kinhTeOverviewData, setKinhTeOverviewData] = useState<any>(null);
  const [thuNganSachData, setThuNganSachData] = useState<any>(null);
  const [dauTuCongData, setDauTuCongData] = useState<any>([]);

  // văn hóa xã hội
  const [moiTruongOverviewData, setMoiTruongOverviewData] = useState<any>(null);
  const [moiTruongChartData, setMoiTruongChartData] = useState<any>(null);



  useEffect(() => {
    // kinh te
    const fetchKinhTeData = async () => {
      const response = await getDashboardKinhTe(2, "01/2026");
      const data = response.data;
      setKinhTeOverviewData({
        keHoach: data.tong_quan.du_toan_thu,
        keHoachDonViTinh: data.tong_quan.don_vi_tinh,
        thucHien: data.tong_quan.thuc_hien_thu,
        thucHienDonViTinh: data.tong_quan.don_vi_tinh,
        tyLe: data.tong_quan.phan_tram,
        keHoachTyLe: 0,
      });

      const chiTietThuItems = data.thu_ngan_sach.filter((item: any) => (item.du_toan_thu > 0 || item.thuc_hien_thu > 0)).map((item: any) => ({
        label: item.loai_danh_muc,
        thucHien: item.thuc_hien_thu,
        keHoach: item.du_toan_thu,
        donViTinh: item.don_vi_tinh,
        tyLe: item.phan_tram,
        status: item.trang_thai ? item.trang_thai.toUpperCase() : "THEO DÕI",
      }));
      const dauTuCongItems = data.dau_tu_cong.map((item: any) => ({
        tenDuAn: item.ten_cong_trinh,
        linhVuc: item.linh_vuc,
        nganSach: item.tong_dau_tu,
        // donViTinh: item.tong_dau_tu_don_vi_tinh,
        tienDo: item.tien_do,
        trangThai: item.trang_thai === "tốt" ? "Hoàn thành" : "Đang thực hiện",
      }));
      // setChiTietThuList(chiTietThuItems);

      setThuNganSachData(createThuNganSachOption(chiTietThuItems));
      const tongDauTuValue = dauTuCongItems.reduce((sum: number, item: any) => sum + item.nganSach, 0);
      setDauTuCongData({
        list: dauTuCongItems,
        total: tongDauTuValue,
      });
    };

    // van hoa xa hoi
    const fetchVanHoaXaHoi = async () => {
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
      await Promise.all([fetchKinhTeData(), fetchVanHoaXaHoi()]);
      hideLoading();
    })();
  }, []);

  return {
    kinhTeOverviewData,
    thuNganSachData,
    dauTuCongData,
    moiTruongOverviewData,
    moiTruongChartData,

  };
};

const createThuNganSachOption = (data: any, containerWidth?: number) => {
  const rem = getRootFontSizePx();

  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const yAxisDataTyLe = data.map((item: any) => item.tyLe);
  const COLOR_KE_HOACH = "#2F83D7";
  const COLOR_THUC_HIEN = "#1BAD6C";
  const FONT_FAMILY = "Inter, sans-serif";
  const BAR_WIDTH = (10 / 12) * rem;
  const BORDER_RADIUS_VALUE = BAR_WIDTH / 2;
  const chartWidth = containerWidth ?? (typeof window !== "undefined" ? window.innerWidth : 1024);
  const isMobile = chartWidth < 768;
  const isSE = chartWidth <= 375;

  const xAxisLabelConfig = (() => {
    if (isMobile) {
      return {
        color: "#4b5563",
        fontSize: rem * (isSE ? 0.8 : 0.9),
        interval: 0,
        rotate: 45,
        width: isSE ? 4 * rem : 6 * rem,
        overflow: "truncate",
        ellipsis: "...",
        lineHeight: (13 / 12) * rem,
        align: "right",
        verticalAlign: "middle",
        margin: 1 * rem,
      };
    }

    return {
      color: "#4b5563",
      fontSize: rem,
      interval: 0,
      rotate: 0,
      width: (80 / 12) * rem,
      overflow: "break",
      lineHeight: (13 / 12) * rem,
      align: "center",
      margin: 1 * rem,
    };
  })();

  return {
    textStyle: { fontFamily: "Inter" },
    grid: {
      left: 4 * rem,
      right: 4 * rem,
      top: (40 / 12) * rem,
      bottom: isMobile ? (130 / 12) * rem : (90 / 12) * rem,
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (params: any) => {
        let html = `${params[0].name}<br/>`;
        params.forEach((p: any) => {
          const unit = p.seriesType === "line" ? "%" : "";
          const color = p.color;
          html += `<span style="display:inline-block;margin-right:0.33rem;border-radius:1rem;width:0.83rem;height:0.83rem;background-color:${color};"></span> ${p.seriesName}: <b>${p.value}</b>${unit}<br/>`;
        });
        return html;
      },
    },
    legend: {
      data: ["Kế hoạch", "Thực hiện", "Tỷ lệ (%)"],
      bottom: 0,
      itemGap: (16 / 12) * rem,
      textStyle: { fontSize: rem, fontFamily: FONT_FAMILY },
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLabel: xAxisLabelConfig,
    },
    yAxis: [
      {
        type: "value",
        name: "Giá trị",
        axisLabel: { color: "#9ca3af", fontSize: rem, fontFamily: FONT_FAMILY },
        splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" } },
      },
      {
        type: "value",
        name: "Tỷ lệ",
        min: 0,
        max: 120,
        axisLabel: {
          formatter: "{value}%",
          color: "#3b82f6",
          fontSize: rem,
          fontFamily: FONT_FAMILY,
        },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: "Kế hoạch",
        type: "bar",
        barWidth: 1.4 * rem,
        data: yAxisDataKeHoach,
        itemStyle: {
          color: COLOR_KE_HOACH,
          borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
        },
      },
      {
        name: "Thực hiện",
        type: "bar",
        barWidth: 1.33 * rem,
        data: yAxisDataThucHien,
        itemStyle: {
          borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
          color: COLOR_THUC_HIEN,
        },
      },
      {
        name: "Tỷ lệ (%)",
        type: "line",
        yAxisIndex: 1,
        data: yAxisDataTyLe,
        smooth: false,
        symbol: "circle",
        symbolSize: 0.68 * rem,
        z: 10,
        itemStyle: {
          color: "#fff",
          borderColor: COLOR_KE_HOACH,
          borderWidth: (2 / 12) * rem,
        },
        lineStyle: { width: 0.083 * rem, color: COLOR_KE_HOACH },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
          fontSize: 0.83 * rem,
          fontWeight: "normal",
          color: "#000",
        },
      },
    ],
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
// const cchcChuyenDoiSoMock = {
//   tongSoHoSo: 8318,
//   tyLeDungHan: 99.3,
//   tyLeQuaHan: 0,
//   vneidKichHoat: 42840,
//   soHoaHoSo: 42000,
//   dichVuMuc4: 810,
//   tyLeSoHoa: 35,
//   phienCdsCongDong: 3,
//   tongSoNopTrucTuyen: 1306,
//   tongSoNopTrucTiep: 7012,
//   tongSoXuLyDungHan: 193,
//   tongSoXuLyQuaHan: 4,
//   chiTieuKTXH: ["Hộ gia đình văn hóa: 34.711/34.879 (99,5%)", "Khu phố văn hóa: 91/92 (98,9%)", "Thu gom rác: 100%"],
// };


