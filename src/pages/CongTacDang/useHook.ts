import { useEffect, useState } from "react";
import { getDashboardCongTacDang } from "../../api/dashboardApi";
import { EResponseStatus, EDashboardNhomDuLieuCongTacDang } from "../../enums";
import { GOVERNMENT_STYLE_COOL_PALETTE } from "../../constants";
import { getRootFontSizePx } from "../../utils";
// import { useDataPeriodSelector } from "../../features/generral/generralHooks";

export const useCongTacDang = () => {
  // const dataPeriod = useDataPeriodSelector();
  const rem = getRootFontSizePx();
  const [data, setData] = useState<any>(null);
  const [donutOption, setDonutOption] = useState<any>(null);
  const [bienDongOption, setBienDongOption] = useState<any>(null);
  const [coCauTuoiOption, setCoCauTuoiOption] = useState<any>(null);
  const [nguonPhatTrienOption, setNguonPhatTrienOption] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const response = await getDashboardCongTacDang(3, '01/2026');
      if (response.status === EResponseStatus.SUCCESS) {
        const raw = response.data;
        const coCauList: any[] = [];
        const nguonList: any[] = [];
        raw.chiTietCongTacDang.forEach((item: any, index: number) => {
          const formatted = {
            name: item.chiTieu,
            value: item.giaTri,
            color: GOVERNMENT_STYLE_COOL_PALETTE[index % GOVERNMENT_STYLE_COOL_PALETTE.length],
          };
          if (item.nhomDuLieu === EDashboardNhomDuLieuCongTacDang.CO_CAU_TUOI) 
            coCauList.push(formatted);
          if (item.nhomDuLieu === EDashboardNhomDuLieuCongTacDang.NGUOI_PHAT_TRIEN) 
            nguonList.push(formatted);
        });

        const nguonBoiDuong = nguonList.reduce((acc: number, item: any) => acc + item.value, 0);
        const tongGiam = (raw.soLuongXinRa || 0) + (raw.soLuongXoaTen || 0) + (raw.soLuongKhaiTru || 0) + (raw.soLuongChuyenDi || 0);
        const tyLeDaKetNap = raw.chiTieuKetNap > 0 ? (raw.soLuongDaKetNap / raw.chiTieuKetNap) * 100 : 0;

        setData({
          ...raw,
          tyLeDaKetNap,
          tongGiam,
          nguonBoiDuong, 
          danhGia: {
            hieuQua: "96,5%",
            xayDung: "35,35%",
            caiCach: "99,3%",
          },
        });

        setDonutOption(createDonutOption(coCauList, raw.tongSoDangVien, rem));
        setBienDongOption(createBienDongOption(raw, rem)); 
        setCoCauTuoiOption(createCoCauBarOption(coCauList, rem));
        setNguonPhatTrienOption(createNguonPhatTrienBarOption(nguonList, rem));
      }
    })();
  }, [rem]);

  return { data, donutOption, bienDongOption, coCauTuoiOption, nguonPhatTrienOption };
};

const createDonutOption = (list: any[], total: number, rem: number) => ({
  tooltip: { trigger: "item" },
  legend: {
    orient: "vertical",
    right: "5%",
    top: "center",
    itemGap: .83 * rem,
    textStyle: { fontSize: 1 * rem },
  },
  series: [
    {
      type: "pie",
      radius: ["55%", "90%"],
      center: ["35%", "50%"],
      padAngle: 0.167 * rem,
      itemStyle: { borderRadius: .5 * rem },
      label: { show: false },
      data: list.map((i) => ({
        value: i.value,
        name: `${i.name}: ${i.value}`,
        itemStyle: { color: i.color },
      })),
    },
  ],
  graphic: {
    type: "text",
    left: "33%",
    top: "center",
    style: {
      text: `${total}`,
      textAlign: "center",
      fill: "#334155",
      fontWeight: "bold",
      fontSize: 1.25 * rem,
    },
  },
});

// /thiếu khai báo rem
const createBienDongOption = (raw: any, rem: number) => ({

  grid: { 
    top: 20, 
    bottom: 40, 
    left: 40,
    right: 20 
  },
  xAxis: {
    type: "category",
    data: [
      "Kết nạp mới", 
      "Xin ra Đảng", 
      "Xóa tên", 
      "Khai trừ", 
      "Chuyển đến", 
      "Chuyển đi"
    ],
    axisLabel: { fontSize: 1 * rem },
  },
  yAxis: { 
    type: "value", 
    splitLine: { lineStyle: { type: "dashed" } } 
  },
  series: [
    {
      type: "bar",
      barWidth: 2.92 * rem,
      data: [
        { value: raw.soLuongDaKetNap, itemStyle: { color: "#10b981", borderRadius: [4, 4, 0, 0] } },
        { value: -raw.soLuongXinRa, itemStyle: { color: "#ef4444", borderRadius: [0, 0, 4, 4] } },
        { value: -raw.soLuongXoaTen, itemStyle: { color: "#ef4444", borderRadius: [0, 0, 4, 4] } },
        { value: -raw.soLuongKhaiTru, itemStyle: { color: "#ef4444", borderRadius: [0, 0, 4, 4] } },
        { value: raw.soLuongChuyenDen, itemStyle: { color: "#10b981", borderRadius: [4, 4, 0, 0] } },
        { value: -raw.soLuongChuyenDi, itemStyle: { color: "#ef4444", borderRadius: [0, 0, 4, 4] } },
      ],
    },
  ],
});

const createCoCauBarOption = (list: any[], rem: number) => ({
  grid: { 
    top: 20, 
    bottom: 30, 
    left: 40, 
    right: 20 
  },
  xAxis: { 
    type: "category", 
    data: list.map((i) => i.name), 
    axisLabel: { fontSize: 1 * rem } 
    
  },
  yAxis: { type: "value" , splitLine: { lineStyle: { type: "dashed" } } },
  series: [
    {
      type: "bar",
      barWidth: 2.92 * rem,
      data: list.map((i) => ({ 
        value: i.value, 
        itemStyle: { color: "#f59e0b", 
          borderRadius: [4, 4, 0, 0] 
        } 
      })),
    },
  ],
});

const createNguonPhatTrienBarOption = (list: any[], rem: number) => ({
  grid: { 
    top: 10, 
    bottom: 20, 
    left: 130, 
    right: 40 
  },
  xAxis: { type: "value" , splitLine: { lineStyle: { type: "dashed" } }},
  yAxis: { type: "category", 
    data: list.map((i) => i.name).reverse(), 
    axisLabel: { fontSize: 1 * rem } 
  },
  series: [
    {
      type: "bar",
      barWidth: 2.1 * rem,
      data: list.map((i) => i.value).reverse(),
      itemStyle: { 
        color: "#3b82f6", 
        borderRadius: [0, 4, 4, 0] 
      },
      label: { 
        show: true, 
        position: "right", 
        fontSize: 1 * rem
      },
    },
  ],
});
