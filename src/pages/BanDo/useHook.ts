import { useEffect, useState } from "react";
import type { Template } from "../../types";
import { getCurrentCategories } from "../../features/generral/generralHooks";

export const useBanDo = () => {
  const [data, setData] = useState<any>(null);
  const [template, setTemplate] = useState<Template | null>(null)

  useEffect(() => {
    setData({ mid: "1DP5Zc8ANlCvswpabullSrWeA-s_EZFI" });
    try {
      const curTemp = getCurrentCategories()?.find(item => item.id === "ban_do")?.template;
      const preTemplate = JSON.parse(curTemp ?? "");
      setTemplate(preTemplate)
    } catch { console.error("Error to parse template in /ban-do"); }
  }, []);

  return { template, data }
}