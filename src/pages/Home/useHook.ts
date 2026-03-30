import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getCurrentInfo } from "../../features/generral/generralHooks";

export const useHome = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [data, setData] = useState<any>(null);
  const [tickerData, setTickerData] = useState<any>([]);

  const [time, setTime] = useState<string>('--:--:--');
  const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');
  const [updatedTime, setUpdatedTime] = useState<string>('');

  useEffect(() => {
  }, []);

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
    setTimeout(() => hideLoading(), 2000)
    setData(null);
    setTickerData([
      "📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu",
      "📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)",
      "✅ Tỷ lệ hồ sơ đúng hạn: 99,3%",
      "🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý",
      "📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu",
      "📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)",
      "✅ Tỷ lệ hồ sơ đúng hạn: 99,3%",
      "🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý",
    ]);

    if (getCurrentInfo().maDonVi === 'xahoahoi') {
      setData({
        congTacDang: {
          tongSoDangVien: 804,
          tongSoChiBo: 42,
          chiTieuKetNap: 99,
          soLuongDaKetNap: 35,
          tyLeDaKetNap: 35.35,
        },
        thuNganSach: {
          tongSoThu: 64900000000,
          tongSoKH: 427000000000,
          tyLeDaThu: 15.2,
          tyLeDaKH: 15.2,
        },
        hoSoHanhChinh: {
          tongSoHoSo: 8318,
          tongSoHoSoDungHan: 99.3,
          tongSoHoSoDangXuLy: 1306,
          tyLeHoSoDangXuLy: 15.7,
        },
        anNinhTratTu: {
          tongSoVuHinhSu: 0,
          tongSoTinBao: 12,
          tongSoTinBaoDaXuly: 11,
          noiDung: "1 va chạm GT, 1 cháy nhỏ",
        },
        phanAnhKienNghi: {
          tongSoPhanAnh: 480,
          tyLePhanAnhDaXuLy: 96.5,
        },
        dauTuCong: {
          tongSoDauTu: 520000000000,
          tongSoDuAn: 10,
        },
        chuyenDoiSo: {
          tongSoVneidKichHoat: 42840,
          tongSosoHoa: 42000,
        },
        danhGiaChung: [
          {
            icon: "✓",
            color: "green",
            content: "Tỷ lệ xử lý phản ánh đạt 96,5%, cao hơn năm 2025 cùng kỳ (95,89%)",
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
            content: "Tiến độ kết nạp Đảng viên đang thực hiện tốt (35,35%)",
          },
          {
            icon: "⚡",
            color: "yellow",
            content: "Thu ngân sách cần đẩy mạnh (15,2% KH)",
          },
          {
            icon: "→",
            color: "blue",
            content: "10 dự án đầu tư công đang chuẩn bị triển khai",
          },
        ],
      })
   
      setUpdatedTime('24/03/2026 09:07');
      const interval = setInterval(updateClock, 1000);
  
      return () => clearInterval(interval);
    }
  }, []);

  return { data, tickerData, time, date, year, updatedTime }
}
