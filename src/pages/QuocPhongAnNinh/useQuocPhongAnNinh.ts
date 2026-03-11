import { useEffect, useState } from "react";
import { waitFor } from "../../utils";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useQuocPhongAnNinh = () => {
  const { showLoading, hideLoading } = useLoadingActions();

  const [congAnData, setCongAnData] = useState<any>(null);
  const [quanSuData, setQuanSuData] = useState<any>(null);

  useEffect(() => { (async () => {
    showLoading();
    await waitFor(2000);

    // an ninh trat tu mock
    setCongAnData(!congAnMock ? null : {
      tongSoVuHinhSu: congAnMock.tongSoVuHinhSu,
      tongSoTinBao: congAnMock.tongSoTinBao,
      tongSoTinBaoDaXuLy: congAnMock.tongSoTinBaoDaXuLy,
      tyLe: congAnMock.tyLe,
      tongSoVaChamGT: congAnMock.tongSoVaChamGT,
      tongSoChayNho: congAnMock.tongSoChayNho,
      danhGiaChung: congAnMock.danhGiaChung,
    });
    setQuanSuData(quanSuMock);
    hideLoading();
  })() }, []);

  return {
    congAnData,
    quanSuData,
  }
}

const congAnMock = {
  tongSoVuHinhSu: 1,
  tongSoTinBao: 23,
  tongSoTinBaoDaXuLy: 23,
  tyLe: 100,
  tongSoVaChamGT: 8,
  tongSoChayNho: 6,
  danhGiaChung: ['Không có vụ án hình sự nghiêm trọng', 'Tỷ lệ phá án đạt 82,69% (đã xử lý 43/52 vụ)', 'Tỷ lệ phạm pháp thấp (0,287/1000 dân)', '100% tin báo được tiếp nhận xử lý kịp thời', 'Xảy ra 5 vụ cháy nhỏ không gây thiệt hại về người'],
};

const quanSuMock = {
  tongSoCongDan: 904,
  tongSoDangKyKhamNVQS: 879,
  tongSoDanQuan: 976,
  tongSoCongDanDanQuan: 1023,
};