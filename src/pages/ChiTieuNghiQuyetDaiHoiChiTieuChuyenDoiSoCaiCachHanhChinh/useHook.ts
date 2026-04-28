import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardHanhChinhCong } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
export const useChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  // hành chính công
  const [tthccData, setTthccData] = useState<any>(null);
  const [hoSoHanhChinhData, setHoSoHanhChinhData] = useState<any>(null);
  const [chuyenDoiSoData, setChuyenDoiSoData] = useState<any>(null);

  useEffect(() => {
    // hành chính công
    const fetchHanhChinhCongData = async () => {
      const response = await getDashboardHanhChinhCong(3, "01/2026");
      if (response.status === EResponseStatus.SUCCESS) {
        const tthccItems = response.data.thu_tuc_hanh_chinh.map((item: any) => ({ loai: item.loai_tthc, soLuong: item.so_luong_tiep_nhan }));
        setTthccData({
          list: tthccItems,
          option: createTTHCCOption(tthccItems.map((item: any) => ({ value: item.soLuong, name: item.loai }))),
        });
        setHoSoHanhChinhData({
          daDangXuLyOption: createHoSoHanhChinhOption(response.data.ho_so_hanh_chinh.dang_giai_quyet || 0, response.data.ho_so_hanh_chinh.da_giai_quyet || 0, "#2E7AE0", "#56AAE5"),
          dungQuaHanOption: createHoSoHanhChinhOption(response.data.ho_so_hanh_chinh.dung_han || 0, response.data.ho_so_hanh_chinh.tre_han || 0, "#1BAD6C", "#EC6F49"),
        });
      }
      setChuyenDoiSoData(
        !cchcChuyenDoiSoMock
          ? null
          : {
              tongSoHoSo: cchcChuyenDoiSoMock.tongSoHoSo,
              tyLeDungHan: cchcChuyenDoiSoMock.tyLeDungHan,
              tyLeQuaHan: cchcChuyenDoiSoMock.tyLeQuaHan,
              tongSoXuLyDungHan: cchcChuyenDoiSoMock.tongSoXuLyDungHan,
              tongSoXuLyQuaHan: cchcChuyenDoiSoMock.tongSoXuLyQuaHan,
              vneidKichHoat: cchcChuyenDoiSoMock.vneidKichHoat,
              soHoaHoSo: cchcChuyenDoiSoMock.soHoaHoSo,
              dichVuMuc4: cchcChuyenDoiSoMock.dichVuMuc4,
              tyLeSoHoa: cchcChuyenDoiSoMock.tyLeSoHoa,
              phienCdsCongDong: cchcChuyenDoiSoMock.phienCdsCongDong,
              tongSoNopTrucTuyen: cchcChuyenDoiSoMock.tongSoNopTrucTuyen,
              tongSoNopTrucTiep: cchcChuyenDoiSoMock.tongSoNopTrucTiep,
              chiTieuKTXH: cchcChuyenDoiSoMock.chiTieuKTXH,
            },
      );
    };

    (async () => {
      showLoading();
      await Promise.all([fetchHanhChinhCongData()]);
      hideLoading();
    })();
  }, []);

  return {
    chuyenDoiSoData,
    tthccData,
    hoSoHanhChinhData,
  };
};

//   const rem = getRootFontSizePx();

//   const xAxisData = data.map((item: any) => item.label);
//   const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
//   const yAxisDataThucHien = data.map((item: any) => item.thucHien);
//   const yAxisDataTyLe = data.map((item: any) => item.tyLe);
//   const COLOR_KE_HOACH = "#2F83D7";
//   const COLOR_THUC_HIEN = "#1BAD6C";
//   const FONT_FAMILY = "Inter, sans-serif";
//   const BAR_WIDTH = (10 / 12) * rem;
//   const BORDER_RADIUS_VALUE = BAR_WIDTH / 2;
//   const chartWidth = containerWidth ?? (typeof window !== "undefined" ? window.innerWidth : 1024);
//   const isMobile = chartWidth < 768;
//   const isSE = chartWidth <= 375;

//   const xAxisLabelConfig = (() => {
//     if (isMobile) {
//       return {
//         color: "#4b5563",
//         fontSize: rem * (isSE ? 0.8 : 0.9),
//         interval: 0,
//         rotate: 45,
//         width: isSE ? 4 * rem : 6 * rem,
//         overflow: "truncate",
//         ellipsis: "...",
//         lineHeight: (13 / 12) * rem,
//         align: "right",
//         verticalAlign: "middle",
//         margin: 1 * rem,
//       };
//     }

//     return {
//       color: "#4b5563",
//       fontSize: rem,
//       interval: 0,
//       rotate: 0,
//       width: (80 / 12) * rem,
//       overflow: "break",
//       lineHeight: (13 / 12) * rem,
//       align: "center",
//       margin: 1 * rem,
//     };
//   })();

