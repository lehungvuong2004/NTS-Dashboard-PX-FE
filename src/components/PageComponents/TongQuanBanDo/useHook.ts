import { useEffect, useState } from "react";

export const useTongQuanBanDo = () => {
  const [mid, setMid] = useState<any>(null);

  useEffect(() => {
    setMid("1DP5Zc8ANlCvswpabullSrWeA-s_EZFI");
  }, []);

  return { mid }
}