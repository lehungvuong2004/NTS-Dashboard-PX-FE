import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ThongKeLayout from "./layouts/ThongKeLayout";
import CongTacDang from "./pages/CongTacDang";
import KinhTeXaHoi from "./pages/KinhTeXaHoi";
import CongTacChinhQuyen from "./pages/CongTacChinhQuyen";

export const router = createBrowserRouter([
  {
    element: <ThongKeLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/cong-tac-dang", element: <CongTacDang /> },
      { path: "/kinh-te-xa-hoi", element: <KinhTeXaHoi /> },
      { path: "/cong-tac-chinh-quyen", element: <CongTacChinhQuyen /> },
    ],
  },
  {
    element: <App />,
    children: [
      { path: "/login", element: <Login /> },
    ],
  },
  {
    element: <App />,
    children: [
      { path: "*", element: <NotFound /> },
    ],
  },
]);