//   return {
//     textStyle: { fontFamily: "Inter" },
//     grid: {
//       left: 4 * rem,
//       right: 4 * rem,
//       top: (40 / 12) * rem,
//       bottom: isMobile ? (130 / 12) * rem : (90 / 12) * rem,
//     },
//     tooltip: {
//       trigger: "axis",
//       axisPointer: { type: "shadow" },
//       formatter: (params: any) => {
//         let html = `${params[0].name}<br/>`;
//         params.forEach((p: any) => {
//           const unit = p.seriesType === "line" ? "%" : "";
//           const color = p.color;
//           html += `<span style="display:inline-block;margin-right:0.33rem;border-radius:1rem;width:0.83rem;height:0.83rem;background-color:${color};"></span> ${p.seriesName}: <b>${p.value}</b>${unit}<br/>`;
//         });
//         return html;
//       },
//     },
//     legend: {
//       data: ["Kế hoạch", "Thực hiện", "Tỷ lệ (%)"],
//       bottom: 0,
//       itemGap: (16 / 12) * rem,
//       textStyle: { fontSize: rem, fontFamily: FONT_FAMILY },
//     },
//     xAxis: {
//       type: "category",
//       data: xAxisData,
//       axisLabel: xAxisLabelConfig,
//     },
//     yAxis: [
//       {
//         type: "value",
//         name: "Giá trị",
//         axisLabel: { color: "#9ca3af", fontSize: rem, fontFamily: FONT_FAMILY },
//         splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" } },
//       },
//       {
//         type: "value",
//         name: "Tỷ lệ",
//         min: 0,
//         max: 120,
//         axisLabel: {
//           formatter: "{value}%",
//           color: "#3b82f6",
//           fontSize: rem,
//           fontFamily: FONT_FAMILY,
//         },
//         splitLine: { show: false },
//       },
//     ],
//     series: [
//       {
//         name: "Kế hoạch",
//         type: "bar",
//         barWidth: 1.4 * rem,
//         data: yAxisDataKeHoach,
//         itemStyle: {
//           color: COLOR_KE_HOACH,
//           borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
//         },
//       },
//       {
//         name: "Thực hiện",
//         type: "bar",
//         barWidth: 1.33 * rem,
//         data: yAxisDataThucHien,
//         itemStyle: {
//           borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
//           color: COLOR_THUC_HIEN,
//         },
//       },
//       {
//         name: "Tỷ lệ (%)",
//         type: "line",
//         yAxisIndex: 1,
//         data: yAxisDataTyLe,
//         smooth: false,
//         symbol: "circle",
//         symbolSize: 0.68 * rem,
//         z: 10,
//         itemStyle: {
//           color: "#fff",
//           borderColor: COLOR_KE_HOACH,
//           borderWidth: (2 / 12) * rem,
//         },
//         lineStyle: { width: 0.083 * rem, color: COLOR_KE_HOACH },
//         label: {
//           show: true,
//           position: "top",
//           formatter: "{c}%",
//           fontSize: 0.83 * rem,
//           fontWeight: "normal",
//           color: "#000",
//         },
//       },
//     ],
//   };
// };

// hành chính công
const createTTHCCOption = (data: { value: number; name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
    textStyle: {
      fontFamily: "Inter",
    },
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    xAxis: {
      type: "value",
      min: 0,
      max: Math.max(...data.map((item) => item.value)),
      splitNumber: 5,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#9ca3af", fontSize: rem },
      splitLine: { lineStyle: { color: "#e5e7eb" } },
    },
    yAxis: {
      type: "category",
      data: data.map((item) => item.name),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: "#4b5563",
        fontSize: rem,
        lineHeight: 1.2 * rem,
      },
    },
    series: [
      {
        type: "bar",
        data: data.map((item) => item.value),
        barWidth: 2 * rem,
        itemStyle: {
          color: "#2563eb",
          borderRadius: 0.5 * rem,
        },
      },
    ],
  };
};

const createHoSoHanhChinhOption = (val1: number, val2: number, color1: string, color2: string) => {
  const realTotal = val1 + val2;
  const minVisualValue = realTotal * 0.1;
  // > 0 và < 10
  const displayVal1 = val1 > 0 && val1 < minVisualValue ? minVisualValue : val1;
  const displayVal2 = val2 > 0 && val2 < minVisualValue ? minVisualValue : val2;
  //gap 2 bên
  const gapValue = realTotal > 0 ? realTotal * 0.01 : 0;

  return {
    textStyle: {
      fontFamily: "Inter",
    },
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: {
      type: "value",
      show: false,
      max: displayVal1 + displayVal2 + gapValue,
    },
    yAxis: { type: "category", show: false },
    series: [
      {
        type: "bar",
        stack: "total",
        silent: true,
        data: [displayVal1],
        barWidth: "100%",
        itemStyle: {
          color: color1,
          borderRadius: 10,
        },
        label: {
          show: val1 > 0,
          position: "inside",
          silent: true,
          formatter: () => val1.toLocaleString(),
          fontWeight: "bold",
          color: "#fff",
          fontSize: 14,
        },
      },
      {
        name: "Spacer",
        type: "bar",
        stack: "total",
        silent: true,
        data: [gapValue],
        itemStyle: { color: "transparent" },
        tooltip: { show: false },
      },
      {
        type: "bar",
        stack: "total",
        silent: true,
        data: [displayVal2],
        itemStyle: {
          color: color2,
          borderRadius: 10,
        },
        label: {
          show: val2 > 0,
          position: "inside",
          formatter: () => val2.toLocaleString(),
          fontWeight: "bold",
          color: "#fff",
          fontSize: 14,
        },
      },
    ],
  };
};

const cchcChuyenDoiSoMock = {
  tongSoHoSo: 8318,
  tyLeDungHan: 99.3,
  tyLeQuaHan: 0,
  vneidKichHoat: 42840,
  soHoaHoSo: 42000,
  dichVuMuc4: 810,
  tyLeSoHoa: 35,
  phienCdsCongDong: 3,
  tongSoNopTrucTuyen: 1306,
  tongSoNopTrucTiep: 7012,
  tongSoXuLyDungHan: 193,
  tongSoXuLyQuaHan: 4,
  chiTieuKTXH: ["Hộ gia đình văn hóa: 34.711/34.879 (99,5%)", "Khu phố văn hóa: 91/92 (98,9%)", "Thu gom rác: 100%"],
};
