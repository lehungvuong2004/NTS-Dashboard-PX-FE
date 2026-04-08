import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { EDashboardQuocPhongAnNinh, EResponseStatus } from "../../enums";
// import { getCurrentInfo } from "../../features/generral/generralHooks";
import {
  // getDashboardTongQuanCongTacDang,
  getDashboardTongQuanHoSoHanhChinh,
  getDashboardTongQuanPhanAnhKienNghi,
  getDashboardTongQuanAnNinhChinhTri,
  getDashboardTongQuanDauTuCong
} from "../../api/dashboardApi";
import { roundNumber } from "../../utils";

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
      // const response = await getDashboardTongQuanCongTacDang();
      const response = {
        status: EResponseStatus.SUCCESS,
        data: {
          soDangVien: 804,
          soChiBo: 42,
          ketNap: 4,
          chiTieu: 26,
          tyLe: 15.38,
          tongTang: 18,
          tongGiam: 8,
          dauKy: 794,
          cuoiKy: 804,
        }
      }
      if (response.status === EResponseStatus.SUCCESS) {
        congTacDangData = {
          tongSoDangVien: response.data.soDangVien,
          tongSoChiBo: response.data.soChiBo,
          chiTieuKetNap: response.data.chiTieu,
          soLuongDaKetNap: response.data.ketNap,
          tyLeDaKetNap: response.data.tyLe,
        };
        tickers.push(`🏛️ Công tác Đảng: Tiến độ kết nạp đạt ${response.data.tyLe}% chỉ tiêu`);
      }
    }

    let hoSoHanhChinhData = {};
    const getHoSoHanhChinhData = async () => {
      const response = await getDashboardTongQuanHoSoHanhChinh();
      if (response.status === EResponseStatus.SUCCESS) {
        const tyLeHoSoDangXuLy = response.data.tongHoSoTiepNhan > 0 ? (response.data.tongHoSoDungHan / response.data.tongHoSoTiepNhan) * 100 : 0;
        const tyLeHoSoDangXuLyText = roundNumber(tyLeHoSoDangXuLy)
        hoSoHanhChinhData = {
          tongSoHoSo: response.data.tongHoSoTiepNhan,
          tongSoHoSoDungHan: response.data.tongHoSoDungHan,
          tongSoHoSoDangXuLy: response.data.tongHoSoDangGiaiQuyet,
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
        console.log("🚀 ~ getPhanAnhKienNghiData ~ tongSoPhanAnh:", tongSoPhanAnh)
        console.log("🚀 ~ getPhanAnhKienNghiData ~ tongSoPhanAnhDaGiaiQuyet:", tongSoPhanAnhDaGiaiQuyet)
        console.log("🚀 ~ getPhanAnhKienNghiData ~ phanAnhKienNghiData:", phanAnhKienNghiData)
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
      tickers.push(`🏗️ Đầu tư công: ${response.data.tongDuAn} dự án — tổng mức ${response.data.tongMucDauTu} ${response.data.donViTinh}`)
    }

    let thuNganSachData = {
      tongSoThucHien: 22893,
      tongSoKeHoach: 87500,
      donViTinh: "triệu",
      tyLe: 38.22,
    };
    let chiNganSachData = {
      tongSoThucHien: 44835,
      tongSoKeHoach: 349842,
      donViTinh: "triệu",
      tyLe: 12.81,
    };
    
    (async () => {
      await Promise.all([
        getCongTacDangData(),
        getHoSoHanhChinhData(),
        getPhanAnhKienNghiData(),
        getAnNinhTratTuData(),
        getDauTuCongData(),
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

      setTickerData([ ...tickers, ...tickers, ...tickers, ...tickers, ...tickers ]);
    })()
    
 
    setUpdatedTime('24/03/2026 09:07');
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return { data, tickerData, time, date, year, updatedTime }
}
