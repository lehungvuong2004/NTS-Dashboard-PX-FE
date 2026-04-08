import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { getDashboardHanhChinhCong } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
import { useDataPeriodSelector } from "../../features/generral/generralHooks";

export const useHanhChinhCong = () => {
  const dataPeriod = useDataPeriodSelector();
  const [tthccList, setTthccList] = useState<any>([]);
  const [tthccOption, setTthccOption] = useState<any>(null);
  const [hoSoHanhChinhData, setHoSoHanhChinhData] = useState<any>(null);
  const [hoSoHanhChinhOption, setHoSoHanhChinhOption] = useState<any>(null);
  const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const response = await getDashboardHanhChinhCong(dataPeriod.type, dataPeriod.time);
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
    })();

    // cchc chuyen doi so mock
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
  }, [dataPeriod.type, dataPeriod.time]);

  return {
    cchcChuyenDoiSoData,
    tthccList,
    tthccOption,
    hoSoHanhChinhData,
    hoSoHanhChinhOption,
  };
};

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
  dungHan: 8307,
  quaHan: 11,
  chiTieuKTXH: ["Hộ gia đình văn hóa: 34.711/34.879 (99,5%)", "Khu phố văn hóa: 91/92 (98,9%)", "Thu gom rác: 100%"],
};
