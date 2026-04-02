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

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <Login /> },
        ],
      },
      {
        element: <MainLayout />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/tong-quan-v2", element: <TongQuanV2 /> },
          { path: "/cong-tac-dang", element: <CongTacDang /> },
          { path: "/kinh-te-xa-hoi", element: <KinhTeXaHoi /> },
          { path: "/kinh-te", element: <KinhTe /> },
          { path: "/van-hoa-xa-hoi", element: <VanHoaXaHoi /> },
          { path: "/hanh-chinh-cong", element: <HanhChinhCong /> },
          { path: "/phan-anh-khieu-nai", element: <PhanAnhKhieuNai /> },
          { path: "/quoc-phong-an-ninh", element: <QuocPhongAnNinh /> },
        ],
      },
      {
        element: <AdminLayout />,
        children: [
          { path: "/admin/danh-muc", element: <AdminDanhMuc /> },
          { path: "/admin/du-lieu", element: <AdminDuLieu /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);