import { get, getWithAuth } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/danh-muc?maDonVi=${maDonVi}`);
  return response;
}

export const getDashboardQuocPhongAnNinh = async (kyDuLieu: number, thoiGianThongKe: string): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/quoc-phong-an-ninh?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
}

export const getDashboardCongTacDang = async (kyDuLieu: number, thoiGianThongKe: string): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/cong-tac-dang?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
}

export const getDashboardVanHoaXaHoi = async (kyDuLieu: number, thoiGianThongKe: string): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/van-hoa-xa-hoi?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
}

// TODO: Hàm trả về dữ liệu kinh tế Api Dashboard , tạm trả return , chưa gắn api thật . 
export const getDashboardKinhTe = async (kyDuLieu: number, thoiGianThongKe: string): Promise<any> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/kinh-te?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
  // return {
  //   "status": 200,
  //   "message": [
  //     "Lấy dữ liệu dashboard kinh tế thành công"
  //   ],
  //   "data": {
  //     "thoi_gian_thong_ke": "01/2025",
  //     "tong_quan": {
  //       "du_toan_thu": 87_500,
  //       "thuc_hien_thu": 27_880,
  //       "don_vi_tinh": "triệu",
  //       "phan_tram": 31.86
  //     },
  //     "thu_ngan_sach": [
  //       {
  //         "id": "4b10b636-1069-447f-a40c-6be3f1d97f44",
  //         "loai_danh_muc": "Thu NQD",
  //         "du_toan_thu": 15_325,
  //         "thuc_hien_thu": 3_745,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 24.43,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "010cd1fc-dfb1-4e32-a2fa-f591ebcf2978",
  //         "loai_danh_muc": "Lý phí trước ba",
  //         "du_toan_thu": 10_500,
  //         "thuc_hien_thu": 1_451,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 13.83,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "b90b43e5-cac7-4ad9-b143-cde3ba646f28",
  //         "loai_danh_muc": "Thuế SD đất phi N.Ng",
  //         "du_toan_thu": 275,
  //         "thuc_hien_thu": 132,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 48.0,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
  //         "loai_danh_muc": "Phí-lệ phí",
  //         "du_toan_thu": 800,
  //         "thuc_hien_thu": 272,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 34.0,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
  //         "loai_danh_muc": "Thuế thu nhập cá nhân",
  //         "du_toan_thu": 14_500,
  //         "thuc_hien_thu": 1_948,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 13.43,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
  //         "loai_danh_muc": "Tiên thuê đât",
  //         "du_toan_thu": 0,
  //         "thuc_hien_thu": 548,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 100,
  //         "trang_thai": "tốt"
  //       },
  //       {
  //         "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
  //         "loai_danh_muc": "Thu tiền sử dụng đất",
  //         "du_toan_thu": 45_000,
  //         "thuc_hien_thu": 19_663,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 43.7,
  //         "trang_thai": "theo dõi"
  //       },
  //       {
  //         "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
  //         "loai_danh_muc": "Thu khác ngân sách",
  //         "du_toan_thu": 1_100,
  //         "thuc_hien_thu": 122,
  //         "don_vi_tinh": "triệu",
  //         "phan_tram": 11.09,
  //         "trang_thai": "theo dõi"
  //       }
  //     ],
  //     "dau_tu_cong": [
  //         {
  //           "id": "5966b566-9bb5-451b-8f29-a033b9c64f40",
  //           "ten_cong_trinh": "Nâng cấp, cải tạo 03 trường tiểu học: Kim Đồng, Hòa Hội, Nguyễn Trường Tộ và xây mới nhà thi đấu đa năng trường tiểu học Hòa Hội và gói trang thiết bị trường Tiểu học",
  //           "linh_vuc": "Giáo dục, đào tạo",
  //           "tong_dau_tu": 40_000,
  //           "tong_dau_tu_don_vi_tinh": "triệu",
  //           "tien_do": 95,
  //           "trang_thai": "tốt"
  //         },
  //         {
  //           "id": "3a70a382-069b-4655-98ed-46518db7584e",
  //           "ten_cong_trinh": "Nâng cấp, cải tạo, mở rộng 6 trường Mầm non: Hoa Hồng, 19/5, Hòa Hội, Hòa Bình, Hòa Hưng, Thanh Bình",
  //           "linh_vuc": "Giáo dục, đào tạo",
  //           "tong_dau_tu": 41_774,
  //           "tong_dau_tu_don_vi_tinh": "triệu",
  //           "tien_do": 100,
  //           "trang_thai": "tốt"
  //         },
  //         {
  //           "id": "3a70a382-069b-4655-98ed-46518db7584e",
  //           "ten_cong_trinh": "Nâng cấp, cải tạo 3 trường THCS: Hòa Hưng, Quang Trung, Hòa Hội và gói trang thiết bị các trường THCS",
  //           "linh_vuc": "Giáo dục, đào tạo",
  //           "tong_dau_tu": 30_000,
  //           "tong_dau_tu_don_vi_tinh": "triệu",
  //           "tien_do": 100,
  //           "trang_thai": "tốt"
  //         },
  //         {
  //           "id": "3a70a382-069b-4655-98ed-46518db7584e",
  //           "ten_cong_trinh": "Xây mới hệ thống chiếu sáng đường GTNT ấp 1,2,4,5,6,12,13,14,16,17,18 xã Hoà Hội",
  //           "linh_vuc": "Các hoạt động kinh tế",
  //           "tong_dau_tu": 45_230,
  //           "tong_dau_tu_don_vi_tinh": "triệu",
  //           "tien_do": 100,
  //           "trang_thai": "tốt"
  //         },
  //         {
  //           "id": "3a70a382-069b-4655-98ed-46518db7584e",
  //           "ten_cong_trinh": "Đầu tư lưới điện Hạ thế phục vụ sản xuất trên địa bàn các ấp 2,4,5,6,12,16 xã Hoà Hội",
  //           "linh_vuc": "Các hoạt động kinh tế",
  //           "tong_dau_tu": 11_160,
  //           "tong_dau_tu_don_vi_tinh": "triệu",
  //           "tien_do": 100,
  //           "trang_thai": "tốt"
  //         },
  //     ]
  //   }
  // }
}

export const getDashboardPhanAnhKhieuNai = async (kyDuLieu: number, thoiGianThongKe: string): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/phan-anh-khieu-nai?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
}

export const getDashboardHanhChinhCong = async (kyDuLieu: number, thoiGianThongKe: string): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await get<BaseResponse<any>>(`/dashboard/hanh-chinh-cong?ma_don_vi=${maDonVi}&ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianThongKe}`);
  return response;
}

export const getDashboardTongQuanCongTacDang = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/cong-tac-dang?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanHoSoHanhChinh = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/ho-so-hanh-chinh?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanPhanAnhKienNghi = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/phan-anh-kien-nghi?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanAnNinhChinhTri = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/an-ninh-chinh-tri?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanDauTuCong = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/dau-tu-cong?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanThuNganSach = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/thu-ngan-sach?ma_don_vi=${maDonVi}`);
  return response;
}

export const getDashboardTongQuanChiNganSach = async (): Promise<BaseResponse<any>> => {
  const maDonVi = getCurrentInfo().maDonVi;
  const response = await getWithAuth<BaseResponse<any>>(`/tongquan/chi-ngan-sach?ma_don_vi=${maDonVi}`);
  return response;
}