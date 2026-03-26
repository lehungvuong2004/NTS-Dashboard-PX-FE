import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";

export const useTongQuanPhanAnhKienNghi = () => {
  const [data, setData] = useState<any>(null);
  const [phanAnhChartOption, setPhanAnhChartOption] = useState<any>(null);
  const [phanAnhTreHanChartOption, setPhanAnhTreHanChartOption] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API
    
    setPhanAnhChartOption(createPhanAnhChartOption([
      { value: 111, name: "Đã xử lý", color: "#14b8a6" },
      { value: 8, name: "Đang xử lý", color: "#a7f3d0" },
    ]));
    setPhanAnhTreHanChartOption(createPhanAnhTreHanChartOption([
      { value: 1, name: "VP. HĐND và UBND" },
      { value: 3, name: "Phòng kinh tế" },
      { value: 5, name: "Phòng Văn hoá - Xã hội" },
      { value: 1, name: "TT Phục vụ Hành chính công" },
    ]));
  })() }, []);

  return { data, phanAnhChartOption, phanAnhTreHanChartOption }
}

const createPhanAnhChartOption = (data: { value: number, name: string, color: string }[]) => {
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
        top: "41%",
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
          text: "Tổng phản ánh",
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

const createPhanAnhTreHanChartOption = (data: { value: number, name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    xAxis: {
      type: "value",
      min: 0,
      max: 5,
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
          borderRadius: .5 * rem,
        },
      },
    ],
  };
}