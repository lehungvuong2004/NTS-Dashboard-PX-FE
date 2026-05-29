import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";
import CongTacDang from "./pages/CongTacDang";
import KinhTeXaHoi from "./pages/KinhTeXaHoi";
import QuocPhongAnNinh from "./pages/QuocPhongAnNinh";
import AdminLayout from "./layouts/AdminLayout";
import AdminDuLieu from "./pages/AdminDuLieu";
import AuthLayout from "./layouts/AuthLayout";
import AdminDanhMuc from "./pages/AdminDanhMuc";
import KinhTe from "./pages/KinhTe";
import PhanAnhKhieuNai from "./pages/PhanAnhKhieuNai";
import HanhChinhCong from "./pages/HanhChinhCong";
import VanHoaXaHoi from "./pages/VanHoaXaHoi";
import TongQuanV1 from "./pages/TongQuanV1";
import TongQuanV2 from "./pages/TongQuanV2";
import TongQuanV3 from "./pages/TongQuanV3";
import HoiDongNhanDan from "./pages/HoiDongNhanDan";
import MatTranToQuoc from "./pages/MatTranToQuoc";
import BanDo from "./pages/BanDo";
import AdminQuanLyTrang from "./pages/AdminQuanLyTrang";
import AdminNutChucNang from "./pages/AdminNutChucNang";
import HanhChinhCongV2 from "./pages/HanhChinhCongV2";
import KinhTeHaTangDoThi from "./pages/KinhTeHaTangDoThi";
import VanHoaXaHoiV2 from "./pages/VanHoaXaHoiV2";
import ChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi";
import ChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh";
import ChiTieuNghiQuyetDaiHoiChiTieuQuocPhongAnNinh from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuQuocPhongAnNinh";
import ChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc";
import ChiTieuNghiQuyetDaiHoiChiTieuVanHoaXaHoi from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuVanHoaXaHoi";
import ChiTieuNghiQuyetDaiHoiKinhTe from "./pages/ChiTieuNghiQuyetDaiHoiChiTieuKinhTe";

