import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useHome = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [chiNganSachOption, setChiNganSachOption] = useState<any>(null);
  const [chiNganSachData, setChiNganSachData] = useState<any>(null);
  const [hoSoHanhChinhOption, setHoSoHanhChinhOption] = useState<any>(null);
  const [phanAnhOption, setPhanAnhOption] = useState<any>(null);
  const [phanAnhTreHanOption, setPhanAnhTreHanOption] = useState<any>(null);

  useEffect(() => {
    showLoading();
    setTimeout(() => hideLoading(), 2000)
    
    // lấy dữ liệu thu ngần sách
    setChiNganSachOption(getChiNganSachOption(chiNganSachMock));
    setChiNganSachData(chiNganSachMock);

    // lấy dữ liệu hồ sơ hành chính
    setHoSoHanhChinhOption(getHoSoHanhChinhOption([
      { value: 225, name: "Online", color: "#2563eb" },
      { value: 116, name: "Trực tiếp", color: "#10b981" },
    ]));

    // lấy dữ liệu phản ánh
    setPhanAnhOption(getPhanAnhOption([
      { value: 111, name: "Đã xử lý", color: "#14b8a6" },
      { value: 8, name: "Đang xử lý", color: "#a7f3d0" },
    ]));

    // lấy dữ liệu phản ánh tế hành
    setPhanAnhTreHanOption(getPhanAnhTreHanOption([
      { value: 1, name: "VP. HĐND và UBND" },
      { value: 3, name: "Phòng kinh tế" },
      { value: 5, name: "Phòng Văn hoá - Xã hội" },
      { value: 1, name: "TT Phục vụ Hành chính công" },
    ]));
  }, []);

  return {
    chiNganSachOption,
    chiNganSachData,
    hoSoHanhChinhOption,
    phanAnhOption,
    phanAnhTreHanOption,
  }
}

const getHoSoHanhChinhOption = (data: { value: number, name: string, color: string }[]) => {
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

const getPhanAnhOption = (data: { value: number, name: string, color: string }[]) => {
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

const getPhanAnhTreHanOption = (data: { value: number, name: string }[]) => {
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

const getChiNganSachOption = (value: any[]) => {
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

// mock data

const chiNganSachMock = [
  { value: 950, name: "Chi đầu tư phát triển", color: "#22d3ee" },
  { value: 286.165, name: "Tổng chi cân đối NSĐP", color: "#3b82f6" },
  { value: 187.590, name: "Chi các chương trình mục tiêu", color: "#22d3ee" },
  { value: 256.624, name: "Chi bổ sung từ ngân sách để cải cách tiền lương", color: "#7c3aed" },
  { value: 21.994, name: "Dự phòng", color: "#8b5cf6" },
];