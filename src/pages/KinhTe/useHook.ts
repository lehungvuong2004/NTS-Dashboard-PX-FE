import { useEffect, useState } from "react";
import { waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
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
      // overview data
      setOverviewData({
        keHoach: 427_039_043_083,
        keHoachTyLe: 5.2,
        thucHien: 64_934_938_940,
        tyLe: 15.2,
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

// MOCK DATA
const chiTietThuItems = [
  { label: "Thu DN & Tổ chức", thucHien: 658_365_436_436, keHoach: 501_743_234_654, tyLe: 131.2, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Thu cá nhân kinh doanh", thucHien: 99_835_436_436, keHoach: 85_343_234_654, tyLe: 116.8, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Thuế TNCN", thucHien: 378_555_436_436, keHoach: 252_443_234_654, tyLe: 147.9, status: "TỐT", statusClass: "bg-emerald-50 text-emerald-700" },
  { label: "Tiền sử dụng đất", thucHien: 48_075_436_436, keHoach: 144_543_234_654, tyLe: 33.2, status: "CHẬM", statusClass: "bg-red-50 text-red-700" },
  { label: "Phí, lệ phí khác", thucHien: 22_455_436_436, keHoach: 25_643_234_654, tyLe: 87.7, status: "THEO DÕI", statusClass: "bg-amber-50 text-amber-700" },
];

const dauTuCongItems = [
  {
    tenDuAn: "Cải tạo trụ sở Đảng uỷ – UBND",
    linhVuc: "Hành chính công",
    nganSach: 100_000_000_000,
    tienDo: 45,
    trangThai: "Đang thực hiện",
  },
  {
    tenDuAn: "Hệ thống camera + IOC Phường",
    linhVuc: "Công nghệ số",
    nganSach: 85_000_000_000,
    tienDo: 100,
    trangThai: "Hoàn thành",
  },
  {
    tenDuAn: "Nâng cấp, chỉnh trang đô thị",
    linhVuc: "Đô thị",
    nganSach: 80_000_000_000,
    tienDo: 15,
    trangThai: "Chuẩn bị",
  },
  {
    tenDuAn: "Nâng cấp đường, hẻm (đợt 2)",
    linhVuc: "Hạ tầng giao thông",
    nganSach: 60_000_000_000,
    tienDo: 65,
    trangThai: "Đang thực hiện",
  },
];