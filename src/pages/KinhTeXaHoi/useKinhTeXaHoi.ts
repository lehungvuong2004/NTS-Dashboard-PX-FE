import { useEffect, useState } from "react";
import { getRootFontSizePx, waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useKinhTeXaHoi = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [overviewData, setOverviewData] = useState<any>(null);
  const [chiTietThuList, setChiTietThuList] = useState<any>([]);
  const [thuNganSachOption, setThuNganSachOption] = useState<any>(null);
  const [tongDauTuCong, setTongDauTuCong] = useState<any>(null);
  const [dauTuCongList, setDauTuCongList] = useState<any>([]);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [khieuNaiData, setKhieuNaiData] = useState<any>(null);
  const [vanHoaXaHoiData, setVanHoaXaHoiData] = useState<any>(null);
  const [moiTruongData, setMoiTruongData] = useState<any>(null);
  const [moiTruongOption, setMoiTruongOption] = useState<any>(null);

  useEffect(() => { (async () => {
    showLoading();
    await waitFor(2000);
    hideLoading();
    
    // overview data
    setOverviewData({
      keHoach: 427_039_043_083,
      keHoachTyLe: 5.2,
      thucHien: 64_934_938_940,
      tyLe: 15.2,
    });

    // chi tiet thu list
    setChiTietThuList(chiTietThuItems);

    // thu ngan sach option
    setThuNganSachOption(createThuNganSachOption(chiTietThuItems));

    // dau tu cong
    const tongDauTuValue = dauTuCongItems.reduce(
      (sum: number, item: any) => sum + item.nganSach,
      0,
    );
    setTongDauTuCong(tongDauTuValue);
    setDauTuCongList(dauTuCongItems);

    // cchc chuyen doi so mock
    setCchcChuyenDoiSoData(!cchcChuyenDoiSoMock ? null : {
      tongSoHoSo: cchcChuyenDoiSoMock.tongSoHoSo,
      tyLeDungHan: cchcChuyenDoiSoMock.tyLeDungHan,
      tyLeQuaHan: cchcChuyenDoiSoMock.tyLeQuaHan,
      vneidKichHoat: cchcChuyenDoiSoMock.vneidKichHoat,
      soHoaHoSo: cchcChuyenDoiSoMock.soHoaHoSo,
      dichVuMuc4: cchcChuyenDoiSoMock.dichVuMuc4,
      tyLeSoHoa: cchcChuyenDoiSoMock.tyLeSoHoa,
      phienCdsCongDong: cchcChuyenDoiSoMock.phienCdsCongDong,
      tongSoNopTrucTuyen: cchcChuyenDoiSoMock.tongSoNopTrucTuyen,
      tongSoNopTrucTiep: cchcChuyenDoiSoMock.tongSoNopTrucTiep,
      chiTieuKTXH: cchcChuyenDoiSoMock.chiTieuKTXH,
    });

    // phan anh kien nghi mock
    setPhanAnhKienNghiData(!phanAnhKienNghiMock ? null : {
      tongSoPhanAnh: phanAnhKienNghiMock.tongSoPhanAnh,
      daXuLy: phanAnhKienNghiMock.daXuLy,
      tyLe: phanAnhKienNghiMock.tyLe,
      danhGiaChung: phanAnhKienNghiMock.danhGiaChung,
      phanLoaiPhanAnhList: phanAnhKienNghiMock.phanLoaiPhanAnh.map((item: any, index: number) => ({
        loai: item.loai,
        soLuong: item.soLuong,
        color: phanLoaiColors[index % phanLoaiColors.length],
      })),
      phanLoaiPhanAnhOption: getPhanLoaiPhanAnhOption(phanAnhKienNghiMock.phanLoaiPhanAnh),
    });

    // khieu nai mock
    setKhieuNaiData(!khieuNaiMock ? null : {
      tong: khieuNaiMock.tong,
      dangXuLy: khieuNaiMock.dangXuLy,
      daXuLy: khieuNaiMock.daXuLy,
      thuocThamQuyen: khieuNaiMock.dangXuLy + khieuNaiMock.daXuLy,
      khongThuocThamQuyen: khieuNaiMock.khongThuocThamQuyen,
      dangXuLyTrongHan: khieuNaiMock.dangXuLyTrongHan,
      dangXuLyQuaHan: khieuNaiMock.dangXuLyQuaHan,
      daXuLyDungHan: khieuNaiMock.daXuLyDungHan,
      daXuLyQuaHan: khieuNaiMock.daXuLyQuaHan,
    });

    // hoc tap data
    setVanHoaXaHoiData(vanHoaXaHoiMock);

    setMoiTruongData({
      textHoDanDungNuocSach: "1354/1736",
      tyLeHoDanDungNuocSach: 78,
      textCoSoKiemTraMoiTruong: "48/48",
      tyLeCoSoKiemTraMoiTruong: 100,
      textRacThaiThuGom: "375/546",
      tyLeRacThaiThuGom: 68.7,
    });

    setMoiTruongOption(createMoiTruongOption(moiTruongItems));

  })() }, []);

  return {
    overviewData,
    thuNganSachOption,
    chiTietThuList,
    tongDauTuCong,
    dauTuCongList,
    cchcChuyenDoiSoData,
    phanAnhKienNghiData,
    khieuNaiData,
    vanHoaXaHoiData,
    moiTruongData,
    moiTruongOption,
  }
}

