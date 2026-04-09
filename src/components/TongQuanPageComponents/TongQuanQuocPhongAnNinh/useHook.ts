import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";
import { getDashboardTongQuanAnNinhChinhTri } from "../../../api/dashboardApi";
import { EDashboardQuocPhongAnNinh, EResponseStatus } from "../../../enums";

export const useTongQuanQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getDashboardTongQuanAnNinhChinhTri();
      if (response.status === EResponseStatus.SUCCESS) {
        setData(response.data);
        const dataOption = response.data
          .filter((item: any) => item.linhVuc !== EDashboardQuocPhongAnNinh.CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU && item.linhVuc !== EDashboardQuocPhongAnNinh.CHI_TIEU_XAY_DUNG_DAN_QUAN && item.linhVuc !== EDashboardQuocPhongAnNinh.TIN_BAO_TO_GIAC_DUOC_GIAI_QUYET)
          .map((item: any) => ({ value: item.soVu, name: item.tenLinhVuc }));
        setChartOption(createChartOption(dataOption));
      }
    }
    fetchData();
  }, []);

  return { data, chartOption }
}

const formatXAxisLabel = (value: string) => {
  const maxCharsPerLine = 12;
  const maxLines = 2;
  const ellipsis = "...";
  const words = value.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";
  let hasOverflow = false;

  for (const word of words) {
    if (word.length > maxCharsPerLine) {
      hasOverflow = true;
      if (currentLine) {
        lines.push(currentLine);
        currentLine = "";
      }

      for (let i = 0; i < word.length; i += maxCharsPerLine) {
        lines.push(word.slice(i, i + maxCharsPerLine));
      }
      continue;
    }

    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      currentLine = candidate;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  if (lines.length <= maxLines && !hasOverflow) {
    return lines.join("\n");
  }

  const visibleLines = lines.slice(0, maxLines);
  const lastLine = visibleLines[maxLines - 1] || "";
  const maxLastLineChars = Math.max(1, maxCharsPerLine - ellipsis.length);
  const shortenedLastLine = lastLine.slice(0, maxLastLineChars).trimEnd();
  visibleLines[maxLines - 1] = `${shortenedLastLine}${ellipsis}`;

  return visibleLines.join("\n");
};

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
        formatter: (value: string) => formatXAxisLabel(value),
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