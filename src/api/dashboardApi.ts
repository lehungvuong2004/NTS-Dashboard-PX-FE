import { get } from "./httpClient";
import type { BaseResponse } from "../types";
import { getCurrentInfo } from "../features/generral/generralHooks";

export const getDanhMucList = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/danh-muc?maDonVi=${maDonVi}`);
    return response;
}

export const getDashboardQuocPhongAnNinh = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/dashboard/quoc-phong-an-ninh?maDonVi=${maDonVi}`);
    return response;
}

export const getDashboardCongTacDang = async (): Promise<BaseResponse<any>> => {
    const maDonVi = getCurrentInfo().maDonVi;
    const response = await get<BaseResponse<any>>(`/dashboard/cong-tac-dang?maDonVi=${maDonVi}`);
    return response;
}

// TODO: Hàm trả về dữ liệu kinh tế Api Dashboard , tạm trả return , chưa gắn api thật . 
export const getDashboardKinhTe = async (): Promise<BaseResponse<any>> => {
    // Nếu các tham số này là cố định hoặc lấy từ đâu đó, hãy truyền vào đây
    // const kyDuLieu = 2; 
    // const thoiGian = "01/2025"; 
    // // Encode tham số thời gian để tránh lỗi ký tự đặc biệt (/)
    // const thoiGianEncoded = encodeURIComponent(thoiGian);
    // const response = await get<BaseResponse<any>>(
    //     `/dashboard/kinh-te?ky_du_lieu=${kyDuLieu}&thoi_gian_thong_ke=${thoiGianEncoded}`
    // );
    // return response;
  return {
    "status": 200,
    "message": [
        "Lấy dữ liệu dashboard kinh tế thành công"
    ],
    "data": {
        "thoi_gian_thong_ke": "01/2025",
        "tong_quan": {
            "du_toan_thu": 102487628,
            "thuc_hien_thu": 12000000,
            "phan_tram": 11.71
        },
        "thu_ngan_sach": [
            {
                "id": "4b10b636-1069-447f-a40c-6be3f1d97f44",
                "loai_danh_muc": "Tốc độ tăng tổng giá trị sản phẩm trên địa bàn",
                "du_toan_thu": 0,
                "thuc_hien_thu": 0,
                "don_vi_tinh": null,
                "phan_tram": 0.0,
                "trang_thai": "chậm"
            },
            {
                "id": "010cd1fc-dfb1-4e32-a2fa-f591ebcf2978",
                "loai_danh_muc": "Tổng thu ngân sách nhà nước vượt so với dự toán được giao",
                "du_toan_thu": 87487628,
                "thuc_hien_thu": 0,
                "don_vi_tinh": null,
                "phan_tram": 0.0,
                "trang_thai": "chậm"
            },
            {
                "id": "b90b43e5-cac7-4ad9-b143-cde3ba646f28",
                "loai_danh_muc": "Tỷ lệ giải ngân vốn đầu tư công",
                "du_toan_thu": 0,
                "thuc_hien_thu": 0,
                "don_vi_tinh": null,
                "phan_tram": 0.0,
                "trang_thai": "chậm"
            },
            {
                "id": "fe8e24ea-b0b5-42b3-8008-eb5d2f512da1",
                "loai_danh_muc": "Tốc độ tăng thu nhập bình quân đầu người trên địa bàn",
                "du_toan_thu": 15000000,
                "thuc_hien_thu": 12000000,
                "don_vi_tinh": null,
                "phan_tram": 80.0,
                "trang_thai": "theo dõi"
            }
        ],
        "dau_tu_cong": [
            {
                "id": "5966b566-9bb5-451b-8f29-a033b9c64f40",
                "ten_cong_trinh": "xây cầu",
                "linh_vuc": "Giao thông",
                "tong_dau_tu": 1000000000,
                "tien_do": 95,
                "trang_thai": "tốt"
            },
            {
                "id": "3a70a382-069b-4655-98ed-46518db7584e",
                "ten_cong_trinh": "sửa trường",
                "linh_vuc": "Giáo dục, đào tạo và dạy nghề",
                "tong_dau_tu": 500000000,
                "tien_do": 100,
                "trang_thai": "tốt"
            }
        ]
    }
}
}