import ChiTieuNghiQuyetHangNamKinhTe from "./pages/ChiTieuNghiQuyetHangNamChiTieuKinhTe";
import ChiTieuNghiQuyetHangNamChiTieuMoiTruongDoThi from "./pages/ChiTieuNghiQuyetHangNamChiTieuMoiTruongDoThi";
import ChiTieuNghiQuyetHangNamChiTieuVanHoaXaHoi from "./pages/ChiTieuNghiQuyetHangNamChiTieuVanHoaXaHoi";
import ChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh from "./pages/ChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh";
import ChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh from "./pages/ChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh";
import ChiTieuNghiDinh333ChiTieuVanHoaXaHoi from "./pages/ChiTieuNghiDinh333ChiTieuVanHoaXaHoi";
import ChiTieuNghiDinh333ChiTieuKinhTe from "./pages/ChiTieuNghiDinh333ChiTieuKinhTe";
import ChiTieuNghiDinh333ChiTieuMoiTruongDoThi from "./pages/ChiTieuNghiDinh333ChiTieuMoiTruongDoThi";
import ChiTieuNghiDinh333ChiTieuCaiCachHanhChinh from "./pages/ChiTieuNghiDinh333ChiTieuCaiCachHanhChinh";
import ChiTieuNghiDinh333ChiTieuQuocPhongAnNinh from "./pages/ChiTieuNghiDinh333ChiTieuQuocPhongAnNinh";
import AdminNhomNguoiDung from "./pages/AdminNhomNguoiDung";
import AdminPhanQuyen from "./pages/AdminPhanQuyen";
import AdminQuanLyNguoiDung from "./pages/AdminQuanLyNguoiDung";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: "/login", element: <Login /> }],
      },
      {
        element: <MainLayout />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/tong-quan-v1", element: <TongQuanV1 /> },
          { path: "/tong-quan-v2", element: <TongQuanV2 /> },
          { path: "/tong-quan-v3", element: <TongQuanV3 /> },
          { path: "/cong-tac-dang", element: <CongTacDang /> },
          { path: "/kinh-te-xa-hoi", element: <KinhTeXaHoi /> },
          { path: "/kinh-te", element: <KinhTe /> },
          { path: "/van-hoa-xa-hoi", element: <VanHoaXaHoi /> },
          { path: "/hanh-chinh-cong", element: <HanhChinhCong /> },
          { path: "/phan-anh-khieu-nai", element: <PhanAnhKhieuNai /> },
          { path: "/quoc-phong-an-ninh", element: <QuocPhongAnNinh /> },
          { path: "/hoi-dong-nhan-dan", element: <HoiDongNhanDan /> },
          { path: "/mat-tran-to-quoc", element: <MatTranToQuoc /> },
          { path: "/ban-do", element: <BanDo /> },
          { path: "/hanh-chinh-cong-v2", element: <HanhChinhCongV2 /> }, //TODO: bản tạm thời cho Hành chính công v2 ( còn cập nhật)
          { path: "/kinh-te-ha-tang-do-thi", element: <KinhTeHaTangDoThi /> }, //TODO: bản tạm thời cho Kinh tế hạ tầng đô thị( còn cập nhật)
          { path: "/van-hoa-xa-hoi-v2", element: <VanHoaXaHoiV2 /> }, //TODO: bản tạm thời cho Kinh tế hạ tầng đô thị( còn cập nhật)
          
          // TODO: bản thạm thời chỉ tiêu kinh tế ( đại hội )
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-kinh-te", element: <ChiTieuNghiQuyetDaiHoiKinhTe /> },
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-van-hoa-xa-hoi", element: <ChiTieuNghiQuyetDaiHoiChiTieuVanHoaXaHoi /> },
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-moi-truong-do-thi", element: <ChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi /> },
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-chuyen-doi-so-cai-cach-hanh-chinh", element: <ChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh /> },
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-quoc-phong-an-ninh", element: <ChiTieuNghiQuyetDaiHoiChiTieuQuocPhongAnNinh /> },
          { path: "chi-tieu-nghi-quyet-dai-hoi-chi-tieu-xay-dung-dang-mat-tran-to-quoc", element: <ChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc /> },

          // TODO: bản thạm thời chỉ tiêu kinh tế ( hằng năm )
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-kinh-te", element: <ChiTieuNghiQuyetHangNamKinhTe /> },
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-van-hoa-xa-hoi", element: <ChiTieuNghiQuyetHangNamChiTieuVanHoaXaHoi /> },
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-moi-truong-do-thi", element: <ChiTieuNghiQuyetHangNamChiTieuMoiTruongDoThi /> },
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-cai-cach-hanh-chinh", element: <ChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh /> },
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-quoc-phong-an-ninh", element: <ChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh /> },
          { path: "chi-tieu-nghi-quyet-hang-nam-chi-tieu-kinh-te", element: <ChiTieuNghiQuyetHangNamKinhTe /> },
          // nghị định
          { path: "chi-tieu-nghi-dinh-333-chi-tieu-kinh-te", element: <ChiTieuNghiDinh333ChiTieuKinhTe /> },
          { path: "chi-tieu-nghi-dinh-333-chi-tieu-van-hoa-xa-hoi", element: <ChiTieuNghiDinh333ChiTieuVanHoaXaHoi /> },
          { path: "chi-tieu-nghi-dinh-333-chi-tieu-moi-truong-do-thi", element: <ChiTieuNghiDinh333ChiTieuMoiTruongDoThi /> },
          { path: "chi-tieu-nghi-dinh-333-chi-tieu-cai-cach-hanh-chinh", element: <ChiTieuNghiDinh333ChiTieuCaiCachHanhChinh /> },
          { path: "chi-tieu-nghi-dinh-333-chi-tieu-quoc-phong-an-ninh", element: <ChiTieuNghiDinh333ChiTieuQuocPhongAnNinh /> },
        ],
      },
      {
        element: <AdminLayout />,
        children: [
          { path: "/admin/danh-muc", element: <AdminDanhMuc /> },
          { path: "/admin/du-lieu", element: <AdminDuLieu /> },
          { path: "/admin/trang", element: <AdminQuanLyTrang /> },
          { path: "/admin/nut-chuc-nang", element: <AdminNutChucNang /> },
          { path: "/admin/nhom-nguoi-dung", element: <AdminNhomNguoiDung /> },
          { path: "/admin/quan-ly-nguoi-dung", element: <AdminQuanLyNguoiDung /> },
          { path: "/admin/phan-quyen", element: <AdminPhanQuyen /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
