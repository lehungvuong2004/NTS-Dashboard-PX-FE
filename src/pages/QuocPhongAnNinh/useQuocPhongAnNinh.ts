import { useEffect, useState } from "react";
import { getRootFontSizePx } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardQuocPhongAnNinh } from "../../api/dashboardApi";
import { EDashboardQuocPhongAnNinh, EResponseStatus } from "../../enums";
import { GOVERNMENT_STYLE_COOL_PALETTE } from "../../constants";

export const useQuocPhongAnNinh = () => {
  const { showLoading, hideLoading } = useLoadingActions();

  const [congAnData, setCongAnData] = useState<any>(null);
  const [soLieuCongAnOption, setSoLieuCongAnOption] = useState<any>(null);
  const [quanSuData, setQuanSuData] = useState<any>(null);

  useEffect(() => { (async () => {
    showLoading();
    const soLieuCongAn: any[] = [];
    const quanSuDataTemp = {
      dangKyKhamNVQSChiTieu: 0,
      dangKyKhamNVQSThucHien: 0,
      xayDungDanQuanChiTieu: 0,
      xayDungDanQuanThucHien: 0,
    };
    const response = await getDashboardQuocPhongAnNinh();
    if (response.status === EResponseStatus.SUCCESS) {
      response.data.forEach((item: any) => {
        if (item.linhVuc === EDashboardQuocPhongAnNinh.AN_NINH_CHINH_TRI) {
          soLieuCongAn.push({ loai: "An ninh chính trị", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TRAT_TU_AN_TOAN_GIAO_THONG) {
          soLieuCongAn.push({ loai: "Tình hình trật tự an toàn giao thông", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.CHAY_NO) {
          soLieuCongAn.push({ loai: "Tình hình cháy nổ", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_KINH_TE) {
          soLieuCongAn.push({ loai: "Tội phạm về kinh tế", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_MOI_TRUONG) {
          soLieuCongAn.push({ loai: "Tội phạm về môi trường", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_MA_TUY) {
          soLieuCongAn.push({ loai: "Tội phạm ma tuý", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_TRAT_TU_XA_HOI) {
          soLieuCongAn.push({ loai: "Tội phạm về trật tự xã hội", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.PHAM_PHAP_HINH_SU) {
          soLieuCongAn.push({ loai: "Phạm pháp hình sự", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_KHU_PHO_DAT_CHUAN_AN_TOAN_THONG_TIN) {
          soLieuCongAn.push({ loai: "Khu phố đạt chuẩn an toàn thông tin", soLuong: item.soVu });
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU) {
          quanSuDataTemp.dangKyKhamNVQSChiTieu = item.chiTieu;
          quanSuDataTemp.dangKyKhamNVQSThucHien = item.thucHien;
        } else if (item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_XAY_DUNG_DAN_QUAN) {
          quanSuDataTemp.xayDungDanQuanChiTieu = item.chiTieu;
          quanSuDataTemp.xayDungDanQuanThucHien = item.thucHien;
        }
      });

      // update state
      const preSoLieuCongAnList = soLieuCongAn.map((item: any, index: number) => ({ ...item, color: GOVERNMENT_STYLE_COOL_PALETTE[index % GOVERNMENT_STYLE_COOL_PALETTE.length] }));
      setSoLieuCongAnOption(createSoLieuCongAnOption(preSoLieuCongAnList));
      setCongAnData({
        soLieu: preSoLieuCongAnList,
        danhGiaChung: ['Không có vụ án hình sự nghiêm trọng', 'Tỷ lệ phá án đạt 82,69% (đã xử lý 43/52 vụ)', 'Tỷ lệ phạm pháp thấp (0,287/1000 dân)', '100% tin báo được tiếp nhận xử lý kịp thời', 'Xảy ra 5 vụ cháy nhỏ không gây thiệt hại về người']
      });
      setQuanSuData(quanSuDataTemp);
    }
    hideLoading();
  })() }, []);

  return {
    congAnData,
    quanSuData,
    soLieuCongAnOption,
  }
}

const createSoLieuCongAnOption = (data: any) => {
  const rem = getRootFontSizePx();
  const list = Array.isArray(data) ? data : [];
  // const tongPhanLoai = list.reduce((sum: number, item: any) => sum + (item.soLuong ?? 0), 0);
  // const windowWidth = typeof window !== "undefined" ? window.innerWidth : 430
  // const rotateLabels = windowWidth <= 430;
  return {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    // graphic: [
    //   {
    //     type: "text",
    //     left: rotateLabels ? "40%" : "44%",
    //     top: "43%",
    //     style: {
    //       text: String(tongPhanLoai),
    //       fontSize: 2 * rem,
    //       fontWeight: "bold",
    //       fill: "#111827",
    //       textAlign: "center",
    //     },
    //   },
    // ],
    series: [
      {
        type: "pie",
        radius: ["30%", "90%"],
        center: ["50%", "50%"],
        padAngle: 3,
        itemStyle: {  borderRadius: .5 * rem },
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: list.map((item: any) => ({
          value: item.soLuong,
          name: item.loai,
          itemStyle: { color: item.color ?? "" },
        })),
      },
    ],
  }
}
