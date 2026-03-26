import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanChiNganSach = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API

    setChartOption(createChartOption(chiNganSachMock));
    setData(chiNganSachMock);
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

const chiNganSachMock = [
  { value: 950, name: "Chi đầu tư phát triển", color: "#22d3ee" },
  { value: 286.165, name: "Tổng chi cân đối NSĐP", color: "#3b82f6" },
  { value: 187.590, name: "Chi các chương trình mục tiêu", color: "#22d3ee" },
  { value: 256.624, name: "Chi bổ sung từ ngân sách để cải cách tiền lương", color: "#7c3aed" },
  { value: 21.994, name: "Dự phòng", color: "#8b5cf6" },
];