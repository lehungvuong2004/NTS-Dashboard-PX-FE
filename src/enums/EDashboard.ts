export enum EDashboardCauTuoiDang {
  DUOI_5_NAM = 1,
  TU_5_DEN_10_NAM = 2,
  TU_10_DEN_20_NAM = 3,
  TU_20_DEN_30_NAM = 4,
  TREN_30_NAM = 5,
}

//#region Don vi tinh
export enum EDashboardDonViTinh {
  NGUOI = 1,
  PHAN_TRAM = 2,
  PHONG = 3,
  TRIEU = 4,
  TAN = 5,
  PHAN_NGAN = 6,
  HOC_SINH = 7,
  DON_VI_MAU = 8,
  VND = 9,
}

export const EDashboardDonViTinhLabel: Record<EDashboardDonViTinh, string> = {
  [EDashboardDonViTinh.NGUOI]: "Người",
  [EDashboardDonViTinh.PHAN_TRAM]: "%",
  [EDashboardDonViTinh.PHONG]: "Phòng",
  [EDashboardDonViTinh.TRIEU]: "Triệu",
  [EDashboardDonViTinh.TAN]: "Tấn",
  [EDashboardDonViTinh.PHAN_NGAN]: "‰",
  [EDashboardDonViTinh.HOC_SINH]: "Học sinh",
  [EDashboardDonViTinh.DON_VI_MAU]: "Đơn vị máu",
  [EDashboardDonViTinh.VND]: "VND",
};
//#endregion

export enum EDashboardKyDuLieu {
  NAM = 1,
  QUY = 2,
  THANG = 3,
}

export enum EDashboardNhomDuLieuCongTacDang {
  NGUOI_PHAT_TRIEN = 1,
  CO_CAU_TUOI = 2,
}

//#region Quoc phong an ninh
export enum EDashboardQuocPhongAnNinh {
  AN_NINH_CHINH_TRI = 1,
  TRAT_TU_AN_TOAN_GIAO_THONG = 2,
  CHAY_NO = 3,
  TOI_PHAM_VE_KINH_TE = 4,
  TOI_PHAM_VE_MOI_TRUONG = 5,
  TOI_PHAM_MA_TUY = 6,
  TOI_PHAM_VE_TRAT_TU_XA_HOI = 7,
  PHAM_PHAP_HINH_SU = 8,
  CHI_TIEU_KHU_PHO_DAT_CHUAN_AN_TOAN_THONG_TIN = 9,
  CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU = 10,
  CHI_TIEU_XAY_DUNG_DAN_QUAN = 11,
  TIN_BAO_TO_GIAC_DUOC_GIAI_QUYET = 12,
}

export const EDashboardQuocPhongAnNinhLabel: Record<EDashboardQuocPhongAnNinh, string> = {
  [EDashboardQuocPhongAnNinh.AN_NINH_CHINH_TRI]: "An ninh chính trị",
  [EDashboardQuocPhongAnNinh.TRAT_TU_AN_TOAN_GIAO_THONG]: "Tình hình trật tự an toàn giao thông",
  [EDashboardQuocPhongAnNinh.CHAY_NO]: "Tình hình cháy nổ",
  [EDashboardQuocPhongAnNinh.TOI_PHAM_VE_KINH_TE]: "Tội phạm về kinh tế",
  [EDashboardQuocPhongAnNinh.TOI_PHAM_VE_MOI_TRUONG]: "Tội phạm về môi trường",
  [EDashboardQuocPhongAnNinh.TOI_PHAM_MA_TUY]: "Tội phạm ma tuý",
  [EDashboardQuocPhongAnNinh.TOI_PHAM_VE_TRAT_TU_XA_HOI]: "Tội phạm về trật tự xã hội",
  [EDashboardQuocPhongAnNinh.PHAM_PHAP_HINH_SU]: "Phạm pháp hình sự",
  [EDashboardQuocPhongAnNinh.CHI_TIEU_KHU_PHO_DAT_CHUAN_AN_TOAN_THONG_TIN]: "Khu phố đạt chuẩn an toàn thông tin",
  [EDashboardQuocPhongAnNinh.CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU]: "Khám nghĩa vụ quan sư",
  [EDashboardQuocPhongAnNinh.CHI_TIEU_XAY_DUNG_DAN_QUAN]: "Xây dựng dân quân",
  [EDashboardQuocPhongAnNinh.TIN_BAO_TO_GIAC_DUOC_GIAI_QUYET]: "Tin báo/Tố giác được giải quyết",
}
//#endregion