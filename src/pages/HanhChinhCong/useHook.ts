import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";

export const useHanhChinhCong = () => {
  const [tthccList, setTthccList] = useState<any>([]);
  const [tthccOption, setTthccOption] = useState<any>(null);
  const [hoSoHanhChinhData, setHoSoHanhChinhData] = useState<any>(null);
  const [hoSoHanhChinhOption, setHoSoHanhChinhOption] = useState<any>(null);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);
  useEffect(() => {
    const tthccItems = [
      { loai: "TTHC cung cấp DVC trực tuyến toàn trình", soLuong: 70 },
      { loai: "TTHC cung cấp DVC trực tuyến một phần", soLuong: 206 },
      { loai: "TTHC cung cấp DVC chưa cung cấp trực tuyến", soLuong: 0 },
      { loai: "TTHC phải ban hành quy trình nội bộ", soLuong: 0 },
      { loai: "Số hoá tài liệu", soLuong: 110 },
    ];
    setTthccList(tthccItems);
    setTthccOption(createTTHCCOption(tthccItems.map((item) => ({ value: item.soLuong, name: item.loai }))));

    setHoSoHanhChinhData({
      dangXuLy: 65,
      daXuLy: 48,
    });
    setHoSoHanhChinhOption(createHoSoHanhChinhOption([
      { value: 65, name: "Đang giải quyết", color: "#2563eb" },
      { value: 48, name: "Đã giải quyết", color: "#10b981" },
    ]));

    // cchc chuyen doi so mock
    setCchcChuyenDoiSoData(!cchcChuyenDoiSoMock ? null : {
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
    });
  }, []);
  return {
    cchcChuyenDoiSoData,
    tthccList,
    tthccOption,
    hoSoHanhChinhData,
    hoSoHanhChinhOption,
  }
}

const createTTHCCOption = (data: { value: number, name: string }[]) => {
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
          borderRadius: .5 * rem,
        },
      },
    ],
  };
}

const createHoSoHanhChinhOption = (data: { value: number, name: string, color: string }[]) => {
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
          borderRadius: .5 * rem
        },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: mapingData,
      },
    ],
  };
}

const cchcChuyenDoiSoMock = {
  tongSoHoSo: 65,
  tyLeDungHan: 70.38,
  tyLeQuaHan: 0,
  tongSoXuLyDungHan: 45,
  tongSoXuLyQuaHan: 0,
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