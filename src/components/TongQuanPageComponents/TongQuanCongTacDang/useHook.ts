import { useEffect, useState } from "react";

export const useTongQuanCongTacDang = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => { (async () => {
    setData(null);
    // TODO: Get data from API
  })() }, []);

  return { data }
}