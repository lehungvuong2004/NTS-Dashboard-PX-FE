import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardKinhTe } from "../../api/dashboardApi";
import { getRootFontSizePx } from "../../utils";
// import { chiTietThuItems, dauTuCongItems } from "./mock";
// import { createThuNganSachOption } from "./chart";
export const useKinhTe = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [overviewData, setOverviewData] = useState<any>(null);
  const [chiTietThuList, setChiTietThuList] = useState<any>([]);
  const [thuNganSachOption, setThuNganSachOption] = useState<any>(null);
  const [tongDauTuCong, setTongDauTuCong] = useState<any>(null);
  const [dauTuCongList, setDauTuCongList] = useState<any>([]);

  useEffect(() => {
    (async () => {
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
        status: item.trang_thai ? item.trang_thai.toUpperCase() : "THEO DÕI",
      }));

      const dauTuCongItems = data.dau_tu_cong.map((item: any) => ({
        tenDuAn: item.ten_cong_trinh,
        linhVuc: item.linh_vuc,
        nganSach: item.tong_dau_tu,
        donViTinh: item.tong_dau_tu_don_vi_tinh,
        tienDo: item.tien_do,
        trangThai: item.trang_thai === "tốt" ? "Hoàn thành" : "Đang thực hiện",
      }));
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
      const tongDauTuValue = dauTuCongItems.reduce((sum: number, item: any) => sum + item.nganSach, 0);
      setTongDauTuCong(tongDauTuValue);
      setDauTuCongList(dauTuCongItems);
    })();
  }, []);
  const handleShowMoreDauTuCong = () => {
    const dataThem = [
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Lắp mới tấm đan mương thoát nước ấp 1,2,10 xã Hoà Hội (đã có mương)",
        linh_vuc: "Các hoạt động kinh tế",
        tong_dau_tu: 5_846,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Xây mới mương thoát nước ấp 1,2,3,4,5,6,7,10,11 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 40_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Xây mới mương thoát nước ấp 12,13,16,18 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 40_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Nâng cấp đường đất 3-5m thành đường bê tông xi măng hoặc bê tông nhựa ấp 1,3,4,8,9,12,14 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 19_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Nâng cấp đường đất 3-6m thành đường bê tông nhựa và mương thoát nước ấp 2,4,6,8,16,17 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 76_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Nâng cấp đường nhựa và đường BTXM 3-6m đã xuống cấp thành đường BT nhựa và mương thoát nước ấp 2,3,5,11 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 40_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Nâng cấp đường nhựa và đường BTXM 3-6m đã xuống cấp thành đường BT nhựa và mương thoát nước ấp 13,14,15,16,17,18 xã Hoà Hội",
        linh_vuc: "Các hoạt động kinh tế (giao thông)",
        tong_dau_tu: 76_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Xây dựng nhà văn hóa dân tộc và cổng chào ấp 5, xã Hòa Hội",
        linh_vuc: "Văn hóa",
        tong_dau_tu: 15_870,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
      {
        id: "3a70a382-069b-4655-98ed-46518db7584e",
        ten_cong_trinh: "Xây mới nhà văn hóa ấp 2,3,5 và cải tạo sửa chữa nhà văn hóa ấp 6,8,9,12,13,17 xã Hòa Hội",
        linh_vuc: "Văn hóa",
        tong_dau_tu: 19_000,
        tong_dau_tu_don_vi_tinh: "triệu",
        tien_do: 100,
        trang_thai: "tốt",
      },
    ];
    setDauTuCongList(() => [
      ...dauTuCongList,
      ...dataThem.map((item: any) => ({
        tenDuAn: item.ten_cong_trinh,
        linhVuc: item.linh_vuc,
        nganSach: item.tong_dau_tu,
        donViTinh: item.tong_dau_tu_don_vi_tinh,
        tienDo: item.tien_do,
        trangThai: item.trang_thai === "tốt" ? "Hoàn thành" : "Đang thực hiện",
      })),
    ]);
  };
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
  const rem = getRootFontSizePx();

  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const yAxisDataTyLe = data.map((item: any) => item.tyLe);

  const getColorByPercent = (value: number) => {
    if (value >= 80) return "#10b981";
    if (value >= 50) return "#3b82f6";
    if (value >= 20) return "#f59e0b";
    return "#ef4444";
  };

  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430;
  const isMobile = windowWidth <= 430;

  return {
    grid: {
      left: 4 * rem,
      right: 4 * rem,
      top: (40 / 12) * rem,
      bottom: isMobile ? (80 / 12) * rem : (90 / 12) * rem,
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (params: any) => {
        let html = `${params[0].name}<br/>`;
        params.forEach((p: any) => {
          const unit = p.seriesType === "line" ? "%" : "";
          const color = typeof p.color === "function" ? p.color(p) : p.color;
          html += `<span style="display:inline-block;margin-right:0.33rem;border-radius:1rem;width:0.83rem;height:0.83rem;background-color:${color};"></span> ${p.seriesName}: <b>${p.value}</b>${unit}<br/>`;
        });
        return html;
      },
    },
    legend: {
      data: ["Kế hoạch", "Thực hiện", "Tỷ lệ (%)"],
      bottom: 0,
      itemGap: (16 / 12) * rem,
      textStyle: { fontSize: (11 / 12) * rem },
    },
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLabel: {
        color: "#4b5563",
        fontSize: (10 / 12) * rem,
        interval: 0,
        width: (80 / 12) * rem,
        overflow: "break",
        lineHeight: (13 / 12) * rem,
        align: "center",
        margin: 1 * rem,
        ...(isMobile && { rotate: 0, width: 5 * rem }),
      },
    },
    yAxis: [
      {
        type: "value",
        name: "Giá trị",
        axisLabel: { color: "#9ca3af", fontSize: (11 / 12) * rem },
        splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" } },
      },
      {
        type: "value",
        name: "Tỷ lệ",
        min: 0,
        max: 120,
        axisLabel: { formatter: "{value}%", color: "#3b82f6", fontSize: (10 / 12) * rem },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: "Kế hoạch",
        type: "bar",
        barWidth: (16 / 12) * rem,
        data: yAxisDataKeHoach,
        itemStyle: { color: "#94a3b8", borderRadius: [(2 / 12) * rem, (2 / 12) * rem, 0, 0] },
      },
      {
        name: "Thực hiện",
        type: "bar",
        barWidth: (16 / 12) * rem,
        data: yAxisDataThucHien,
        itemStyle: {
          borderRadius: [(2 / 12) * rem, (2 / 12) * rem, 0, 0],
          color: (params: any) => {
            const percent = data[params.dataIndex].tyLe;
            return getColorByPercent(percent);
          },
        },
      },
      {
        name: "Tỷ lệ (%)",
        type: "line",
        yAxisIndex: 1,
        data: yAxisDataTyLe,
        smooth: false,
        symbol: "circle",
        symbolSize: (8 / 12) * rem,
        z: 10,
        itemStyle: {
          color: "#fff",
          borderColor: (params: any) => getColorByPercent(params.value),
          borderWidth: (2 / 12) * rem,
        },
        lineStyle: {
          width: (2 / 12) * rem,
          color: "#3b82f6",
        },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
          fontSize: (10 / 12) * rem,
          fontWeight: "bold",
          color: "#000",
        },
      },
    ],
  };
};
