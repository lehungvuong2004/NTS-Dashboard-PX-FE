import { useEffect, useState } from "react";

export const useBanDo = () => {
  const [data, setData] = useState<any>({});

  useEffect(() => {
    (async () => {
      setData({ mid: "1DP5Zc8ANlCvswpabullSrWeA-s_EZFI" });
    })();
  }, []);

  return { data }
}