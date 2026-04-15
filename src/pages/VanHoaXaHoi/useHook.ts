import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";

export const useVanHoaXaHoi = () => {
  const [danSoData, setDanSoData] = useState<any>(null);
  const [yTeData, setYTeData] = useState<any>(null);
  const [giaoDucData, setGiaoDucData] = useState<any>(null);

  useEffect(() => {
    const rem = getRootFontSizePx();

    const dso = danSoLaoDongMock;
    setDanSoData({
      danSoTrenDiaBan: { ...dso.danSoTrenDiaBan, option: createBarOption(dso.danSoTrenDiaBan.hienTai, dso.danSoTrenDiaBan.dinhMuc, "#FFC146", "#F7EFDE", rem) },
      tyLeTangDanSoTuNhien: { ...dso.tyLeTangDanSoTuNhien, option: createBarOption(dso.tyLeTangDanSoTuNhien.hienTai, dso.tyLeTangDanSoTuNhien.dinhMuc, "#FFC146", "#F7EFDE", rem) },
      tyLeLaoDongDaQuaDaoTao: { ...dso.tyLeLaoDongDaQuaDaoTao, option: createBarOption(dso.tyLeLaoDongDaQuaDaoTao.hienTai, dso.tyLeLaoDongDaQuaDaoTao.dinhMuc, "#1FAF86", "#C6E5DC", rem) },
      tyLeThamGiaBHXH: { ...dso.tyLeThamGiaBHXH, option: createBarOption(dso.tyLeThamGiaBHXH.hienTai, dso.tyLeThamGiaBHXH.dinhMuc, "#1FAF86", "#C6E5DC", rem) },
      tyLeThamGiaBHTN: { ...dso.tyLeThamGiaBHTN, option: createBarOption(dso.tyLeThamGiaBHTN.hienTai, dso.tyLeThamGiaBHTN.dinhMuc, "#1FAF86", "#C6E5DC", rem) },
    });

    const yte = yTeMock;
    setYTeData({
      canNangTheoTuoi: { ...yte.canNangTheoTuoi, option: createBarOption(yte.canNangTheoTuoi.hienTai, yte.canNangTheoTuoi.dinhMuc, "#1677FF", "#E6F4FF", rem) },
      chieuCaoTheoTuoi: { ...yte.chieuCaoTheoTuoi, option: createBarOption(yte.chieuCaoTheoTuoi.hienTai, yte.chieuCaoTheoTuoi.dinhMuc, "#1677FF", "#E6F4FF", rem) },
      tietchiQuocGiaYTe: { ...yte.tietchiQuocGiaYTe, option: createBarOption(yte.tietchiQuocGiaYTe.hienTai, yte.tietchiQuocGiaYTe.dinhMuc, "#205AB7", "#E6F4FF", rem) },
      thamGiaBHYT: { ...yte.thamGiaBHYT, option: createBarOption(yte.thamGiaBHYT.hienTai, yte.thamGiaBHYT.dinhMuc, "#56AAE5", "#E6F4FF", rem) },
      hoSoSucKhoe: { ...yte.hoSoSucKhoe, option: createBarOption(yte.hoSoSucKhoe.hienTai, yte.hoSoSucKhoe.dinhMuc, "#FFC146", "#F7EFDE", rem) },
      hienMau: { ...yte.hienMau, option: createBarOption(yte.hienMau.hienTai, yte.hienMau.dinhMuc, "#EC6F49", "#FDEEE9", rem) },
    });

    setGiaoDucData({ option: createGiaoDucOption(giaoDucMock, rem) });
  }, []);

  return { danSoData, yTeData, giaoDucData };
};

const createBarOption = (hienTai: number, dinhMuc: number, color: string, bgColor: string, rem: number) => {
  const percent = Math.min((hienTai / dinhMuc) * 100, 100);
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
        itemStyle: { color: color, borderRadius: [0, radius, radius, 0] },
        z: 2,
      },
    ],
  };
};

