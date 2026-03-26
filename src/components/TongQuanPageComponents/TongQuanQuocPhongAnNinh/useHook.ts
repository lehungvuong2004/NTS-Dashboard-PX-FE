import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API

    setChartOption(createChartOption([
      {
        value: 2,
        name: "An ninh\nchính trị",
      },
      {
        value: 3,
        name: "Đấu tranh\nphòng",
      },
      {
        value: 2,
        name: "Tội phạm\nKT&MT",
      },
      {
        value: 5,
        name: "Tội phạm\nma tuý",
      },
      {
        value: 1,
        name: "Tình hình\ncháy nổ",
      },
      {
        value: 7,
        name: "Tình hình\nTTATGT",
      },
    ]));
  })() }, []);

  return { data, chartOption }
}

const createChartOption = (data: { value: number, name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    xAxis: {
      type: "category",
      data: data.map((item) => item.name),
      axisTick: { alignWithLabel: true },
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisLabel: {
        color: "#4b5563",
        fontSize: rem,
        interval: 0,
        lineHeight: 1.2 * rem,
      },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 10,
      splitNumber: 5,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#9ca3af", fontSize: rem },
      splitLine: { lineStyle: { color: "#e5e7eb" } },
    },
    series: [
      {
        type: "bar",
        data: data.map((item) => item.value),
        barWidth: 2.5 * rem,
        itemStyle: {
          color: "#14b8a6",
          borderRadius: [.5 * rem, .5 * rem, 0, 0],
        },
      },
    ],
  };
}