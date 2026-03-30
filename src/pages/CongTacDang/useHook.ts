import { useEffect, useRef, useState } from "react";
import { getRootFontSizePx, roundNumber } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardCongTacDang } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
import { GOVERNMENT_STYLE_COOL_PALETTE } from "../../constants";
import { EDashboardNhomDuLieuCongTacDang, EDashboardCauTuoiDang } from "../../enums";

export const useCongTacDang = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [data, setData] = useState<any>(null);
  const [nguonPhatTrienOption, setNguonPhatTrienOption] = useState<any>(null);
  const [coCauTuoiDangData, setCoCauTuoiDangData] = useState<any>([]);
  const [coCauTuoiDangOption, setCoCauTuoiDangOption] = useState<any>(null);
  const maxCoCauTuoiDangValueRef = useRef<number>(0);

  useEffect(() => { (async () => {
    showLoading();
    const response = await getDashboardCongTacDang();
    if (response.status === EResponseStatus.SUCCESS) {
      const nguonPhatTrienList: any[] = [];
      const coCauTuoiDangList: any[] = [];
      response.data.chiTietCongTacDang.forEach((item: any, index: number) => {
        if (item.nhomDuLieu === EDashboardNhomDuLieuCongTacDang.NGUOI_PHAT_TRIEN) {
          nguonPhatTrienList.push({
            name: item.chiTieu,
            value: item.giaTri,
            color: GOVERNMENT_STYLE_COOL_PALETTE[index % GOVERNMENT_STYLE_COOL_PALETTE.length],
          });
        } else if (item.nhomDuLieu === EDashboardNhomDuLieuCongTacDang.CO_CAU_TUOI) {
          coCauTuoiDangList.push({
            code: item.maChiTieu,
            name: item.chiTieu,
            value: item.giaTri,
            color: GOVERNMENT_STYLE_COOL_PALETTE[index % GOVERNMENT_STYLE_COOL_PALETTE.length],
          });
        }
      });
      setNguonPhatTrienOption(createNguonPhatTrienOption(nguonPhatTrienList));
      const coCauTuoiDangMaxValue = coCauTuoiDangList.reduce((max: number, cur: any) => cur.value > max ? cur.value : max, 0);
      setCoCauTuoiDangOption(createCoCauTuoiDangOption(coCauTuoiDangList));
      setCoCauTuoiDangData(coCauTuoiDangList.map((item: any) => ({ ...item, valuePercent: item.value / coCauTuoiDangMaxValue })));
      maxCoCauTuoiDangValueRef.current = coCauTuoiDangMaxValue;

      const tyLeDaKetNap = response.data.soLuongDaKetNap / response.data.chiTieuKetNap * 100;
      const nguonBoiDuong = nguonPhatTrienList.reduce((acc: number, item: any) => acc + item.value, 0);
      const soLuongGiam = response.data.soLuongXinRa + response.data.soLuongXoaTen + response.data.soLuongKhaiTru + response.data.soLuongChuyenDi;
      const tyLeDuoi10Nam = coCauTuoiDangList
        .filter((item: any) => item.code === EDashboardCauTuoiDang.DUOI_5_NAM || item.code === EDashboardCauTuoiDang.TU_10_DEN_20_NAM)
        .reduce((acc: number, item: any) => acc + item.value, 0) / response.data.tongSoDangVien * 100;
      const tyLeTu10Den20Nam = coCauTuoiDangList
        .filter((item: any) => item.code === EDashboardCauTuoiDang.TU_10_DEN_20_NAM)
        .reduce((acc: number, item: any) => acc + item.value, 0) / response.data.tongSoDangVien * 100;
      const tyLeTren20Nam = coCauTuoiDangList
        .filter((item: any) => item.code === EDashboardCauTuoiDang.TU_20_DEN_30_NAM || item.code === EDashboardCauTuoiDang.TREN_30_NAM)
        .reduce((acc: number, item: any) => acc + item.value, 0) / response.data.tongSoDangVien * 100;
      setData({ ...response.data, tyLeDaKetNap, nguonBoiDuong, soLuongGiam, tyLeDuoi10Nam: roundNumber(tyLeDuoi10Nam, 2), tyLeTu10Den20Nam: roundNumber(tyLeTu10Den20Nam, 2), tyLeTren20Nam: roundNumber(tyLeTren20Nam, 2) });
    }
    hideLoading();
  })() }, []);
  
  return {
    data,
    nguonPhatTrienOption,
    coCauTuoiDangData,
    coCauTuoiDangOption,
    maxCoCauTuoiDangValue: maxCoCauTuoiDangValueRef.current,
  }
}

const createCoCauTuoiDangOption = (data: { value: number, name: string, color: string }[]) => {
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
        radius: ["30%", "90%"],
        center: ["50%", "50%"],
        padAngle: 3,
        itemStyle: { borderRadius: .5 * rem },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: mapingData,
      },
    ],
  }
}

const createNguonPhatTrienOption = (data: { value: number, name: string, color: string }[]) => {
  const rem = getRootFontSizePx();
  const mapingData = data.map((item) => ({
    value: item.value,
    name: item.name,
    itemStyle: { color: item.color },
  }));
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    graphic: [
      {
        type: "text",
        left: "center",
        top: "47%",
        style: {
          text: data.reduce((acc, item) => acc + item.value, 0),
          fontSize: 24,
          fontWeight: "bold",
          fill: "#1f2937",
        },
      },
    ],
    series: [
      {
        name: "Nguồn phát triển Đảng viên",
        type: "pie",
        // roseType: "area",
        radius: [50, 100],
        center: ['50%', '50%'],
        padAngle: 3,
        itemStyle: { borderRadius: .5 * rem },
        label: {
          show: true,
          formatter: "{b}\n{c} hồ sơ ({d}%)", // {b}=name, {c}=value, {d}=%
          fontSize: 12,
          color: "#374151",
        },
        labelLine: {
          show: true,
          length: 50,      // đoạn trong (tính từ mép pie)
          length2: 8,      // đoạn ngoài (tới label)
          smooth: false,   // true nếu muốn đường cong
          lineStyle: {
            // color: "#9ca3af",
            width: 1.5,
          },
        },
        data: mapingData,
      },
    ],
  }
}