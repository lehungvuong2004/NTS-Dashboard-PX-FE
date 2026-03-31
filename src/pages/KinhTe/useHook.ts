import { useEffect, useState } from "react";
import { waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardKinhTe } from "../../api/dashboardApi";
// import { chiTietThuItems, dauTuCongItems } from "./mock";
// import { createThuNganSachOption } from "./chart";
export const useKinhTe = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [overviewData, setOverviewData] = useState<any>(null);
  const [chiTietThuList, setChiTietThuList] = useState<any>([]);
  const [thuNganSachOption, setThuNganSachOption] = useState<any>(null);
  const [tongDauTuCong, setTongDauTuCong] = useState<any>(null);
  const [dauTuCongList, setDauTuCongList] = useState<any>([]);

  useEffect(() => { (async () => {
    showLoading();
    await waitFor(2000);
    hideLoading();
    const response = await getDashboardKinhTe();
    const data = response.data;
    const chiTietThuItems = data.thu_ngan_sach.map((item: any) => ({
      label: item.loai_danh_muc,
      thucHien: item.thuc_hien_thu,
      keHoach: item.du_toan_thu,
      tyLe: item.phan_tram,
      status: item.trang_thai ? item.trang_thai.toUpperCase(): 'THEO DÕI'
    }))

    const dauTuCongItems = data.dau_tu_cong.map((item: any) => ({
      tenDuAn: item.ten_cong_trinh,
      linhVuc: item.linh_vuc,
      nganSach: item.tong_dau_tu,
      tienDo: item.tien_do,
      trangThai: item.trang_thai === 'tốt' ? 'Hoàn thành' : 'Đang thực hiện',
    }))
      // lấy overview data
    setOverviewData({
      keHoach: data.tong_quan.du_toan_thu,
      thucHien: data.tong_quan.thuc_hien_thu, 
      tyLe: data.tong_quan.phan_tram,
      keHoachTyLe: 0, 
    });
      // chi tiet thu list
    setChiTietThuList(chiTietThuItems);
      // thu ngan sach option
    setThuNganSachOption(createThuNganSachOption(chiTietThuItems));
      // dau tu cong
    const tongDauTuValue = dauTuCongItems.reduce(
      (sum: number, item: any) => sum + item.nganSach,
      0,
    );
    setTongDauTuCong(tongDauTuValue);
    setDauTuCongList(dauTuCongItems);
  })(); 
}, []);
  return {
    overviewData,
    thuNganSachOption,
    chiTietThuList,
    tongDauTuCong,
    dauTuCongList,
  }; 
};
   
const createThuNganSachOption = (data: any) => {
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => Math.round((item.keHoach / 1_000_000_000) * 10) / 10);
  const yAxisDataThucHien = data.map((item: any) => Math.round((item.thucHien / 1_000_000_000) * 10) / 10);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
  const rotateLabels = windowWidth <= 430;
  return {
    grid: { left: 48, right: 16, top: 24, bottom: 56 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    legend: {
      data: ["Kế hoạch", "Thực hiện"],
      bottom: 0,
      itemGap: 16,
      textStyle: { fontSize: 11 },
      itemWidth: 12,
      itemHeight: 12,
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisTick: { alignWithLabel: true },
      axisLine: { lineStyle: { color: "#e5e7eb" } },
      axisLabel: { color: "#4b5563", fontSize: 10, interval: 0, ...(rotateLabels && { rotate: 45 }) },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 660,
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#9ca3af", fontSize: 11 },
      splitLine: { lineStyle: { color: "#e5e7eb" } },
    },
    series: [
      { name: "Kế hoạch", type: "bar", barWidth: 20, data: yAxisDataKeHoach, itemStyle: { color: "#6376be", borderRadius: [4, 4, 0, 0] } },
      { name: "Thực hiện", type: "bar", barWidth: 20, data: yAxisDataThucHien, itemStyle: { color: "#3b8465", borderRadius: [4, 4, 0, 0] } },
    ],
  }
}