const createThuNganSachOption = (data: any) => {
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => Math.round((item.keHoach / 1_000_000_000) * 10) / 10);
  const yAxisDataThucHien = data.map((item: any) => Math.round((item.thucHien / 1_000_000_000) * 10) / 10);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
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
      max: 660,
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
  }
};

const getPhanLoaiPhanAnhOption = (data: any) => {
  const rem = getRootFontSizePx();
  const list = Array.isArray(data) ? data : [];
  const tongPhanLoai = list.reduce((sum: number, item: any) => sum + (item.soLuong ?? 0), 0);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
  const rotateLabels = windowWidth <= 430;
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    graphic: [
      {
        type: "text",
        left: rotateLabels ? "40%" : "44%",
        top: "43%",
        style: {
          text: String(tongPhanLoai),
          fontSize: 2 * rem,
          fontWeight: "bold",
          fill: "#111827",
          textAlign: "center",
        },
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["50%", "90%"],
        center: ["50%", "47%"],
        padAngle: 3,
        itemStyle: {  borderRadius: .5 * rem },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: list.map((item: any, index: number) => ({
          value: item.soLuong,
          name: item.loai,
          itemStyle: { color: phanLoaiColors[index % phanLoaiColors.length] },
        })),
      },
    ],
  }
}

const createMoiTruongOption = (data: any) => {
  console.log("🚀 ~ createMoiTruongOption ~ data:", data)
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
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
  }
};



// MOCK DATA
const chiTietThuItems = [
  { label: "Thu DN & Tổ chức", thucHien: 658_365_436_436, keHoach: 501_743_234_654, tyLe: 131.2, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Thu cá nhân kinh doanh", thucHien: 99_835_436_436, keHoach: 85_343_234_654, tyLe: 116.8, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Thuế TNCN", thucHien: 378_555_436_436, keHoach: 252_443_234_654, tyLe: 147.9, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Tiền sử dụng đất", thucHien: 48_075_436_436, keHoach: 144_543_234_654, tyLe: 33.2, status: "CHẬM", statusClass: "bg-red-50 text-red-700" },
  { label: "Phí, lệ phí khác", thucHien: 22_455_436_436, keHoach: 25_643_234_654, tyLe: 87.7, status: "THEO DÕI", statusClass: "bg-amber-50 text-amber-700" },
];

const dauTuCongItems = [
  {
    tenDuAn: "Cải tạo trụ sở Đảng uỷ – UBND",
    linhVuc: "Hành chính công",
    nganSach: 100_000_000_000,
    tienDo: 45,
    trangThai: "Đang thực hiện",
  },
  {
    tenDuAn: "Hệ thống camera + IOC Phường",
    linhVuc: "Công nghệ số",
    nganSach: 85_000_000_000,
    tienDo: 100,
    trangThai: "Hoàn thành",
  },
  {
    tenDuAn: "Nâng cấp, chỉnh trang đô thị",
    linhVuc: "Đô thị",
    nganSach: 80_000_000_000,
    tienDo: 15,
    trangThai: "Chuẩn bị",
  },
  {
    tenDuAn: "Nâng cấp đường, hẻm (đợt 2)",
    linhVuc: "Hạ tầng giao thông",
    nganSach: 60_000_000_000,
    tienDo: 65,
    trangThai: "Đang thực hiện",
  },
];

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
  chiTieuKTXH: [
    'Hộ gia đình văn hóa: 34.711/34.879 (99,5%)',
    'Khu phố văn hóa: 91/92 (98,9%)',
    'Thu gom rác: 100%'
  ],
};

