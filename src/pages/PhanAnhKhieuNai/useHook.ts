import { useEffect, useState } from "react";
import { formatNumberVI, getRootFontSizePx, roundNumber, waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { BLUE_PURPLE_01 as PhanAnhKienNghiColors } from "../../constants";

export const usePhanAnhKhieuNai = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [phanAnhKienNghiData, setPhanAnhKienNghiData] = useState<any>(null);
  const [khieuNaiData, setKhieuNaiData] = useState<any>(null);
   // phan anh kien nghi mock
    useEffect(() => {
      const loadPhanAnhKienNghi = async () => {
        const response = { data: mockupPhanAnh };
        let tong = 0;
        let daGiaiQuyet = 0;
        const phanLoaiPhanAnhList = response.data.map((item: any, index: number) => {
          tong += item.tong;
          daGiaiQuyet += item.daGiaiQuyet;
          return {
            phongBan: item.phongBan,
            tong: item.tong,
            tongString: formatNumberVI(item.tong),
            color: PhanAnhKienNghiColors[index % PhanAnhKienNghiColors.length],
          }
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
          phanLoaiPhanAnhOption: createPhanLoaiPhanAnhOption(phanLoaiPhanAnhList),
        });
      }

      const loadKhieuNai = async () => {
        setKhieuNaiData(!khieuNaiMock ? null : {
          tong: khieuNaiMock.tong,
          dangXuLy: khieuNaiMock.dangXuLy,
          daXuLy: khieuNaiMock.daXuLy,
          thuocThamQuyen: khieuNaiMock.dangXuLy + khieuNaiMock.daXuLy,
          khongThuocThamQuyen: khieuNaiMock.khongThuocThamQuyen,
          dangXuLyTrongHan: khieuNaiMock.dangXuLyTrongHan,
          dangXuLyQuaHan: khieuNaiMock.dangXuLyQuaHan,
          daXuLyDungHan: khieuNaiMock.daXuLyDungHan,
          daXuLyQuaHan: khieuNaiMock.daXuLyQuaHan,
        });
      }

      (async () => {
        showLoading();
        await waitFor(2000);
        hideLoading();
        await loadPhanAnhKienNghi();
        await loadKhieuNai();
      })();
    }, []);
  return {
    phanAnhKienNghiData,
    khieuNaiData,
  }
}
// const phanLoaiColors = ["#0ea5e9", "#38bdf8", "#1d4ed8", "#60a5fa", "#bfdbfe"];
const createPhanLoaiPhanAnhOption = (data: any) => {
  const rem = getRootFontSizePx();
  const list = Array.isArray(data) ? data : [];
  const tongPhanLoai = list.reduce((sum: number, item: any) => sum + (item.tong ?? 0), 0);
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
  const rotateLabels = windowWidth <= 430;
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    graphic: [
      {
        type: "text",
        left: rotateLabels ? "40%" : "44%",
        top: "43%",
        style: {
          text: formatNumberVI(tongPhanLoai),
          fontSize: 2 * rem,
          fontWeight: "bold",
          fill: "#111827",
          textAlign: "center",
        },
      },
    ],
    series: [
      {
        type: "pie",
        radius: ["50%", "90%"],
        center: ["50%", "47%"],
        padAngle: 3,
        itemStyle: {  borderRadius: .5 * rem },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: list.map((item: any, index: number) => ({
          value: item.tong,
          name: item.phongBan,
          itemStyle: { color: PhanAnhKienNghiColors[index % PhanAnhKienNghiColors.length] },
        })),
      },
    ],
  }
}

const khieuNaiMock = {
  tong: 19,
  khongThuocThamQuyen: 0,
  dangXuLy: 0,
  dangXuLyTrongHan: 0,
  dangXuLyQuaHan: 0,
  daXuLy: 0,
  daXuLyDungHan: 17,
  daXuLyQuaHan: 2,
};

const mockupPhanAnh = [
  {
    phongBan: 'VP.HĐND và UBND',
    tong: 1,
    daGiaiQuyet: 1,
  },
  {
    phongBan: 'Phòng Kinh tế, Hạ tầng và Đô thị',
    tong: 1,
    daGiaiQuyet: 1,
  },
  // {
  //   phongBan: 'Phòng Văn hóa - Xã hội',
  //   tong: 0,
  //   daGiaiQuyet: 0,
  // },
  // {
  //   phongBan: 'Trung tâm Phục vụ Hành chính công',
  //   tong: 0,
  //   daGiaiQuyet: 0,
  // },
]
