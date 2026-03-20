import './App.css'
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentInfo } from "./api/authApi";
import { useInfoActions } from "./features/generral/generralHooks";

export default function App() {
  const { setInfo } = useInfoActions();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const info = await getCurrentInfo();
        setInfo(info);
        console.log("🚀 ~ App ~ info:", info)
      } catch (error) {
        console.error("🚀 ~ App ~ info:", error);
      }
      setIsReady(true);
    })();
  }, []);
  return isReady ? <Outlet /> : <></>;
}
