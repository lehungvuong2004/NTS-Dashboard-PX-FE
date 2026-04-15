import { useEffect, useState } from "react";
import { getRootFontSizePx, roundNumber } from "../../../utils";
import { EResponseStatus } from "../../../enums";
import { getDashboardTongQuanThuNganSach } from "../../../api/dashboardApi";
import { BLUE_PURPLE_06 as COLORS } from "../../../constants";
import { useNavigate } from "react-router-dom";

export const useTongQuanThuNganSach = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [chartOption, setChartOption] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getDashboardTongQuanThuNganSach();
      if (response.status === EResponseStatus.SUCCESS) {
        const chiTiet = response.data.chiTiet.filter((item: any) => item.soThu > 0).map((item: any, index: number) => ({
          value: item.soThu,
          name: item.danhMucThu,
          color: COLORS[index % COLORS.length],
        }));
        setData({
          tongSoThu: response.data.tongThu,
          tongSoKeHoach: response.data.chiTieu,
          donViTinh: response.data.donViTinh,
          tyLe: response.data.tyLe,
          tyLeText: roundNumber(response.data.tyLe, 2),
          chiTiet: chiTiet.length > 3 ? chiTiet.slice(0, 3) : chiTiet,
          chiTietCount: chiTiet.length,
        });
        setChartOption(createChartOption(chiTiet));
      }
    }
    fetchData();
  }, []);

  const handleViewMore = () => {
    navigate("/kinh-te-xa-hoi");
  }

  return { data, chartOption, handleViewMore }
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
