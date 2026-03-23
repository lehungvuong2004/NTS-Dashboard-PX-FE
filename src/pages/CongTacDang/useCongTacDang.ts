import { useEffect, useRef, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useCongTacDang = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [congTacDangData, setCongTacDangData] = useState<any>(null);
  const [congTacDangPieOption, setCongTacDangPieOption] = useState<any>(null);
  const maxCongTacDangValueRef = useRef<number>(0);

  useEffect(() => {
    showLoading();
    setTimeout(() => hideLoading(), 2000)
    maxCongTacDangValueRef.current = congTacDangMockData.reduce((max: number, cur: any) => cur.value > max ? cur.value : max, 0);
    setCongTacDangData(congTacDangMockData.map((item: any) => ({ ...item, valuePercent: item.value / maxCongTacDangValueRef.current })));
    setCongTacDangPieOption(getCongTacDangPieOption(congTacDangMockData));
  }, []);

  return {
    congTacDangData,
    congTacDangPieOption,
    maxCongTacDangValue: maxCongTacDangValueRef.current,
  }
}

const getCongTacDangPieOption = (data: { value: number, name: string, color: string }[]) => {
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

const congTacDangMockData = [
  { value: 154, name: "Dưới 5 năm", color: "#3498DB" },
  { value: 143, name: "5-10 năm", color: "#A7D9F7" },
  { value: 227, name: "10-20 năm", color: "#7FE8B1" },
  { value: 170, name: "20-30 năm", color: "#D0EEF9" },
  { value: 101, name: "Trên 30 năm", color: "#50B788" },
];