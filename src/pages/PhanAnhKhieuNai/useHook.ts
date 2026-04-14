import { useEffect, useState } from "react";
import { formatNumberVI, getRootFontSizePx, roundNumber } from "../../utils";
import { BLUE_PURPLE_01 as PhanAnhKienNghiColors } from "../../constants";
import { EResponseStatus } from "../../enums";
import { getDashboardPhanAnhKhieuNai } from "../../api/dashboardApi";

export const usePhanAnhKhieuNai = () => {
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [donThukhieuNaiData, setDonThuKhieuNaiData] = useState<any>(null);

  useEffect(() => {
    (async () => {
      // phản ánh kiến nghị
      const fetchPhanAnhKienNghi = async () => {
        const response = await getDashboardPhanAnhKhieuNai(3, "08/2025");
        if (response.status === EResponseStatus.SUCCESS) {
          let tong = 0;
          let daGiaiQuyet = 0;
          const phanLoaiPhanAnhList = response.data.phan_anh_kien_nghi.map((item: any, index: number) => {
            tong += item.tong;
            daGiaiQuyet += item.tre_han_da_giai_quyet + item.dung_han_da_giai_quyet;
            return {
              maphongBan: item.phong_ban,
              tenPhongBan: item.ten_phong_ban,
              tong: item.tong,
              tongString: formatNumberVI(item.tong),
              color: PhanAnhKienNghiColors[index % PhanAnhKienNghiColors.length],
            };
          });
          const tyLe = (daGiaiQuyet / tong) * 100;
          setPhanAnhKienNghiData({
            tong,
            tongString: formatNumberVI(tong),
            daGiaiQuyet,
            daGiaiQuyetString: formatNumberVI(daGiaiQuyet),
            tyLe,
            tyleString: roundNumber(tyLe, 2),
            phanLoaiPhanAnhList,
            phanLoaiPhanAnhOption: createPhanLoaiPhanAnhOption(phanLoaiPhanAnhList, tong),
          });

          const donThuKhieuNai = {
            tong: response.data.don_thu_khieu_nai.tong_so,
            dangXuLy: response.data.don_thu_khieu_nai.dung_han_dang_giai_quyet + response.data.don_thu_khieu_nai.tre_han_dang_giai_quyet,
            daXuLy: response.data.don_thu_khieu_nai.dung_han_da_giai_quyet + response.data.don_thu_khieu_nai.tre_han_da_giai_quyet,
            thuocThamQuyen: response.data.don_thu_khieu_nai.don_thuoc_tham_quyen,
            khongThuocThamQuyen: response.data.don_thu_khieu_nai.don_khong_thuoc_tham_quyen,
            dangXuLyTrongHan: response.data.don_thu_khieu_nai.dung_han_dang_giai_quyet,
            dangXuLyQuaHan: response.data.don_thu_khieu_nai.tre_han_dang_giai_quyet,
            daXuLyDungHan: response.data.don_thu_khieu_nai.dung_han_da_giai_quyet,
            daXuLyQuaHan: response.data.don_thu_khieu_nai.tre_han_da_giai_quyet,
          };
          setDonThuKhieuNaiData({
            ...donThuKhieuNai,
            khieuNaiOption: createKhieuNaiOption(donThuKhieuNai),
            barDangXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.dangXuLyTrongHan, donThuKhieuNai.dangXuLyQuaHan, "#56AAE5"),
            barDaXuLyOption: createKhieuNaiBarOption(donThuKhieuNai.daXuLyDungHan, donThuKhieuNai.daXuLyQuaHan, "#1FAF86"),
          });
        }
      };
      fetchPhanAnhKienNghi();
    })();
  }, []);

  return {
    phanAnhKienNghiData,
    donThukhieuNaiData,
  };
};

