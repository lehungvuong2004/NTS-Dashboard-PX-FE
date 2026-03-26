import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanThuNganSach = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API
    
    // lấy dữ liệu thu ngần sách
    setData(dataMock);
    setChartOption(createChartOption(dataMock));
  })() }, []);

  return { data, chartOption }
}

const createChartOption = (value: any[]) => {
  const rem = getRootFontSizePx();
  const data = value.map((item) => ({
    value: item.value,
    name: item.name,
    itemStyle: { color: item.color },
  }));
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    series: [
      {
        type: "pie",
        radius: ["30%", "80%"],
        center: ["50%", "55%"],
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        padAngle: 3,
        itemStyle: {
          borderRadius: .5 * rem
        },
        data,
      },
    ],
  }
}
const dataMock = [
  { value: 7.398, name: "Các khoản thu xã hưởng 100%", color: "#22d3ee" },
  { value: 28.157, name: "Các khoản thu phân chia theo tỷ lệ", color: "#3b82f6" },
  { value: 272.604, name: "Thu bổ sung cân đối", color: "#22d3ee" },
  { value: 256.624, name: "Thu bổ sung từ ngân sách để cải cách tiền lương", color: "#7c3aed" },
  { value: 188.540, name: "Thu bổ sung có mục tiêu", color: "#8b5cf6" },
];