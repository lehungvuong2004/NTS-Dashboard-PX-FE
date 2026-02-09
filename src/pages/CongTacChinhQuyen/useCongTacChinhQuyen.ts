import { useEffect, useState } from "react";
import { getRootFontSizePx, waitFor } from "../../utils";
import { useLoading } from "../../features/generral/generralHooks";

export const useCongTacChinhQuyen = () => {
  const { showLoading, hideLoading } = useLoading();

  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [anNinhTratTuData, setAnNinhTratTuData] = useState<any>(null);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);

  useEffect(() => { (async () => {
    showLoading();
    await waitFor(2000);

    // phan anh kien nghi mock
    setPhanAnhKienNghiData(!phanAnhKienNghiMock ? null : {
      tongSoPhanAnh: phanAnhKienNghiMock.tongSoPhanAnh,
      daXuLy: phanAnhKienNghiMock.daXuLy,
      tyLe: phanAnhKienNghiMock.tyLe,
      buoiTuyenTruyen: phanAnhKienNghiMock.buoiTuyenTruyen,
      baiVietTuyenTruyen: phanAnhKienNghiMock.baiVietTuyenTruyen,
      danhGiaChung: phanAnhKienNghiMock.danhGiaChung,
      phanLoaiPhanAnhList: phanAnhKienNghiMock.phanLoaiPhanAnh.map((item: any, index: number) => ({
        loai: item.loai,
        soLuong: item.soLuong,
        color: phanLoaiColors[index % phanLoaiColors.length],
      })),
      phanLoaiPhanAnhOption: getPhanLoaiPhanAnhOption(phanAnhKienNghiMock.phanLoaiPhanAnh),
    });

    // an ninh trat tu mock
    setAnNinhTratTuData(!anNinhTratTuMock ? null : {
      tongSoVuHinhSu: anNinhTratTuMock.tongSoVuHinhSu,
      tongSoTinBao: anNinhTratTuMock.tongSoTinBao,
      tongSoTinBaoDaXuLy: anNinhTratTuMock.tongSoTinBaoDaXuLy,
      tyLe: anNinhTratTuMock.tyLe,
      tongSoVaChamGT: anNinhTratTuMock.tongSoVaChamGT,
      tongSoChayNho: anNinhTratTuMock.tongSoChayNho,
      danhGiaChung: anNinhTratTuMock.danhGiaChung,
    });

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
    hideLoading();
  })() }, []);

  return {
    phanAnhKienNghiData,
    anNinhTratTuData,
    cchcChuyenDoiSoData,
  }
}

const getPhanLoaiPhanAnhOption = (data: any) => {
  const rem = getRootFontSizePx();
  const list = Array.isArray(data) ? data : [];
  const tongPhanLoai = list.reduce((sum: number, item: any) => sum + (item.soLuong ?? 0), 0);
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    graphic: [
      {
        type: "text",
        left: "40%",
        top: "44%",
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
        center: ["50%", "50%"],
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
  buoiTuyenTruyen: 12,
  baiVietTuyenTruyen: 38,
  danhGiaChung: 'Tỷ lệ xử lý phản ánh đạt 96,5%, cao hơn năm 2025 cùng kỳ (95,89%).',
};

const anNinhTratTuMock = {
  tongSoVuHinhSu: 0,
  tongSoTinBao: 12,
  tongSoTinBaoDaXuLy: 11,
  tyLe: 91.7,
  tongSoVaChamGT: 1,
  tongSoChayNho: 1,
  danhGiaChung: ['Không có vụ án hình sự nghiêm trọng', 'Tỷ lệ phạm pháp thấp (0,06/1000 dân)', '100% tin báo được tiếp nhận xử lý kịp thời'],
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
  chiTieuKTXH: [
    'Hộ gia đình văn hóa: 34.711/34.879 (99,5%)',
    'Khu phố văn hóa: 91/92 (98,9%)',
    'Thu gom rác: 100%'
  ],
};