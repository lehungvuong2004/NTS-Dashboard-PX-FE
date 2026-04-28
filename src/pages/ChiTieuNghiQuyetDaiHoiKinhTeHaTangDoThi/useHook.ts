import { useEffect, useState } from "react";
import { formatNumberVI, getRootFontSizePx, roundNumber } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { BLUE_PURPLE_01 as PhanAnhKienNghiColors } from "../../constants";
import { getDashboardKinhTe, getDashboardPhanAnhKhieuNai } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
export const useChiTieuNghiQuyetDaiHoiKinhTeHaTangDoThi = () => {
  const { showLoading, hideLoading } = useLoadingActions();

  // kinh tế
  const [kinhTeOverviewData, setKinhTeOverviewData] = useState<any>(null);
  const [thuNganSachData, setThuNganSachData] = useState<any>(null);
  const [dauTuCongData, setDauTuCongData] = useState<any>([]);

  // văn hóa xã hội
  const [moiTruongOverviewData, setMoiTruongOverviewData] = useState<any>(null);
  const [moiTruongChartData, setMoiTruongChartData] = useState<any>(null);

  // khiếu nại
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [donThukhieuNaiData, setDonThuKhieuNaiData] = useState<any>(null);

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
        vanDongHoKinhDoanh: 45,
        tyLeGiamNgheo: 100,
      });

      const chiTietThuItems = data.thu_ngan_sach.map((item: any) => ({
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

    // phản ánh kiến nghị
    const fetchPhanAnhKienNghi = async () => {
      const response = await getDashboardPhanAnhKhieuNai(3, "08/2025");
      if (response.status === EResponseStatus.SUCCESS) {
        let tong = 0;
        let daGiaiQuyet = 0;
        const phanLoaiPhanAnhList = response.data.phan_anh_kien_nghi.map((item: any, index: number) => {
          tong += item.tong;
          daGiaiQuyet += item.tre_han_da_giai_quyet + item.dung_han_da_giai_quyet;
          return {
            maphongBan: item.phong_ban,
            tenPhongBan: item.ten_phong_ban,
            tong: item.tong,
            tongString: formatNumberVI(item.tong),
            color: PhanAnhKienNghiColors[index % PhanAnhKienNghiColors.length],
          };
        });
        const tyLe = (daGiaiQuyet / tong) * 100;
        setPhanAnhKienNghiData({
          tong,
          tongString: formatNumberVI(tong),
          daGiaiQuyet,
          daGiaiQuyetString: formatNumberVI(daGiaiQuyet),
          tyLe,
          tyleString: roundNumber(tyLe, 2),
          phanLoaiPhanAnhList,
          phanLoaiPhanAnhOption: createPhanLoaiPhanAnhOption(phanLoaiPhanAnhList, tong),
        });

        const donThuKhieuNai = {
          tong: response.data.don_thu_khieu_nai.tong_so,
          dangXuLy: response.data.don_thu_khieu_nai.dung_han_dang_giai_quyet + response.data.don_thu_khieu_nai.tre_han_dang_giai_quyet,
          daXuLy: response.data.don_thu_khieu_nai.dung_han_da_giai_quyet + response.data.don_thu_khieu_nai.tre_han_da_giai_quyet,
          thuocThamQuyen: response.data.don_thu_khieu_nai.don_thuoc_tham_quyen,
          khongThuocThamQuyen: response.data.don_thu_khieu_nai.don_khong_thuoc_tham_quyen,
          dangXuLyTrongHan: response.data.don_thu_khieu_nai.dung_han_dang_giai_quyet,
          dangXuLyQuaHan: response.data.don_thu_khieu_nai.tre_han_dang_giai_quyet,
          daXuLyDungHan: response.data.don_thu_khieu_nai.dung_han_da_giai_quyet,
          daXuLyQuaHan: response.data.don_thu_khieu_nai.tre_han_da_giai_quyet,
        };
        setDonThuKhieuNaiData({
          ...donThuKhieuNai,
          khieuNaiOption: createKhieuNaiOption(donThuKhieuNai),
          barDangXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.dangXuLyTrongHan, donThuKhieuNai.dangXuLyQuaHan, "#56AAE5"),
          barDaXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.daXuLyDungHan, donThuKhieuNai.daXuLyQuaHan, "#1FAF86"),
        });
      }
    };

    (async () => {
      showLoading();
      await Promise.all([fetchKinhTeData(), fetchVanHoaXaHoi(), fetchPhanAnhKienNghi()]);
      hideLoading();
    })();
  }, []);

  return {
    kinhTeOverviewData,
    thuNganSachData,
    dauTuCongData,
    moiTruongOverviewData,
    moiTruongChartData,
    phanAnhKienNghiData,
    donThukhieuNaiData,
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

// phản ánh khiếu nại
const createPhanLoaiPhanAnhOption = (data: any, total: number) => {
  const rem = getRootFontSizePx();

  const centerX = "45%";
  const centerY = "50%";

  return {
    textStyle: {
      fontFamily: "Inter",
    },
    tooltip: { trigger: "item" },
    graphic: [
      {
        type: "group",
        left: centerX,
        top: centerY,
        bounding: "raw",
        children: [
          {
            type: "text",
            style: {
              text: total.toLocaleString(),
              textAlign: "center",
              textVerticalAlign: "middle",
              fontSize: 2.5 * rem,
              fontWeight: "bold",
              fill: "#111827",
              x: 0,
              y: -15,
            },
          },
          {
            type: "text",
            style: {
              text: "Tổng phản ánh",
              textAlign: "center",
              textVerticalAlign: "middle",
              fontSize: 1 * rem,
              fill: "#6b7280",
              x: 0,
              y: 15,
            },
          },
        ],
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["60%", "85%"],
        center: [centerX, centerY],
        avoidLabelOverlap: false,
        padAngle: 0.3 * rem,
        label: { show: false },
        itemStyle: {
          borderRadius: 8,
        },
        data: data.map((item: any) => ({
          value: item.tong,
          name: item.phongBan,
          itemStyle: { color: item.color },
        })),
      },
    ],
  };
};

const createKhieuNaiOption = (data: any) => {
  const rem = getRootFontSizePx();
  return {
    textStyle: {
      fontFamily: "Inter",
    },
    graphic: [
      {
        type: "text",
        left: "center",
        top: "40%",
        style: {
          text: data.tong,
          fontSize: 2.5 * rem,
          fontWeight: "bold",
          fill: "#111827",
        },
      },
      {
        type: "text",
        left: "center",
        top: "58%",
        style: {
          text: "Tổng số đơn thư\nkhiếu nại",
          fontSize: 1 * rem,
          fill: "#6b7280",
          textAlign: "center",
          y: 15,
        },
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["65%", "90%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        label: { show: false },
        padAngle: 0.3 * rem,
        emphasis: { disabled: true },
        itemStyle: {
          borderRadius: 0.5 * rem,
        },
        data: [
          { value: data.thuocThamQuyen, name: "Thuộc thẩm quyền", itemStyle: { color: "#1d4ed8" } },
          { value: data.khongThuocThamQuyen, name: "Không thuộc thẩm quyền", itemStyle: { color: "#60a5fa" } },
        ],
      },
    ],
  };
};

const createKhieuNaiBarOption = (val1: number, val2: number, color1: string) => {
  const rem = getRootFontSizePx();
  const gapValue = (val1 + val2) * 0.02 || 0.5;
  const total = val1 + val2 + gapValue;
  return {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: {
          color: "rgba(0, 0, 0, 0.05)",
        },
      },
      formatter: (params: any) => {
        const items = params.filter((p: any) => p.seriesName !== "gap");
        return `
          <div style="font-weight: bold; margin-bottom: 4px;">Chi tiết</div>
          ${items
            .map(
              (item: any) => `
            <div style="display: flex; justify-content: space-between; gap: 20px;">
              <span>${item.marker} ${item.seriesName}</span>
              <span style="font-weight: bold">${item.value} đơn</span>
            </div>
          `,
            )
            .join("")}
        `;
      },
    },
    grid: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    xAxis: {
      type: "value",
      show: false,
      max: total,
    },
    yAxis: {
      type: "category",
      show: false,
      data: ["status"],
    },
    series: [
      {
        name: "Đúng hạn/Trong hạn",
        type: "bar",
        stack: "total",
        barWidth: "100%",
        itemStyle: {
          color: color1,
          borderRadius: 0.66 * rem,
        },
        data: [val1],
        label: {
          show: false,
          position: "insideLeft",
          offset: [10, 0],
          formatter: "{c}",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 1.6 * rem,
        },
      },
      {
        name: "gap",
        type: "bar",
        stack: "total",
        itemStyle: {
          color: "transparent",
        },
        tooltip: { show: false },
        data: [gapValue],
      },
      {
        name: "Quá hạn/Trễ hạn",
        type: "bar",
        stack: "total",
        barWidth: "100%",
        itemStyle: {
          color: "#F97316",
          borderRadius: 0.66 * rem,
        },
        data: [val2],
        label: {
          show: false,
          position: "inside",
          formatter: "{c}",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 1.33 * rem,
        },
      },
    ],
  };
};
