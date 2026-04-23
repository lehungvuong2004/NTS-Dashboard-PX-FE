import './App.css'
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentInfo } from "./api/authApi";
import { useInfoActions } from "./features/generral/generralHooks";
import { getFaviconUrl } from './utils';

export default function App() {
  const { setInfo } = useInfoActions();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const info = await getCurrentInfo();
        setInfo(info);
      } catch (error) {
        console.error("🚀 ~ App ~ info:", error);
      }
      setIsReady(true);
    })();
  }, []);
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
  }, [isReady])
  return isReady ? <Outlet /> : <></>;
}
