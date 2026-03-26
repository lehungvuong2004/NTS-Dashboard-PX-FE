import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanDauTuCong = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API
    
    // lấy dữ liệu kinh tế - xã hội
    setChartOption(createChartOption([
      {
        value: 1,
        name: "Đang thực hiện",
        color: "#22d3ee",
      },
      {
        value: 2,
        name: "Đang nghiệm thu",
        color: "#3b82f6",
      },
      {
        value: 1,
        name: "Đang thẩm định",
        color: "#8b5cf6",
      },
      {
        value: 8,
        name: "Đang lập trình duyệt dự án",
        color: "#7c3aed",
      },
    ]));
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