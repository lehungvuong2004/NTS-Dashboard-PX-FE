import { useDataPeriodSelector, useLoadingActions } from "../../features/generral/generralHooks";
import { useEffect, useState } from "react";
import { getDashboardVanHoaXaHoi } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";

export const useVanHoaXaHoi = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const dataPeriod = useDataPeriodSelector();
  const [moiTruongData, setMoiTruongData] = useState<any>(null);
  const [moiTruongOption, setMoiTruongOption] = useState<any>(null);
  const [vanHoaXaHoiData, setVanHoaXaHoiData] = useState<any>(null);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);

  useEffect(() => {
    (async () => {
      showLoading();
      const response = await getDashboardVanHoaXaHoi(dataPeriod.type, dataPeriod.time);
      if (response.status === EResponseStatus.SUCCESS) {
        setVanHoaXaHoiData(response.data.van_hoa_xa_hoi);
      }
      hideLoading();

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
    })()
  }, [dataPeriod.type, dataPeriod.time]);

  return {
    vanHoaXaHoiData,
    moiTruongData,
    moiTruongOption,
    cchcChuyenDoiSoData,
  }
}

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