import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { EDashboardQuocPhongAnNinh, EResponseStatus } from "../../enums";
// import { getCurrentInfo } from "../../features/generral/generralHooks";
import {
  getDashboardTongQuanCongTacDang,
  getDashboardTongQuanHoSoHanhChinh,
  getDashboardTongQuanPhanAnhKienNghi,
  getDashboardTongQuanAnNinhChinhTri,
  getDashboardTongQuanDauTuCong,
  getDashboardTongQuanThuNganSach,
  getDashboardTongQuanChiNganSach,
} from "../../api/dashboardApi";
import { formatNumberVI, roundNumber } from "../../utils";

export const useTongQuanV2 = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [data, setData] = useState<any>(null);
  const [tickerData, setTickerData] = useState<any>([]);

  const [time, setTime] = useState<string>('--:--:--');
  const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');
  const [updatedTime, setUpdatedTime] = useState<string>('');

  useEffect(() => {
    // clock
    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('vi-VN', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      });
      const dateStr = now.toLocaleDateString('vi-VN', { 
        weekday: 'long', 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
      });
      setTime(timeStr);
      setDate(dateStr);
      setYear(dateStr.split('/')[2]);
    };
    updateClock();

    showLoading();
    setTimeout(() => hideLoading(), 500)
    
    const tickers: string[] = [];

    let congTacDangData = {};
    const getCongTacDangData = async () => {
      const response = await getDashboardTongQuanCongTacDang();
      if (response.status === EResponseStatus.SUCCESS) {
        congTacDangData = {
          tongSoDangVien: response.data.soDangVien,
          tongSoChiBo: response.data.soChiBo,
          chiTieuKetNap: response.data.chiTieu,
          soLuongDaKetNap: response.data.ketNap,
          tyLeDaKetNap: response.data.tyLe,
          tyLeDaKetNapText: roundNumber(response.data.tyLe, 2),
        };
        tickers.push(`🏛️ Công tác Đảng: Tiến độ kết nạp đạt ${roundNumber(response.data.tyLe, 2)}% chỉ tiêu`);
      }
    }

    let hoSoHanhChinhData = {};
    const getHoSoHanhChinhData = async () => {
      const response = await getDashboardTongQuanHoSoHanhChinh();
      if (response.status === EResponseStatus.SUCCESS) {
        const tongSoHoSoDangXuLy = response.data.treHanDangGiaiQuyet + response.data.dungHanDangGiaiQuyet;
        const tyLeHoSoDangXuLy = response.data.tongHoSoTiepNhan > 0 ? (tongSoHoSoDangXuLy / response.data.tongHoSoTiepNhan) * 100 : 0;
        const tyLeHoSoDangXuLyText = roundNumber(tyLeHoSoDangXuLy)
        hoSoHanhChinhData = {
          tongSoHoSo: response.data.tongHoSoTiepNhan,
          tongSoHoSoDungHan: response.data.dungHanDaGiaiQuyet,
          tongSoHoSoDangXuLy,
          tyLeHoSoDangXuLy,
        }
        tickers.push(`✅ Tỷ lệ hồ sơ đúng hạn: ${tyLeHoSoDangXuLyText}%`)
      }
    }

    let phanAnhKienNghiData = {};
    const getPhanAnhKienNghiData = async () => {
      const response = await getDashboardTongQuanPhanAnhKienNghi();
      if (response.status === EResponseStatus.SUCCESS) {
        let tongSoPhanAnh = 0;
        let tongSoPhanAnhDaGiaiQuyet = 0;
        response.data.forEach((item: any) => {
          tongSoPhanAnh += item.tong;
          tongSoPhanAnhDaGiaiQuyet += item.daGiaiQuyetDungHan + item.daGiaiQuyetTreHan;
        });
        const tyLePhanAnhDaXuLy = tongSoPhanAnh > 0 ? (tongSoPhanAnhDaGiaiQuyet / tongSoPhanAnh) * 100 : 0;
        const tyLePhanAnhDaXuLyText = roundNumber(tyLePhanAnhDaXuLy, 2);
        phanAnhKienNghiData = {
          tongSoPhanAnh: tongSoPhanAnh,
          tyLePhanAnhDaXuLy,
          tyLePhanAnhDaXuLyText
        };
        tickers.push(`✅ Tỷ lệ phản ánh đã xử lý: ${tyLePhanAnhDaXuLyText}%`)
      }
    }
    
    let anNinhTratTuData = {};
    const getAnNinhTratTuData = async () => {
      const response = await getDashboardTongQuanAnNinhChinhTri();
      if (response.status === EResponseStatus.SUCCESS) {
        let tongSoVuHinhSu = 0;
        let tongSoTinBao = 0;
        let tongSoTinBaoDaXuly = 0;
        const baoCaoList: string[] = [];
        response.data.forEach((item: any) => {
          if (!item || item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU || item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_XAY_DUNG_DAN_QUAN) return;
          if (item.linhVuc === EDashboardQuocPhongAnNinh.PHAM_PHAP_HINH_SU) {
            tongSoVuHinhSu = item.soVu ?? 0;
          } else if (item.linhVuc === EDashboardQuocPhongAnNinh.TIN_BAO_TO_GIAC_DUOC_GIAI_QUYET) {
            tongSoTinBao = item.chiTieu ?? 0;
            tongSoTinBaoDaXuly = item.thucHien ?? 0;
          } else if (item.soVu <= 0) {
            return;
          } else {
            baoCaoList.push(`${item.soVu} vụ về ${item.tenLinhVuc}`)
          }
        });
        anNinhTratTuData = {
          tongSoVuHinhSu,
          tongSoTinBao,
          tongSoTinBaoDaXuly,
          noiDung: baoCaoList.join(" | "),
        }
        tickers.push(`🛡️ An ninh trật tự: ${tongSoVuHinhSu} vụ hình sự, ${tongSoTinBaoDaXuly}/${tongSoTinBao} tin báo đã xử lý`)
      }
    }

    let dauTuCongData = {};
    const getDauTuCongData = async () => {
      const response = await getDashboardTongQuanDauTuCong();
      if (response.status === EResponseStatus.SUCCESS) {
        dauTuCongData = {
          tongSoDauTu: response.data.tongMucDauTu,
          donViTinh: response.data.donViTinh,
          tongSoDuAn: response.data.tongDuAn,
        }
      }
      tickers.push(`🏗️ Đầu tư công: ${response.data.tongDuAn} dự án — tổng mức ${formatNumberVI(response.data.tongMucDauTu)} ${response.data.donViTinh}`)
    }

    let thuNganSachData = {};
    const getThuNganSachData = async () => {
      const response = await getDashboardTongQuanThuNganSach();
      if (response.status === EResponseStatus.SUCCESS) {
        const chiTieu = formatNumberVI(response.data.chiTieu ?? 0);
        const tongThu = formatNumberVI(response.data.tongThu ?? 0);
        thuNganSachData = {
          tongSoThucHien: tongThu,
          tongSoKeHoach: chiTieu,
          donViTinh: response.data.donViTinh,
          tyLe: response.data.tyLe,
          tyLeText: roundNumber(response.data.tyLe, 2),
        }
        tickers.push(`🏦 Thu ngân sách: ${tongThu} ${response.data.donViTinh}`)
      }
    }
    
    let chiNganSachData = {};
    const getChiNganSachData = async () => {
      const response = await getDashboardTongQuanChiNganSach();
      if (response.status === EResponseStatus.SUCCESS) {
        const chiTieu = formatNumberVI(response.data.chiTieu ?? 0);
        const tongChi = formatNumberVI(response.data.tongChi ?? 0);
        chiNganSachData = {
          tongSoThucHien: tongChi,
          tongSoKeHoach: chiTieu,
          donViTinh: response.data.donViTinh,
          tyLe: response.data.tyLe,
          tyLeText: roundNumber(response.data.tyLe, 2),
        }
        tickers.push(`🏦 Chi ngân sách: ${tongChi} ${response.data.donViTinh}`)
      }
    }
    
    (async () => {
      await Promise.all([
        getCongTacDangData(),
        getHoSoHanhChinhData(),
        getPhanAnhKienNghiData(),
        getAnNinhTratTuData(),
        getDauTuCongData(),
        getThuNganSachData(),
        getChiNganSachData(),
      ]);

      setData({
        congTacDang: congTacDangData,
        thuNganSach: thuNganSachData,
        chiNganSach: chiNganSachData,
        dauTuCong: dauTuCongData,
        hoSoHanhChinh: hoSoHanhChinhData,
        anNinhTratTu: anNinhTratTuData,
        phanAnhKienNghi: phanAnhKienNghiData,
        danhGiaChung: [
          {
            icon: "✓",
            color: "green",
            content: "Tỷ lệ xử lý phản ánh đạt 100%",
          },
          {
            icon: "✓",
            color: "green",
            content: "Tỷ lệ hồ sơ đúng hạn cải thiện từ 99,03% lên 99,3%",
          },
          {
            icon: "✓",
            color: "green",
            content: "An ninh trật tự ổn định, 0 vụ hình sự",
          },
          {
            icon: "→",
            color: "blue",
            content: "Tiến độ kết nạp Đảng viên đang thực hiện tốt (15.38%)",
          },
          {
            icon: "⚡",
            color: "yellow",
            content: "Thu ngân sách cần đẩy mạnh (15,2% KH)",
          },
          {
            icon: "→",
            color: "blue",
            content: "14 dự án đầu tư công đang triển khai lập dự án",
          },
        ],
      })

      setTickerData([ ...tickers, ...tickers, ...tickers, ...tickers, ...tickers, ...tickers, ...tickers, ...tickers, ...tickers, ...tickers ]);
    })()
    
 
    setUpdatedTime('24/03/2026 09:07');
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return { data, tickerData, time, date, year, updatedTime }
}
