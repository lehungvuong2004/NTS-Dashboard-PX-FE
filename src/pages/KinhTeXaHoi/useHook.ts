import { useEffect, useState } from "react";
import { formatNumberVI, getRootFontSizePx, roundNumber, waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { BLUE_PURPLE_01 as PhanAnhKienNghiColors } from "../../constants";
import { getDashboardHanhChinhCong, getDashboardKinhTe, getDashboardPhanAnhKhieuNai, getDashboardVanHoaXaHoi } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
export const useKinhTeXaHoi = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  // kinh tế
  const [kinhTeOverview, setKinhTeOverview] = useState<any>(null);
  const [thuNganSach, setKinhTeThuNganSachOption] = useState<any>(null);
  const [kinhTetongDauTuCong, setKinhTeTongDauTuCong] = useState<any>(null);
  const [dauTuCongList, setDauTuCongList] = useState<any>([]);

  // hành chính công
  const [tthccList, setTthccList] = useState<any>([]);
  const [tthccOption, setTthccOption] = useState<any>(null);
  const [hoSoHanhChinhData, setHoSoHanhChinhData] = useState<any>(null);
  const [hoSoHanhChinhOption, setHoSoHanhChinhOption] = useState<any>(null);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);

  // văn hóa xã hội
  const [moiTruongData, setMoiTruongData] = useState<any>(null);
  const [moiTruongOption, setMoiTruongOption] = useState<any>(null);
  const [vanHoaXaHoiData, setVanHoaXaHoiData] = useState<any>(null);
  const [cchcChuyenDoiSoDataVHXH, setCchcChuyenDoiSoDataVHXH] = useState<any>(null);

  // khiếu nại
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [khieuNaiData, setKhieuNaiData] = useState<any>(null);

  useEffect(() => {
    // kinh te

    const fetchKinhTeData = async () => {
      const response = await getDashboardKinhTe(2, "01/2026");
      const data = response.data;
      setKinhTeOverview({
        keHoach: data.tong_quan.du_toan_thu,
        keHoachDonViTinh: data.tong_quan.don_vi_tinh,
        thucHien: data.tong_quan.thuc_hien_thu,
        thucHienDonViTinh: data.tong_quan.don_vi_tinh,
        tyLe: data.tong_quan.phan_tram,
        keHoachTyLe: 0,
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

      setKinhTeThuNganSachOption(createThuNganSachOption(chiTietThuItems));
      const tongDauTuValue = dauTuCongItems.reduce((sum: number, item: any) => sum + item.nganSach, 0);
      setKinhTeTongDauTuCong(tongDauTuValue);
      setDauTuCongList(dauTuCongItems);
    };
    // hành chính công
    const fetchHanhChinhCongData = async () => {
      const response = await getDashboardHanhChinhCong(3, "01/2026");
      if (response.status === EResponseStatus.SUCCESS) {
        const tthccItems = response.data.thu_tuc_hanh_chinh.map((item: any) => ({ loai: item.loai_tthc, soLuong: item.so_luong_tiep_nhan }));
        setTthccList(tthccItems);
        setTthccOption(createTTHCCOption(tthccItems.map((item: any) => ({ value: item.soLuong, name: item.loai }))));
        setHoSoHanhChinhData({
          dangXuLy: response.data.ho_so_hanh_chinh.dang_giai_quyet,
          daXuLy: response.data.ho_so_hanh_chinh.da_giai_quyet,
          dungHan: response.data.ho_so_hanh_chinh.dung_han,
          quaHan: response.data.ho_so_hanh_chinh.tre_han,
        });
        setHoSoHanhChinhOption(
          createHoSoHanhChinhOption([
            { value: response.data.ho_so_hanh_chinh.dang_giai_quyet, name: "Đang giải quyết", color: "#2563eb" },
            { value: response.data.ho_so_hanh_chinh.da_giai_quyet, name: "Đã giải quyết", color: "#10b981" },
          ]),
        );
      }
      setCchcChuyenDoiSoData(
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

    // van hoa xa hoi
    const fetchVanHoaXaHoi = async () => {
      const response = await getDashboardVanHoaXaHoi(1, "2026");
      if (response.status === EResponseStatus.SUCCESS) {
        setVanHoaXaHoiData(response.data.van_hoa_xa_hoi);
      }

      setCchcChuyenDoiSoData(
        !cchcChuyenDoiSoDataVHXH
          ? null
          : {
              tongSoHoSo: cchcChuyenDoiSoDataVHXH.tongSoHoSo,
              tyLeDungHan: cchcChuyenDoiSoDataVHXH.tyLeDungHan,
              tyLeQuaHan: cchcChuyenDoiSoDataVHXH.tyLeQuaHan,
              vneidKichHoat: cchcChuyenDoiSoDataVHXH.vneidKichHoat,
              soHoaHoSo: cchcChuyenDoiSoDataVHXH.soHoaHoSo,
              dichVuMuc4: cchcChuyenDoiSoDataVHXH.dichVuMuc4,
              tyLeSoHoa: cchcChuyenDoiSoDataVHXH.tyLeSoHoa,
              phienCdsCongDong: cchcChuyenDoiSoDataVHXH.phienCdsCongDong,
              tongSoNopTrucTuyen: cchcChuyenDoiSoDataVHXH.tongSoNopTrucTuyen,
              tongSoNopTrucTiep: cchcChuyenDoiSoDataVHXH.tongSoNopTrucTiep,
              chiTieuKTXH: cchcChuyenDoiSoDataVHXH.chiTieuKTXH,
            },
      );

      // cchc chuyen doi so mock
      // hoc tap dat
      setMoiTruongData({
        textHoDanDungNuocSach: "1354/1736",
        tyLeHoDanDungNuocSach: 78,
        textCoSoKiemTraMoiTruong: "48/48",
        tyLeCoSoKiemTraMoiTruong: 100,
        textRacThaiThuGom: "375/546",
        tyLeRacThaiThuGom: 68.7,
      });
      setMoiTruongOption(createMoiTruongOption(moiTruongItems));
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
            phongBan: item.phong_ban,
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
        setKhieuNaiData({
          ...donThuKhieuNai,
          khieuNaiOption: createKhieuNaiOption(donThuKhieuNai),
          barDangXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.dangXuLyTrongHan, donThuKhieuNai.dangXuLyQuaHan, "#56AAE5"),
          barDaXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.daXuLyDungHan, donThuKhieuNai.daXuLyQuaHan, "#1FAF86"),
        });
      }
    };

    (async () => {
      showLoading();
      await Promise.all([
        fetchHanhChinhCongData(),
        fetchKinhTeData(),
        fetchVanHoaXaHoi(), 
        fetchPhanAnhKienNghi()]);
      hideLoading();
    })();
  }, []);
  return {
    kinhTeOverview,
    thuNganSach,
    dauTuCongList,
    // hành chính công
    cchcChuyenDoiSoData,
    tthccList,
    tthccOption,
    hoSoHanhChinhData,
    hoSoHanhChinhOption,
    // van hoa xh
    vanHoaXaHoiData,
    moiTruongData,
    moiTruongOption,
    cchcChuyenDoiSoDataVHXH,
    // phản ánh kiến nghị
    phanAnhKienNghiData,
    khieuNaiData
  };
};
const createThuNganSachOption = (data: any) => {
  const rem = getRootFontSizePx();

  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const yAxisDataTyLe = data.map((item: any) => item.tyLe);

  const COLOR_KE_HOACH = "#2F83D7";
  const COLOR_THUC_HIEN = "#1BAD6C";
  const BAR_WIDTH = (10 / 12) * rem;
  const BORDER_RADIUS_VALUE = BAR_WIDTH / 2;
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430;
  const isMobile = windowWidth <= 430;

  return {
    grid: {
      left: 4 * rem,
      right: 4 * rem,
      top: (40 / 12) * rem,
      bottom: isMobile ? (80 / 12) * rem : (90 / 12) * rem,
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
      textStyle: { fontSize: (11 / 12) * rem },
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLabel: {
        color: "#4b5563",
        fontSize: (10 / 12) * rem,
        interval: 0,
        width: (80 / 12) * rem,
        overflow: "break",
        lineHeight: (13 / 12) * rem,
        align: "center",
        margin: 1 * rem,
        ...(isMobile && { rotate: 0, width: 5 * rem }),
      },
    },
    yAxis: [
      {
        type: "value",
        name: "Giá trị",
        axisLabel: { color: "#9ca3af", fontSize: (11 / 12) * rem },
        splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" } },
      },
      {
        type: "value",
        name: "Tỷ lệ",
        min: 0,
        max: 120,
        axisLabel: { formatter: "{value}%", color: "#3b82f6", fontSize: (10 / 12) * rem },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: "Kế hoạch",
        type: "bar",
        barWidth: (16 / 12) * rem,
        data: yAxisDataKeHoach,
        itemStyle: {
          color: COLOR_KE_HOACH,
          borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
        },
      },
      {
        name: "Thực hiện",
        type: "bar",
        barWidth: (16 / 12) * rem,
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
        symbolSize: (8 / 12) * rem,

        z: 10,
        itemStyle: {
          color: "#fff",
          borderColor: COLOR_KE_HOACH,
          borderWidth: (2 / 12) * rem,
        },
        lineStyle: {
          width: (1 / 12) * rem,
          color: COLOR_KE_HOACH,
        },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
          fontSize: (10 / 12) * rem,
          fontWeight: "normal",
          color: "#000",
        },
      },
    ],
  };
};

