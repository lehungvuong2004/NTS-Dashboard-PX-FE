import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";
import { getDashboardTongQuanPhanAnhKienNghi } from "../../../api/dashboardApi";
import { EResponseStatus } from "../../../enums";

export const useTongQuanPhanAnhKienNghi = () => {
  const [data, setData] = useState<any>(null);
  const [trangThaiPhanAnhData, setTrangThaiPhanAnhData] = useState<any>(null);
  const [trangThaiPhanAnhChartOption, setTrangThaiPhanAnhChartOption] = useState<any>(null);
  const [phanAnhPhongBanChartOption, setPhanAnhPhongBanChartOption] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getDashboardTongQuanPhanAnhKienNghi();
      if (response.status === EResponseStatus.SUCCESS) {
        let daGiaiQuyetDungHan = 0;
        let daGiaiQuyetTreHan = 0;
        let dangGiaiQuyetDungHan = 0;
        let dangGiaiQuyetTreHan = 0;
        const phanAnhPhongBanList: { value: number, name: string }[] = [];
        response.data.forEach((item: any) => {
          daGiaiQuyetDungHan += item.daGiaiQuyetDungHan;
          daGiaiQuyetTreHan += item.daGiaiQuyetTreHan;
          dangGiaiQuyetDungHan += item.dangGiaiQuyetDungHan;
          dangGiaiQuyetTreHan += item.dangGiaiQuyetTreHan;
          phanAnhPhongBanList.push({ value: item.tong, name: item.tenPhongBan });
        });
        const trangThaiPhanAnhDataPre = [
          { value: daGiaiQuyetDungHan, name: "Đã giải quyết đúng hạn", color: "#2563eb" },
          { value: daGiaiQuyetTreHan, name: "Đã giải quyết quá hạn", color: "#ef4444" },
          { value: dangGiaiQuyetDungHan, name: "Đang giải quyết đúng hạn", color: "#22b8cf" },
          { value: dangGiaiQuyetTreHan, name: "Đang giải quyết quá hạn", color: "#f59e0b" },
        ]
        setPhanAnhPhongBanChartOption(createPhanAnhPhongBanChartOption(phanAnhPhongBanList));
        setTrangThaiPhanAnhChartOption(createTrangThaiPhanAnhChartOption(trangThaiPhanAnhDataPre));
        setTrangThaiPhanAnhData(trangThaiPhanAnhDataPre);
        setData(response.data);
      }
    }
    fetchData();
  }, []);

  return { data, trangThaiPhanAnhData, trangThaiPhanAnhChartOption, phanAnhPhongBanChartOption }
}

const createTrangThaiPhanAnhChartOption = (data: { value: number, name: string, color: string }[]) => {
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
    ],
    series: [
      {
        type: "pie",
        radius: ["70%", "90%"],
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

const createPhanAnhPhongBanChartOption = (data: { value: number, name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    xAxis: {
      type: "value",
      min: 0,
      max: Math.max(...data.map((item: any) => item.tong)),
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