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
import TongQuanV2 from "./pages/TongQuanV2";
import TongQuanV1 from "./pages/TongQuanV1";
import HoiDongNhanDan from "./pages/HoiDongNhanDan";
import MatTranToQuoc from "./pages/MatTranToQuoc";
import BanDo from "./pages/BanDo";
import AdminQuanLyTrang from "./pages/AdminQuanLyTrang";
import AdminNutChucNang from "./pages/AdminNutChucNang";
import HanhChinhCongV2 from "./pages/HanhChinhCongV2";
import KinhTeHaTangDoThi from "./pages/KinhTeHaTangDoThi";
import VanHoaXaHoiV2 from "./pages/VanHoaXaHoiV2";
import ChiTieuNghiQuyetDaiHoiKinhTeHaTangDoThi from "./pages/ChiTieuNghiQuyetDaiHoiKinhTeHaTangDoThi";
import ChiTieuNghiQuyetHangNamKinhTeHaTangDoThi from "./pages/ChiTieuNghiQuyetHangNamKinhTeHaTangDoThi";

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
          {
            path: "chi-tieu-nghi-quyet-dai-hoi",
            children: [
              {
                path: "chi-tieu-kinh-te",
                element: <ChiTieuNghiQuyetDaiHoiKinhTeHaTangDoThi />,
              },
            ],
          }, // TODO: bản thạm thời chỉ tiêu kinh tế ( đại hội ) 
          {
            path: "chi-tieu-nghi-quyet-hang-nam",
            children: [
              {
                path: "_chi_tieu_kinh_te",
                element: <ChiTieuNghiQuyetHangNamKinhTeHaTangDoThi />,
              },
            ],
          },  // TODO: bản thạm thời chỉ tiêu kinh tế ( hằng năm )
        ],
      },
      {
        element: <AdminLayout />,
        children: [
          { path: "/admin/danh-muc", element: <AdminDanhMuc /> },
          { path: "/admin/du-lieu", element: <AdminDuLieu /> },
          { path: "/admin/trang", element: <AdminQuanLyTrang /> },
          { path: "/admin/nut-chuc-nang", element: <AdminNutChucNang /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