// hành chính công
const createTTHCCOption = (data: { value: number; name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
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

export const createHoSoHanhChinhOption = (data: { value: number; name: string; color: string }[]) => {
  const rem = getRootFontSizePx();
  const mapingData = data.map((item) => ({
    value: item.value,
    name: item.name,
    itemStyle: { color: item.color },
  }));
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    series: [
      {
        type: "pie",
        radius: ["40%", "90%"],
        center: ["50%", "50%"],
        padAngle: 3,
        itemStyle: {
          borderRadius: 0.5 * rem,
        },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: mapingData,
      },
    ],
  };
};
export const createBarOption = (val1: number, val2: number, color1: string, color2: string) => {
  const realTotal = val1 + val2;
  // giới hạn chiều dài 10% tổng để đảm bảo thanh luôn hiển thị dù giá trị nhỏ
  const minVisualValue = realTotal * 0.1;
  // > 0 và < 10
  const displayVal1 = val1 > 0 && val1 < minVisualValue ? minVisualValue : val1;
  const displayVal2 = val2 > 0 && val2 < minVisualValue ? minVisualValue : val2;
  //gap 2 bên
  const gapValue = realTotal > 0 ? realTotal * 0.01 : 0;

  return {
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

// vanw hoas xa hoi
const moiTruongItems = [
  { label: "Thu gom rác theo quy định", thucHien: 1354, keHoach: 1736 },
  { label: "Tuyến, kênh thu gom", thucHien: 54, keHoach: 54 },
  { label: "Khu dân cư xanh sạch", thucHien: 34, keHoach: 44 },
  { label: "Phân loại nguồn", thucHien: 34, keHoach: 98 },
  { label: "Không vi phạm ra ngoài", thucHien: 4, keHoach: 4 },
];
const createMoiTruongOption = (data: any) => {
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430;
  const rotateLabels = windowWidth <= 430;

  return {
    grid: { left: 48, right: 16, top: 24, bottom: 56 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    legend: {
      data: ["Kế hoạch", "Thực hiện"],
      bottom: 0,
      itemGap: 16,
      textStyle: { fontSize: 11 },
      itemWidth: 12,
      itemHeight: 12,
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisTick: { alignWithLabel: true },
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisLabel: { color: "#4b5563", fontSize: 10, interval: 0, ...(rotateLabels && { rotate: 45 }) },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: Math.max(...data.map((item: any) => item.keHoach)),
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#9ca3af", fontSize: 11 },
      splitLine: { lineStyle: { color: "#e5e7eb" } },
    },
    series: [
      { name: "Kế hoạch", type: "bar", barWidth: 20, data: yAxisDataKeHoach, itemStyle: { color: "#6376be", borderRadius: [4, 4, 0, 0] } },
      { name: "Thực hiện", type: "bar", barWidth: 20, data: yAxisDataThucHien, itemStyle: { color: "#3b8465", borderRadius: [4, 4, 0, 0] } },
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
  chiTieuKTXH: ["Hộ gia đình văn hóa: 34.711/34.879 (99,5%)", "Khu phố văn hóa: 91/92 (98,9%)", "Thu gom rác: 100%"],
};

// phản ánh khiếu nại
const createPhanLoaiPhanAnhOption = (data: any, total: number) => {
  const rem = getRootFontSizePx();
  const centerX = "45%";
  const centerY = "50%";

  return {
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
