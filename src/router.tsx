import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";
import CongTacDang from "./pages/CongTacDang";
import KinhTeXaHoi from "./pages/KinhTeXaHoi";
import CongTacChinhQuyen from "./pages/CongTacChinhQuyen";
import AdminLayout from "./layouts/AdminLayout";
import QuanLyTaiKhoan from "./pages/QuanLyTaiKhoan";
import AuthLayout from "./layouts/AuthLayout";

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
          // { path: "/cong-tac-dang", element: <CongTacDang /> },
          { path: "/kinh-te-xa-hoi", element: <KinhTeXaHoi /> },
          { path: "/cong-tac-chinh-quyen", element: <CongTacChinhQuyen /> },
        ],
      },
      {
        element: <AdminLayout />,
        children: [
          { path: "/admin/quan-ly-tai-khoan", element: <QuanLyTaiKhoan /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);