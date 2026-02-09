import { useEffect, useState } from "react";

export const useCongTacDang = () => {
  const [congTacDangOption, setCongTacDangOption] = useState<any>(null);

  useEffect(() => {
    // lấy dữ liệu công tác đảng
    // setCongTacDangOption(getCongTacDangOption());
  }, []);

  return {
    congTacDangOption,
  }
}