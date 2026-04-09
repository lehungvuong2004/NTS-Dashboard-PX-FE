import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../../utils";
import { getDashboardTongQuanDauTuCong } from "../../../api/dashboardApi";
import { EResponseStatus } from "../../../enums";
import { BLUE_PURPLE_01 as COLORS } from "../../../constants";

export const useTongQuanDauTuCong = () => {
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getDashboardTongQuanDauTuCong();
      if (response.status === EResponseStatus.SUCCESS) {
        response.data.chiTiet = [
          { trangThai: "Đang thực hiện", soDuAn: 1 },
          { trangThai: "Đang nghiệm thu", soDuAn: 2 },
          { trangThai: "Đang thẩm định", soDuAn: 1 },
          { trangThai: "Đang lập trình duyệt dự án", soDuAn: 8 },
        ];
        const chiTiet = response.data.chiTiet.map((item: any, index: number) => ({ value: item.soDuAn, name: item.trangThai, color: COLORS[index % COLORS.length] }));
        setData({
          tongSoDauTu: response.data.tongMucDauTu,
          donViTinh: "triệu", // response.data.donViTinh,
          tongSoDuAn: response.data.tongDuAn,
          chiTiet,
        });
        setChartOption(createChartOption(chiTiet));
      }
    }
    (async () => {
      fetchData();
    })();
  }, []);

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