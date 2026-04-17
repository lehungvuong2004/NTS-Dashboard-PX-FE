import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";

export const useMatTranToQuoc = () => {
  const [uyBanMatTranToQuoc, setuyBanMatTranToQuoc] = useState<any>(null);
  const [hoiNongDanXa, setHoiNongDanXa] = useState<any>(null);
  const [hoiPhuNu, setHoiPhuNu] = useState<any>(null);
  const [hoiCuuChienBinh, setHoiCuuChienBinh] = useState<any>(null);
  const [doanThanhNien, setDoanThanhNien] = useState<any>(null);
  useEffect(() => {
    setuyBanMatTranToQuoc({
      raw: uyBanXaData,
      charts: {
        quyNgheo: getBarOption(uyBanXaData.quyNguoiNgheo, uyBanXaData.tongquyNguoiNgheo, "#4BC1AA", "#BFECE3"),
        bienDao: getBarOption(uyBanXaData.bienDao, uyBanXaData.tongBienDao, "#176DD0", "#C0D9F3"),
      },
    });

    // 2. Dữ liệu Hội Nông Dân
    setHoiNongDanXa({
      raw: nongDanXaData,
      charts: {
        phatTrien: getBarOption(nongDanXaData.chiTieuPhatTrien, nongDanXaData.tongchiTieuPhatTrien, "#1BAD6C", "#DDFEE9"),
        giam: getBarOption(0, nongDanXaData.tongGiam, "#EC6F49"),
      },
    });

    // 3. Hội Phụ Nữ
    setHoiPhuNu({
      raw: hoiLienHiepPhuNuData,
      charts: {
        phatTrien: getBarOption(hoiLienHiepPhuNuData.phatTrienHoiVien, hoiLienHiepPhuNuData.tongPhatTrienHoiVien, "#4BC1AA", "#BFECE3"),
        giam: getBarOption(hoiLienHiepPhuNuData.giam, 100, "#EC6F49"),
      },
    });

    // 4. Hội Cựu Chiến Binh
    setHoiCuuChienBinh({
      raw: hoiCuuChienBinhData,
      charts: {
        phatTrien: getBarOption(hoiCuuChienBinhData.phatTrienHoiVien, 20, "#4BC1AA", "#BFECE3"),
        giam: getBarOption(hoiCuuChienBinhData.giam, 10, "#EC6F49"),
      },
    });

    // 5. Đoàn Thanh Niên
    setDoanThanhNien({
      raw: doanThanhNienData,
      charts: {
        phatTrien: getBarOption(doanThanhNienData.phatTrienHoiVien, doanThanhNienData.tongPhatTrienHoiVien, "#4BC1AA", "#BFECE3"),
        giam: getBarOption(doanThanhNienData.giam, 10, "#EC6F49", "#EC6F49"),
      },
    });
  }, []);
  return {
    uyBanMatTranToQuoc,
    hoiNongDanXa,
    hoiPhuNu,
    hoiCuuChienBinh,
    doanThanhNien,
  };
};
type TmTTQVN = {
  anSinhXaHoi: number;
  tongBanCongTac: number;
  xayMoi: number;
  suaChua: number;
  quyNguoiNgheo: number;
  tongquyNguoiNgheo: number;
  bienDao: number;
  tongBienDao: number;
};
type TNongDanXa = {
  chiHoi: number;
  tongChiHoi: number;
  chiTieuPhatTrien: number;
  tongchiTieuPhatTrien: number;
  tongGiam: number;
  quyNongDanDuAn: number;
  quyNongDanTongHoVay: number;
  quyNongDanTongSoTien: number;
  cSxhVayVon: number;
  cSxhtongSoVay: number;
  cSxhTongSoTien: number;
};
type THoiLienHiep = {
  tongChiHoi: number;
  tongHoiVien: number;
  phatTrienHoiVien: number;
  tongPhatTrienHoiVien: number;
  giam: number;
  toVayVon: number;
  tongSoHoVay: number;
  tongSoTien: number;
};

const uyBanXaData: TmTTQVN = {
  anSinhXaHoi: 1.277,
  tongBanCongTac: 18,
  xayMoi: 4,
  suaChua: 0,
  quyNguoiNgheo: 100,
  tongquyNguoiNgheo: 250,
  bienDao: 21,
  tongBienDao: 100,
};

const nongDanXaData: TNongDanXa = {
  chiHoi: 18,
  tongChiHoi: 2.239,
  chiTieuPhatTrien: 17,
  tongchiTieuPhatTrien: 90,
  tongGiam: 0,
  quyNongDanDuAn: 29,
  quyNongDanTongHoVay: 230,
  quyNongDanTongSoTien: 13.474,
  cSxhVayVon: 26,
  cSxhtongSoVay: 1.197,
  cSxhTongSoTien: 71.676,
};

const hoiLienHiepPhuNuData: THoiLienHiep = {
  tongChiHoi: 1917,
  tongHoiVien: 4.948,
  phatTrienHoiVien: 25,
  tongPhatTrienHoiVien: 60,
  giam: 70,
  toVayVon: 18,
  tongSoHoVay: 850,
  tongSoTien: 56.248,
};
const hoiCuuChienBinhData: THoiLienHiep = {
  tongChiHoi: 18,
  tongHoiVien: 439,
  phatTrienHoiVien: 8,
  tongPhatTrienHoiVien: 0,
  giam: 5,
  toVayVon: 15,
  tongSoHoVay: 729,
  tongSoTien: 46.557,
};
const doanThanhNienData: THoiLienHiep = {
  tongChiHoi: 29,
  tongHoiVien: 1.673,
  phatTrienHoiVien: 258,
  tongPhatTrienHoiVien: 200,
  giam: 2,
  toVayVon: 14,
  tongSoHoVay: 641,
  tongSoTien: 36.667,
};
const getBarOption = (current: number, total: number, color: string, bgColor = "#f0f0f0") => {
  const rem = getRootFontSizePx();
  const radius = 0.5 * rem;

  return {
    grid: {
      left: 0,
      right: 0,
      top: 2,
      bottom: 2,
      containLabel: false,
    },
    xAxis: { type: "value", show: false, max: total },
    yAxis: { type: "category", show: false },
    series: [
      {
        type: "bar",
        data: [current],
        barWidth: 2.5 * rem,
        itemStyle: {
          color,
          borderRadius: [0, radius, radius, 0],
        },
        showBackground: true,
        backgroundStyle: {
          color: bgColor,
          borderRadius: [0, radius, radius, 0],
        },
      },
    ],
  };
};
