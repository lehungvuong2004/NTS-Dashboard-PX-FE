import './App.css'
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentInfo } from "./api/authApi";
import { useInfoActions } from "./features/generral/generralHooks";
import { waitFor } from "./utils";

export default function App() {
  const { setInfo } = useInfoActions();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const info = await getCurrentInfo();
        setInfo(info);
        setIsReady(true);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);
  return isReady ? <Outlet /> : <></>;
}
