import { useEffect, useState } from "react";
import { getCurrentInfo } from "../../../features/generral/generralHooks";

export const useTongQuanBanDo = () => {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    switch (getCurrentInfo().maDonVi) {
      case "phuongcauonglanh":
        setSrc("https://www.google.com/maps/d/embed?mid=1DP5Zc8ANlCvswpabullSrWeA-s_EZFI");
        break;
      case "phuongbinhhunghoa":
        setSrc("https://www.google.com/maps/d/embed?mid=1dK-T-2tADfZyhZ-vH9kb8VvzC31hS0o&ehbc=2E312F");
        break;
      default:
        setSrc(null);
        break;
    }
  }, []);

  return { src }
}