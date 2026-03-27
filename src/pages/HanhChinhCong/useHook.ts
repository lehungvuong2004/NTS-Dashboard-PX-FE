import { waitFor } from "../../utils";
import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useHanhChinhCong = () => {
  const { showLoading, hideLoading } = useLoadingActions();
   const [cchcChuyenDoiSoData, setCchcChuyenDoiSoData] = useState<any>(null);
   // cchc chuyen doi so mock
    useEffect(() => { (async () => {
        showLoading();
        await waitFor(2000);
        hideLoading();
      setCchcChuyenDoiSoData(!cchcChuyenDoiSoMock ? null : {
      tongSoHoSo: cchcChuyenDoiSoMock.tongSoHoSo,
      tyLeDungHan: cchcChuyenDoiSoMock.tyLeDungHan,
      tyLeQuaHan: cchcChuyenDoiSoMock.tyLeQuaHan,
      vneidKichHoat: cchcChuyenDoiSoMock.vneidKichHoat,
      soHoaHoSo: cchcChuyenDoiSoMock.soHoaHoSo,
      dichVuMuc4: cchcChuyenDoiSoMock.dichVuMuc4,
      tyLeSoHoa: cchcChuyenDoiSoMock.tyLeSoHoa,
      phienCdsCongDong: cchcChuyenDoiSoMock.phienCdsCongDong,
      tongSoNopTrucTuyen: cchcChuyenDoiSoMock.tongSoNopTrucTuyen,
      tongSoNopTrucTiep: cchcChuyenDoiSoMock.tongSoNopTrucTiep,
      chiTieuKTXH: cchcChuyenDoiSoMock.chiTieuKTXH,
    });
       
      })() }, []);
  return {
    cchcChuyenDoiSoData,
  }
}
const cchcChuyenDoiSoMock = {
  tongSoHoSo: 8318,
  tyLeDungHan: 99.3,
  tyLeQuaHan: 0,
  vneidKichHoat: 42840,
  soHoaHoSo: 42000,
  dichVuMuc4: 810,
  tyLeSoHoa: 35,
  phienCdsCongDong: 3,
  tongSoNopTrucTuyen: 1306,
  tongSoNopTrucTiep: 7012,
  chiTieuKTXH: [
    'Hộ gia đình văn hóa: 34.711/34.879 (99,5%)',
    'Khu phố văn hóa: 91/92 (98,9%)',
    'Thu gom rác: 100%'
  ],
};