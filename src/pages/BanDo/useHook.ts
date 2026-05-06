import { useEffect, useState } from "react";
import type { Template } from "../../types";
import { getCurrentCategories, getCurrentInfo } from "../../features/generral/generralHooks";

export const useBanDo = () => {
  const [data, setData] = useState<any>(null);
  const [template, setTemplate] = useState<Template | null>(null)

  useEffect(() => {
    setData({ mid: "1DP5Zc8ANlCvswpabullSrWeA-s_EZFI" });
    switch (getCurrentInfo().maDonVi) {
      case "phuongcauonglanh":
        setData({ src: "https://www.google.com/maps/d/embed?mid=1DP5Zc8ANlCvswpabullSrWeA-s_EZFI" });
        break;
      case "phuongbinhhunghoa":
        setData({ src: "https://www.google.com/maps/d/embed?mid=1dK-T-2tADfZyhZ-vH9kb8VvzC31hS0o&ehbc=2E312F" });
        break;
      default:
        setData({ src: null });
        break;
    }
    try {
      const curTemp = getCurrentCategories()?.find(item => item.id === "ban_do")?.template;
      const preTemplate = JSON.parse(curTemp ?? "");
      setTemplate(preTemplate)
    } catch { console.error("Error to parse template in /ban-do"); }
  }, []);

  return { template, data }
}