const phanLoaiColors = ["#0ea5e9", "#38bdf8", "#1d4ed8", "#60a5fa", "#bfdbfe"];

const phanAnhKienNghiMock = {
  tongSoPhanAnh: 480,
  daXuLy: 463,
  tyLe: 96.5,
  phanLoaiPhanAnh: [
    {
      loai: 'Đô thị',
      soLuong: 190,
    },
    {
      loai: 'Môi trường',
      soLuong: 120,
    },
    {
      loai: 'ATTT',
      soLuong: 70,
    },
    {
      loai: 'Hạ tầng',
      soLuong: 50,
    },
    {
      loai: 'Khác',
      soLuong: 50,
    },
  ],
  danhGiaChung: 'Tỷ lệ xử lý phản ánh đạt 96,5%, cao hơn năm 2025 cùng kỳ (95,89%).',
};

const khieuNaiMock = {
  tong: 255,
  khongThuocThamQuyen: 32,
  dangXuLy: 4,
  dangXuLyTrongHan: 4,
  dangXuLyQuaHan: 0,
  daXuLy: 219,
  daXuLyDungHan: 219,
  daXuLyQuaHan: 0,
};

const vanHoaXaHoiMock = [
  {
    tieuChi: 'Tỷ lệ người dân tham gia bảo hiểm y tế',
    keHoach: 1000,
    thucTe: 911,
    tyLe: 91.07,
  },
  {
    tieuChi: 'Tỷ lệ lực lượng lao động trong độ tuổi tham gia bảo hiểm xã hội',
    keHoach: 1000,
    thucTe: 260,
    tyLe: 25.97,
  },
  {
    tieuChi: 'Tỷ lệ trường Mầm non đạt chuẩn Quốc gia',
    keHoach: 1000,
    thucTe: 833,
    tyLe: 83.33,
  },
  {
    tieuChi: 'Tỷ lệ trường Tiểu học đạt chuẩn Quốc gia',
    keHoach: 1000,
    thucTe: 667,
    tyLe: 66.67,
  },
  {
    tieuChi: 'Tỷ lệ trường Trung học cơ sở đạt chuẩn Quốc gia',
    keHoach: 1000,
    thucTe: 1000,
    tyLe: 100,
  },
  {
    tieuChi: 'Tỷ lệ trẻ em dưới 01 tuổi được tiêm chủng đầy đủ các loại vắc xin quy định',
    keHoach: 1000,
    thucTe: 250,
    tyLe: 25,
  },
  {
    tieuChi: 'Số lao động trên địa bàn được giới thiệu việc làm',
    keHoach: 1110,
    thucTe: 350,
    tyLe: 31.53,
  },
];

const moiTruongItems = [
  { label: "Thu gom rác theo quy định", thucHien: 1354, keHoach: 1736 },
  { label: "Tuyến, kênh thu gom", thucHien: 54, keHoach: 54 },
  { label: "Khu dân cư xanh sạch", thucHien: 34, keHoach: 44 },
  { label: "Phân loại nguồn", thucHien: 34, keHoach: 98 },
  { label: "Không vi phạm ra ngoài", thucHien: 4, keHoach: 4 },
];