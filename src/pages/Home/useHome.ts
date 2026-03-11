import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getHoSoById } from "./api";

export const useHome = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [kinhTeXaHoiOption, setKinhTeXaHoiOption] = useState<any>(null);
  const [congAnOption, setCongAnOption] = useState<any>(null);
  const [thuNganSachOption, setThuNganSachOption] = useState<any>(null);
  const [thuNganSachData, setThuNganSachData] = useState<any>(null);
  const [chiNganSachOption, setChiNganSachOption] = useState<any>(null);
  const [chiNganSachData, setChiNganSachData] = useState<any>(null);
  const [hoSoHanhChinhOption, setHoSoHanhChinhOption] = useState<any>(null);
  const [phanAnhOption, setPhanAnhOption] = useState<any>(null);
  const [phanAnhTreHanOption, setPhanAnhTreHanOption] = useState<any>(null);

  useEffect(() => {
    const test = async () => {
      const response = await getHoSoById("6b47fa5b-5278-4d74-98aa-cd589ba920dc");
      console.log("testtttttttt:", response);
    };
    test();


    showLoading();
    setTimeout(() => hideLoading(), 2000)
    
    // lấy dữ liệu kinh tế - xã hội
    setKinhTeXaHoiOption(getKinhTeXaHoiOption([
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

    // lấy dữ liệu công an
    setCongAnOption(getCongAnOption([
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
    
    // lấy dữ liệu thu ngần sách
    setThuNganSachOption(getThuNganSachOption(thuNganSachMock));
    setThuNganSachData(thuNganSachMock);
    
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
    kinhTeXaHoiOption,
    congAnOption,
    thuNganSachOption,
    thuNganSachData,
    chiNganSachOption,
    chiNganSachData,
    hoSoHanhChinhOption,
    phanAnhOption,
    phanAnhTreHanOption,
  }
}

const getKinhTeXaHoiOption = (value: any[]) => {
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

const getCongAnOption = (data: { value: number, name: string }[]) => {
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
        radius: ["50%", "90%"],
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
        radius: ["50%", "90%"],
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

const getThuNganSachOption = (value: any[]) => {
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
const thuNganSachMock = [
  { value: 7.398, name: "Các khoản thu xã hưởng 100%", color: "#22d3ee" },
  { value: 28.157, name: "Các khoản thu phân chia theo tỷ lệ", color: "#3b82f6" },
  { value: 272.604, name: "Thu bổ sung cân đối", color: "#22d3ee" },
  { value: 256.624, name: "Thu bổ sung từ ngân sách để cải cách tiền lương", color: "#7c3aed" },
  { value: 188.540, name: "Thu bổ sung có mục tiêu", color: "#8b5cf6" },
];

const chiNganSachMock = [
  { value: 950, name: "Chi đầu tư phát triển", color: "#22d3ee" },
  { value: 286.165, name: "Tổng chi cân đối NSĐP", color: "#3b82f6" },
  { value: 187.590, name: "Chi các chương trình mục tiêu", color: "#22d3ee" },
  { value: 256.624, name: "Chi bổ sung từ ngân sách để cải cách tiền lương", color: "#7c3aed" },
  { value: 21.994, name: "Dự phòng", color: "#8b5cf6" },
];