import ReactECharts from "echarts-for-react";
import { getRootFontSizePx } from "../../utils";

interface ProgressPercentCycleProps {
  max: number;
  value: number;
  unit?: string;
  color: string;
  remainColor?: string;
}

function formatPercentText(percent: number): string {
  if (Number.isInteger(percent)) return String(percent);
  return percent.toLocaleString("vi-VN", { maximumFractionDigits: 2 });
}

export default function ProgressPercentCycle({ max, value, unit, color }: ProgressPercentCycleProps) {
  const rem = getRootFontSizePx();
  const safeMax = max > 0 ? max : 0;
  const clampedValue = safeMax > 0 ? Math.min(Math.max(value, 0), safeMax) : Math.max(value, 0);
  const percent = safeMax > 0 ? (clampedValue / safeMax) * 100 : 0;
  const remain = safeMax > 0 ? safeMax - clampedValue : 0;
  const displayText = `${formatPercentText(percent)}%`;

  const chartData = [
    { value: clampedValue, name: "Đạt được", itemStyle: { color } },
    { value: remain, name: "Còn lại", itemStyle: { color: "#ededed" }, emphasis: { itemStyle: { color: "#f5f5f5" }} },
  ];

  const option = {
    tooltip: {
      trigger: "item",
      formatter: `{b}: {c} ${unit ?? ""} ({d}%)`,
    },

    graphic: [
      {
        type: "text",
        left: "center",
        top: "center",
        style: {
          text: displayText,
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
          borderColor: "#ffffff",
          borderWidth: 4,
        },
        label: { show: false },
        labelLine: { show: false },
        data: chartData,
      },
    ],
  };

  return (
    <div
      className="w-full flex items-center justify-center h-80"
    >
      <ReactECharts
        option={option}
        style={{ height: "100%", width: "100%" }}
        opts={{ renderer: "svg" }}
      />
    </div>
  );
}
