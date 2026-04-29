import { useEffect, useState } from "react";
import { getDashboardHanhChinhCong, getDashboardPhanAnhKhieuNai } from "../../api/dashboardApi";
import { EResponseStatus } from "../../enums";
import { formatNumberVI, getRootFontSizePx, roundNumber } from "../../utils";
import { BLUE_PURPLE_01 as PhanAnhKienNghiColors } from "../../constants";
export const useHanhChinhCongV2 = () => {
  // hành chính công
  const [tthccData, setTthccData] = useState<any>(null);
  const [hoSoHanhChinhData, setHoSoHanhChinhData] = useState<any>(null);
  const [chuyenDoiSoData, setChuyenDoiSoData] = useState<any>(null);

  // khiếu nại
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [donThukhieuNaiData, setDonThuKhieuNaiData] = useState<any>(null);

  // DỮ LIỆU TABLE

  const [dataTable, setDataTable] = useState<any>(null);

  useEffect(() => {
    const fetchDataTable = async () => {
      setDataTable({
        id: 1,
        tienDoGiaiQuyet: 19.8,
        dichVuTrucTuyen: 20,
        mucDoHaiLong: 18,
        soHoSoHoa: 21.23,
        tongDiem: 97.03,
      });
    };
    const fetchHanhChinhCongData = async () => {
      const response = await getDashboardHanhChinhCong(3, "01/2026");
      if (response.status === EResponseStatus.SUCCESS) {
        const tthccItems = response.data.thu_tuc_hanh_chinh.map((item: any) => ({ loai: item.loai_tthc, soLuong: item.so_luong_tiep_nhan }));
        setTthccData({
          list: tthccItems,
          option: createTTHCCOption(tthccItems.map((item: any) => ({ value: item.soLuong, name: item.loai }))),
        });
        setHoSoHanhChinhData({
          daDangXuLyOption: createHoSoHanhChinhOption(response.data.ho_so_hanh_chinh.dang_giai_quyet || 0, response.data.ho_so_hanh_chinh.da_giai_quyet || 0, "#2E7AE0", "#56AAE5"),
          dungQuaHanOption: createHoSoHanhChinhOption(response.data.ho_so_hanh_chinh.dung_han || 0, response.data.ho_so_hanh_chinh.tre_han || 0, "#1BAD6C", "#EC6F49"),
        });
      }
      setChuyenDoiSoData(
        !cchcChuyenDoiSoMock
          ? null
          : {
              tongSoHoSo: cchcChuyenDoiSoMock.tongSoHoSo,
              tyLeDungHan: cchcChuyenDoiSoMock.tyLeDungHan,
              tyLeQuaHan: cchcChuyenDoiSoMock.tyLeQuaHan,
              tongSoXuLyDungHan: cchcChuyenDoiSoMock.tongSoXuLyDungHan,
              tongSoXuLyQuaHan: cchcChuyenDoiSoMock.tongSoXuLyQuaHan,
              vneidKichHoat: cchcChuyenDoiSoMock.vneidKichHoat,
              soHoaHoSo: cchcChuyenDoiSoMock.soHoaHoSo,
              dichVuMuc4: cchcChuyenDoiSoMock.dichVuMuc4,
              tyLeSoHoa: cchcChuyenDoiSoMock.tyLeSoHoa,
              phienCdsCongDong: cchcChuyenDoiSoMock.phienCdsCongDong,
              tongSoNopTrucTuyen: cchcChuyenDoiSoMock.tongSoNopTrucTuyen,
              tongSoNopTrucTiep: cchcChuyenDoiSoMock.tongSoNopTrucTiep,
              chiTieuKTXH: cchcChuyenDoiSoMock.chiTieuKTXH,
            },
      );
    };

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
    (async () => {
      // showLoading();
      await Promise.all([fetchHanhChinhCongData(), fetchPhanAnhKienNghi(), fetchDataTable()]);
      // hideLoading();
    })();
  }, []);

  return {
    tthccData,
    hoSoHanhChinhData,
    chuyenDoiSoData,

    // khiếu nại
    phanAnhKienNghiData,
    donThukhieuNaiData,

    dataTable,
  };
};

// hành chính công
const createTTHCCOption = (data: { value: number; name: string }[]) => {
  const rem = getRootFontSizePx();
  return {
    textStyle: {
      fontFamily: "Inter",
    },
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, confine: true },
    xAxis: {
      type: "value",
      min: 0,
      max: Math.max(...data.map((item) => item.value)),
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
          borderRadius: 0.5 * rem,
        },
      },
    ],
  };
};

const cchcChuyenDoiSoMock = {
  tongSoHoSo: 8318,
  tyLeDungHan: 99.3,
  tyLeQuaHan: 0,
  vneidKichHoat: 42840,
  soHoaHoSo: 42000,
  dichVuMuc4: 810,
  tyLeSoHoa: 35,
  phienCdsCongDong: 3,
  tongSoNopTrucTuyen: 1306,
  tongSoNopTrucTiep: 7012,
  tongSoXuLyDungHan: 193,
  tongSoXuLyQuaHan: 4,
  chiTieuKTXH: ["Hộ gia đình văn hóa: 34.711/34.879 (99,5%)", "Khu phố văn hóa: 91/92 (98,9%)", "Thu gom rác: 100%"],
};

const createHoSoHanhChinhOption = (val1: number, val2: number, color1: string, color2: string) => {
  const realTotal = val1 + val2;
  const minVisualValue = realTotal * 0.1;
  // > 0 và < 10
  const displayVal1 = val1 > 0 && val1 < minVisualValue ? minVisualValue : val1;
  const displayVal2 = val2 > 0 && val2 < minVisualValue ? minVisualValue : val2;
  //gap 2 bên
  const gapValue = realTotal > 0 ? realTotal * 0.01 : 0;

  return {
    textStyle: {
      fontFamily: "Inter",
    },
    grid: { top: 0, bottom: 0, left: 0, right: 0 },
    xAxis: {
      type: "value",
      show: false,
      max: displayVal1 + displayVal2 + gapValue,
    },
    yAxis: { type: "category", show: false },
    series: [
      {
        type: "bar",
        stack: "total",
        silent: true,
        data: [displayVal1],
        barWidth: "100%",
        itemStyle: {
          color: color1,
          borderRadius: 10,
        },
        label: {
          show: val1 > 0,
          position: "inside",
          silent: true,
          formatter: () => val1.toLocaleString(),
          fontWeight: "bold",
          color: "#fff",
          fontSize: 14,
        },
      },
      {
        name: "Spacer",
        type: "bar",
        stack: "total",
        silent: true,
        data: [gapValue],
        itemStyle: { color: "transparent" },
        tooltip: { show: false },
      },
      {
        type: "bar",
        stack: "total",
        silent: true,
        data: [displayVal2],
        itemStyle: {
          color: color2,
          borderRadius: 10,
        },
        label: {
          show: val2 > 0,
          position: "inside",
          formatter: () => val2.toLocaleString(),
          fontWeight: "bold",
          color: "#fff",
          fontSize: 14,
        },
      },
    ],
  };
};

// khiếu nại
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