// phản ánh khiếu nại
const createPhanLoaiPhanAnhOption = (data: any, total: number) => {
  const rem = getRootFontSizePx();

  const centerX = "45%";
  const centerY = "50%";

  return {
    textStyle: {
      fontFamily: "Inter",
    },
    tooltip: { trigger: "item" },
    graphic: [
      {
        type: "group",
        left: centerX,
        top: centerY,
        bounding: "raw",
        children: [
          {
            type: "text",
            style: {
              text: total.toLocaleString(),
              textAlign: "center",
              textVerticalAlign: "middle",
              fontSize: 2.5 * rem,
              fontWeight: "bold",
              fill: "#111827",
              x: 0,
              y: -15,
            },
          },
          {
            type: "text",
            style: {
              text: "Tổng phản ánh",
              textAlign: "center",
              textVerticalAlign: "middle",
              fontSize: 1 * rem,
              fill: "#6b7280",
              x: 0,
              y: 15,
            },
          },
        ],
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["60%", "85%"],
        center: [centerX, centerY],
        avoidLabelOverlap: false,
        padAngle: 0.3 * rem,
        label: { show: false },
        itemStyle: {
          borderRadius: 8,
        },
        data: data.map((item: any) => ({
          value: item.tong,
          name: item.phongBan,
          itemStyle: { color: item.color },
        })),
      },
    ],
  };
};

const createKhieuNaiOption = (data: any) => {
  const rem = getRootFontSizePx();
  return {
    textStyle: {
      fontFamily: "Inter",
    },
    graphic: [
      {
        type: "text",
        left: "center",
        top: "40%",
        style: {
          text: data.tong,
          fontSize: 2.5 * rem,
          fontWeight: "bold",
          fill: "#111827",
        },
      },
      {
        type: "text",
        left: "center",
        top: "58%",
        style: {
          text: "Tổng số đơn thư\nkhiếu nại",
          fontSize: 1 * rem,
          fill: "#6b7280",
          textAlign: "center",
          y: 15,
        },
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["65%", "90%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        label: { show: false },
        padAngle: 0.3 * rem,
        emphasis: { disabled: true },
        itemStyle: {
          borderRadius: 0.5 * rem,
        },
        data: [
          { value: data.thuocThamQuyen, name: "Thuộc thẩm quyền", itemStyle: { color: "#1d4ed8" } },
          { value: data.khongThuocThamQuyen, name: "Không thuộc thẩm quyền", itemStyle: { color: "#60a5fa" } },
        ],
      },
    ],
  };
};

const createKhieuNaiBarOption = (val1: number, val2: number, color1: string) => {
  const rem = getRootFontSizePx();
  const gapValue = (val1 + val2) * 0.02 || 0.5;
  const total = val1 + val2 + gapValue;
  return {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
        shadowStyle: {
          color: "rgba(0, 0, 0, 0.05)",
        },
      },
      formatter: (params: any) => {
        const items = params.filter((p: any) => p.seriesName !== "gap");
        return `
          <div style="font-weight: bold; margin-bottom: 4px;">Chi tiết</div>
          ${items
            .map(
              (item: any) => `
            <div style="display: flex; justify-content: space-between; gap: 20px;">
              <span>${item.marker} ${item.seriesName}</span>
              <span style="font-weight: bold">${item.value} đơn</span>
            </div>
          `,
            )
            .join("")}
        `;
      },
    },
    grid: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    xAxis: {
      type: "value",
      show: false,
      max: total,
    },
    yAxis: {
      type: "category",
      show: false,
      data: ["status"],
    },
    series: [
      {
        name: "Đúng hạn/Trong hạn",
        type: "bar",
        stack: "total",
        barWidth: "100%",
        itemStyle: {
          color: color1,
          borderRadius: 0.66 * rem,
        },
        data: [val1],
        label: {
          show: false,
          position: "insideLeft",
          offset: [10, 0],
          formatter: "{c}",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 1.6 * rem,
        },
      },
      {
        name: "gap",
        type: "bar",
        stack: "total",
        itemStyle: {
          color: "transparent",
        },
        tooltip: { show: false },
        data: [gapValue],
      },
      {
        name: "Quá hạn/Trễ hạn",
        type: "bar",
        stack: "total",
        barWidth: "100%",
        itemStyle: {
          color: "#F97316",
          borderRadius: 0.66 * rem,
        },
        data: [val2],
        label: {
          show: false,
          position: "inside",
          formatter: "{c}",
          color: "#fff",
          fontWeight: "bold",
          fontSize: 1.33 * rem,
        },
      },
    ],
  };
};
