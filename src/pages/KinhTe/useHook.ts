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
    // await waitFor(500);
    hideLoading();
    const response = await getDashboardKinhTe();
    const data = response.data;
    const chiTietThuItems = data.thu_ngan_sach.map((item: any) => ({
      label: item.loai_danh_muc,
      thucHien: item.thuc_hien_thu,
      keHoach: item.du_toan_thu,
      donViTinh: item.don_vi_tinh,
      tyLe: item.phan_tram,
      status: item.trang_thai ? item.trang_thai.toUpperCase(): 'THEO DÕI'
    }))

    const dauTuCongItems = data.dau_tu_cong.map((item: any) => ({
      tenDuAn: item.ten_cong_trinh,
      linhVuc: item.linh_vuc,
      nganSach: item.tong_dau_tu,
      donViTinh: item.tong_dau_tu_don_vi_tinh,
      tienDo: item.tien_do,
      trangThai: item.trang_thai === 'tốt' ? 'Hoàn thành' : 'Đang thực hiện',
    }))
      // lấy overview data
    setOverviewData({
      keHoach: data.tong_quan.du_toan_thu,
      keHoachDonViTinh: data.tong_quan.du_toan_thu_don_vi_tinh,
      thucHien: data.tong_quan.thuc_hien_thu,
      thucHienDonViTinh: data.tong_quan.thuc_hien_thu_don_vi_tinh,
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
  })() }, []);
  const handleShowMoreDauTuCong = () => {
    const dataThem = [
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Lắp mới tấm đan mương thoát nước ấp 1,2,10 xã Hoà Hội (đã có mương)",
          "linh_vuc": "Các hoạt động kinh tế",
          "tong_dau_tu": 5_846,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Xây mới mương thoát nước ấp 1,2,3,4,5,6,7,10,11 xã Hoà Hội",
          "linh_vuc": "Các hoạt động kinh tế (giao thông)",
          "tong_dau_tu": 40_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Xây mới mương thoát nước ấp 12,13,16,18 xã Hoà Hội",
          "linh_vuc": "Các hoạt động kinh tế (giao thông)",
          "tong_dau_tu": 40_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Nâng cấp đường đất 3-5m thành đường bê tông xi măng hoặc bê tông nhựa ấp 1,3,4,8,9,12,14 xã Hoà Hội",
          "linh_vuc": "Các hoạt động kinh tế (giao thông)",
          "tong_dau_tu": 19_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Nâng cấp đường đất 3-6m thành đường bê tông nhựa và mương thoát nước ấp 2,4,6,8,16,17 xã Hoà Hội",
          "linh_vuc": "Các hoạt động kinh tế (giao thông)",
          "tong_dau_tu": 76_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
        "id": "3a70a382-069b-4655-98ed-46518db7584e",
        "ten_cong_trinh": "Nâng cấp đường nhựa và đường BTXM 3-6m đã xuống cấp thành đường BT nhựa và mương thoát nước ấp 2,3,5,11 xã Hoà Hội",
        "linh_vuc": "Các hoạt động kinh tế (giao thông)",
        "tong_dau_tu": 40_000,
        "tong_dau_tu_don_vi_tinh": "triệu",
        "tien_do": 100,
        "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Nâng cấp đường nhựa và đường BTXM 3-6m đã xuống cấp thành đường BT nhựa và mương thoát nước ấp 13,14,15,16,17,18 xã Hoà Hội",
          "linh_vuc": "Các hoạt động kinh tế (giao thông)",
          "tong_dau_tu": 76_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Xây dựng nhà văn hóa dân tộc và cổng chào ấp 5, xã Hòa Hội",
          "linh_vuc": "Văn hóa",
          "tong_dau_tu": 15_870,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      },
      {
          "id": "3a70a382-069b-4655-98ed-46518db7584e",
          "ten_cong_trinh": "Xây mới nhà văn hóa ấp 2,3,5 và cải tạo sửa chữa nhà văn hóa ấp 6,8,9,12,13,17 xã Hòa Hội",
          "linh_vuc": "Văn hóa",
          "tong_dau_tu": 19_000,
          "tong_dau_tu_don_vi_tinh": "triệu",
          "tien_do": 100,
          "trang_thai": "tốt"
      }
    ]
    setDauTuCongList(() => [
      ...dauTuCongList,
      ...dataThem.map((item: any) => ({
        tenDuAn: item.ten_cong_trinh,
        linhVuc: item.linh_vuc,
        nganSach: item.tong_dau_tu,
        donViTinh: item.tong_dau_tu_don_vi_tinh,
        tienDo: item.tien_do,
        trangThai: item.trang_thai === 'tốt' ? 'Hoàn thành' : 'Đang thực hiện',
      }))
    ]);
  }
  return {
    overviewData,
    thuNganSachOption,
    chiTietThuList,
    tongDauTuCong,
    dauTuCongList,
    handleShowMoreDauTuCong,
  }; 
};
   
const createThuNganSachOption = (data: any) => {
  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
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
      max: Math.max(...data.map((item: any) => item.keHoach)),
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