import { useState } from "react";
import { useEffect } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanHoSoHanhChinh = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API
    setChartOption(createChartOption([
      { value: 225, name: "Online", color: "#2563eb" },
      { value: 116, name: "Trực tiếp", color: "#10b981" },
    ]));
  })() }, []);

  return { data, chartOption }
}

const createChartOption = (data: { value: number, name: string, color: string }[]) => {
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
        top: "40%",
        style: {
          text: String(mapingData.reduce((acc, item) => acc + item.value, 0)),
          fontSize: 1.5 * rem,
          fontWeight: "bold",
        },
      },
      {
        type: "text",
        left: "center",
        top: "54%",
        style: {
          text: "Hồ sơ tiếp nhận",
          fontSize: .8 * rem,
        },
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["60%", "90%"],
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