const createGiaoDucOption = (data: any, rem: number) => {
  const colors = ["#1677FF", "#1FAF86", "#FFC146", "#EC6F49"];
  const isMobile = window.innerWidth < 768;
  return {
    color: colors,
    textStyle: {
      fontFamily: "Inter, sans-serif",
    },
    legend: {
      top: 0,
      left: 0,
      icon: "circle",
      itemGap: 2 * rem,
      textStyle: { fontSize: 1.1 * rem, fontFamily: "Inter" },
      data: ["Nhà trẻ", "Mẫu giáo", "Tiểu học", "Trung học cơ sở"],
    },
    grid: {
      top: 8 * rem,
      right: 1.5 * rem,
      bottom: 4 * rem,
      left: 0,
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: data.categories,
      // responsive
      axisLabel: {
        interval: (index: number) => {
          if (window.innerWidth < 768) {
            return index % 2 === 0;
          }
          return true;
        },
        fontSize: 0.9 * rem,
        fontFamily: "Inter",
        align: "center",
        verticalAlign: "top",
        width: 8 * rem,
        overflow: "break",
        margin: 2 * rem,
        color: "#64748b",
      },
      axisLine: {
        show: true,
        lineStyle: { color: "#cbd5e1" },
      },
      axisTick: {
        show: false,
        alignWithLabel: true,
      },
      splitLine: {
        show: false,
        lineStyle: {
          type: [4, 4],
          color: "#cbd5e1",
          width: 1,
        },
      },
    },
    yAxis: {
      type: "value",
      max: 150,
      axisLabel: {
        fontSize: 0.9 * rem,
        fontFamily: "Inter",
        color: "#94a3b8",
      },
      axisLine: { show: false },
      splitLine: {
        show: true,
        lineStyle: {
          type: "dashed",
          color: "#e2e8f0",
        },
      },
    },
    series: [
      ...["nhaTre", "mauGiao", "tieuHoc", "thcs"].map((key, index) => ({
        name: ["Nhà trẻ", "Mẫu giáo", "Tiểu học", "Trung học cơ sở"][index],
        type: "bar",
        barWidth: 2.5 * rem,
        barGap: "15%",
        barCategoryGap: "40%",
        itemStyle: {
          borderRadius: [0.3 * rem, 0.3 * rem, 0, 0],
        },
        data: data.seriesData[key],
      })),
      {
        name: "Chỉ số chung",
        type: "line",
        smooth: false,
        symbol: "circle",
        symbolSize: 0.8 * rem,
        z: 10,
        lineStyle: {
          width: 0.1 * rem,
          color: "#3B82F6",
        },
        itemStyle: {
          color: "#fff",
          borderColor: "#3B82F6",
          borderWidth: 0.2 * rem,
        },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
          fontSize: 0.9 * rem,
          fontWeight: "bold",
          fontFamily: "Inter",
          color: "#334155",
        },
        data: data.lineData,
      },
    ],
  };
};
const danSoLaoDongMock = {
  danSoTrenDiaBan: { hienTai: 26730, dinhMuc: 26160 },
  tyLeTangDanSoTuNhien: { hienTai: 10.5, dinhMuc: 10.5 },
  tyLeLaoDongDaQuaDaoTao: { hienTai: 100, dinhMuc: 100 },
  tyLeThamGiaBHXH: { hienTai: 23.23, dinhMuc: 35.98 },
  tyLeThamGiaBHTN: { hienTai: 22.3, dinhMuc: 34.27 },
};

const yTeMock = {
  canNangTheoTuoi: { hienTai: 100, dinhMuc: 95.56 },
  chieuCaoTheoTuoi: { hienTai: 100, dinhMuc: 95.56 },
  tietchiQuocGiaYTe: { hienTai: 100, dinhMuc: 100 },
  thamGiaBHYT: { hienTai: 96.64, dinhMuc: 96.27 },
  hoSoSucKhoe: { hienTai: 96, dinhMuc: 96 },
  hienMau: { hienTai: 734, dinhMuc: 710 },
};

const giaoDucMock = {
  categories: [
    "Tỷ lệ huy động",
    "Tỷ lệ học sinh đi học phổ thông",
    "Tỷ lệ trường các cấp đạt chuẩn quốc gia",
    "Tỷ lệ phòng học kiên cố",
    "Số học sinh phổ thông bình quân lớp",
    "Số học sinh phổ thông bình quân giáo viên",
  ],
  seriesData: {
    nhaTre: [38, 0, 0, 0, 0, 0],
    mauGiao: [92, 0, 88, 98, 0, 0],
    tieuHoc: [0, 99, 68, 98, 35, 28],
    thcs: [0, 100, 99, 98, 38, 20],
  },
  lineData: [91.2, 131.2, 99.2, 131.2, 39.89, 36.8],
};
