import ReactECharts from "echarts-for-react";
import { getRootFontSizePx } from "../../utils";

interface DataItem {
  value: number;
  name?: string;
}

interface ProgressPercentCycleProps {
  data: DataItem[];
  colors?: string[];
  totalText?: string | number;
  height?: number | string;
}

export default function ProgressPercentCycle({
  data,
  colors,
  totalText,
  height = 240,
}: ProgressPercentCycleProps) {
  const rem = getRootFontSizePx();
  // map lại data và gán màu
  const mappedData = data.map((item, idx) => ({
    ...item,
    itemStyle: colors && colors[idx] ? { color: colors[idx] } : undefined,
  }));

  const option = {
    tooltip: {
      trigger: "item",
      formatter: "{b}: {c} ({d}%)",
    },

    graphic: [
      {
        type: "text",
        left: "center",
        top: "42%",
        style: {
          text: totalText?.toString() || "",
          fontSize: 1.9 * rem,
          fontWeight: 700,
          fill: "#111827",
        },
      },
    ],

    series: [
      {
        type: "pie",
        radius: ["58%", "82%"],
        center: ["50%", "50%"],
        padAngle: 3,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 4,
        },
        label: { show: false },
        labelLine: { show: false },
        data: mappedData,
      },
    ],
  };

  return (
    <div
      className="w-full flex items-center justify-center"
      style={{ height }}
    >
      <ReactECharts
        option={option}
        style={{ height: "100%", width: "100%" }}
        opts={{ renderer: "svg" }}
      />
    </div>
  );
}