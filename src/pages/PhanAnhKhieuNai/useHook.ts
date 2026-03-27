import { useEffect, useState } from "react";
import {   getRootFontSizePx, waitFor } from "../../utils";
// import { useLoadingActions } from "../../features/generral/generralHooks";
import { useLoadingActions } from "../../features/generral/generralHooks";
export const usePhanAnhKhieuNai = () => {
   const { showLoading, hideLoading } = useLoadingActions();
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [khieuNaiData, setKhieuNaiData] = useState<any>(null);
   // phan anh kien nghi mock
    useEffect(() => { (async () => {
       showLoading();
       await waitFor(2000);
       hideLoading();
       // cchc chuyen doi so mock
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
     })() }, []);
   

  return {
    phanAnhKienNghiData,
    khieuNaiData,
  }
}
const phanLoaiColors = ["#0ea5e9", "#38bdf8", "#1d4ed8", "#60a5fa", "#bfdbfe"];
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