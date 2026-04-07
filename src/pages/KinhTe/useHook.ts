import { useEffect, useState } from "react";
import { useDataPeriodSelector, useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardKinhTe } from "../../api/dashboardApi";
import { getRootFontSizePx } from "../../utils";
// import { chiTietThuItems, dauTuCongItems } from "./mock";
// import { createThuNganSachOption } from "./chart";
export const useKinhTe = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const dataPeriod = useDataPeriodSelector();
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
      const response = await getDashboardKinhTe(dataPeriod.type, dataPeriod.time);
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
        // donViTinh: item.tong_dau_tu_don_vi_tinh,
        tienDo: item.tien_do,
        trangThai: item.trang_thai === "tốt" ? "Hoàn thành" : "Đang thực hiện",
      }));
      // lấy overview data
      setOverviewData({
        keHoach: data.tong_quan.du_toan_thu,
        keHoachDonViTinh: data.tong_quan.don_vi_tinh,
        thucHien: data.tong_quan.thuc_hien_thu,
        thucHienDonViTinh: data.tong_quan.don_vi_tinh,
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
  }, [dataPeriod]);

  return {
    overviewData,
    thuNganSachOption,
    chiTietThuList,
    tongDauTuCong,
    dauTuCongList,
  };
};

const createThuNganSachOption = (data: any) => {
  const rem = getRootFontSizePx();

  const xAxisData = data.map((item: any) => item.label);
  const yAxisDataKeHoach = data.map((item: any) => item.keHoach);
  const yAxisDataThucHien = data.map((item: any) => item.thucHien);
  const yAxisDataTyLe = data.map((item: any) => item.tyLe);

  const COLOR_KE_HOACH = "#2F83D7";
  const COLOR_THUC_HIEN = "#1BAD6C";
  const BAR_WIDTH = (10 / 12) * rem;
  const BORDER_RADIUS_VALUE = BAR_WIDTH / 2;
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
          const color = p.color;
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
        itemStyle: {
          color: COLOR_KE_HOACH,
          borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
        },
      },
      {
        name: "Thực hiện",
        type: "bar",
        barWidth: (16 / 12) * rem,
        data: yAxisDataThucHien,
        itemStyle: {
          borderRadius: [BORDER_RADIUS_VALUE, BORDER_RADIUS_VALUE, 0, 0],
          color: COLOR_THUC_HIEN,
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
          borderColor: COLOR_KE_HOACH,
          borderWidth: (2 / 12) * rem,
        },
        lineStyle: {
          width: (1 / 12) * rem,
          color: COLOR_KE_HOACH,
        },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
          fontSize: (10 / 12) * rem,
          fontWeight: "normal",
          color: "#000",
        },
      },
    ],
  };
};
