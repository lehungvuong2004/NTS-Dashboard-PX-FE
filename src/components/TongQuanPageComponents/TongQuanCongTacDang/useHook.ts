import { useEffect, useState } from "react";
import { getDashboardTongQuanCongTacDang } from "../../../api/dashboardApi";
import { EResponseStatus } from "../../../enums";
import { roundNumber } from "../../../utils";

export const useTongQuanCongTacDang = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getDashboardTongQuanCongTacDang();
      if (response.status === EResponseStatus.SUCCESS) {
        setData({
          tongSoDangVien: response.data.soDangVien,
          tongSoChiBo: response.data.soChiBo,
          chiTieuKetNap: response.data.chiTieu,
          soLuongDaKetNap: response.data.ketNap,
          tyLeDaKetNap: response.data.tyLe,
          tyLeDaKetNapText: roundNumber(response.data.tyLe, 2),
          tongTang: response.data.tongTang,
          tongGiam: response.data.tongGiam,
          dauKy: response.data.dauKy,
          cuoiKy: response.data.cuoiKy,
        });
      }
    }
    fetchData();
  }, []);

  return { data }
}