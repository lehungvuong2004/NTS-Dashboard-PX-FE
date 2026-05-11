import { useEffect, useState } from "react";
import { getBanDo } from "../../../api/banDoApi";
import { EResponseStatus } from "../../../enums";
import { formatNumberVI } from "../../../utils";

export const useTongQuanBanDo = () => {
  const [src, setSrc] = useState<string | null>(null);
  const [introduction, setIntroduction] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const response = await getBanDo("tong_quan_ban_do");
      if (response.status === EResponseStatus.SUCCESS) {
        setSrc(response.data.src);
        try {
          const duLieuMoRong = JSON.parse(response.data.duLieuMoRong);
          const preIntroduction = {
            ...duLieuMoRong,
            dien_tich: duLieuMoRong.dien_tich ? formatNumberVI(duLieuMoRong.dien_tich) : null,
            dan_so: duLieuMoRong.dan_so ? formatNumberVI(duLieuMoRong.dan_so) : null,
          }
          setIntroduction(preIntroduction);
        } catch {
          console.error("Error to parse duLieuMoRong");
        }
      }
    })();
  }, []);

  return { src, introduction }
}