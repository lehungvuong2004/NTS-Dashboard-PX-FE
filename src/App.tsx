import './App.css'
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentInfo } from "./api/authApi";
import { useInfoActions } from "./features/generral/generralHooks";
import { getFaviconUrl } from './utils';

export default function App() {
  const { setInfo } = useInfoActions();
  const [isReady, setIsReady] = useState(false);

  // Lấy dữ liệu thông tin của đơn vị
  useEffect(() => {
    (async () => {
      try {
        const info = await getCurrentInfo();

        let thoiGianCapNhatMoiNhat = '';
        if (info.thoiGianCapNhatMoiNhat) {
          const d = new Date(info.thoiGianCapNhatMoiNhat);
          if (!Number.isNaN(d.getTime())) {
            thoiGianCapNhatMoiNhat = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
          }
        }
        setInfo({ ...info, thoiGianCapNhatMoiNhat });
      } catch (error) {
        console.error("🚀 ~ App ~ info:", error);
      }
      setIsReady(true);
    })();
  }, []);

  // Thay đổi favicon
  useEffect(() => {
    const faviconUrl = getFaviconUrl();
    const link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (link) {
      link.href = faviconUrl;
    } else {
      const newLink = document.createElement("link");
      newLink.rel = "icon";
      newLink.href = faviconUrl;
      document.head.appendChild(newLink);
    }
  }, [isReady]);

  return isReady ? <Outlet /> : <></>;
}
