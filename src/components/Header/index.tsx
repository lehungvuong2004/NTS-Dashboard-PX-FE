import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import { useLoading } from "../../features/generral/generralHooks";

export default function Header() {
  const navigate = useNavigate();
  // const { showLoading, hideLoading } = useLoading();
  const [activeTab, setActiveTab] = useState<TabID>('tongquan');
  const [time, setTime] = useState<string>('--:--:--');
  const [date, setDate] = useState<string>('--');

  useEffect(() => {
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
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const selectTab = (tabId: TabID) => {
    setActiveTab(tabId);
    navigate(tabs.find((tab) => tab.id === tabId)?.path || '');
  };

  type TabID = 'tongquan' | 'congtacdang' | 'kinhtexahoi' | 'congtacchinhquyen';
  const tabs: { id: TabID; label: string; path: string }[] = [
    { id: 'tongquan', label: 'Tổng quan', path: '' },
    { id: 'congtacdang', label: 'Công tác Đảng', path: '/cong-tac-dang' },
    { id: 'kinhtexahoi', label: 'Kinh tế - Xã hội', path: '/kinh-te-xa-hoi' },
    { id: 'congtacchinhquyen', label: 'Công tác chính quyền', path: '/cong-tac-chinh-quyen' },
  ];


  return (
    <>
      <header className="gradient-header text-white py-3 pl-6 pr-6 md:pl-8 md:pr-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
              <span className="text-black font-bold text-lg">☭</span>
            </div>
            <div>
              <p className="text-sm md:text-base font-bold tracking-wide">ỦY BAN NHÂN DÂN PHƯỜNG ABC</p>
              <h1 className="text-base md:text-lg font-bold tracking-tight">BẢNG THÔNG TIN TỔNG HỢP</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end text-right">
              <span className="text-lg font-bold tabular-nums">{time}</span>
              <span className="text-xs opacity-80">{date}</span>
            </div>
            <div className="flex items-center gap-2 pl-3 border-l border-white/20">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <span className="hidden md:block text-sm font-medium">Admin</span>
            </div>
          </div>
        </div>
      </header>

      {/* <div onClick={() => showLoading()}>show loading</div>
      <div onClick={() => hideLoading()}>hide loading</div> */}

      <div className="flex items-center gap-4 pl-6 pr-6 md:pl-8 md:pr-8 py-3 border-b border-gray-200">
        <div className="flex flex-wrap gap-6 flex-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => selectTab(tab.id)}
              className={`px-5 py-3.5 min-h-[52px] flex items-center justify-center text-base font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'text-red-600 font-bold border-red-600 pb-[10px]'
                  : 'text-gray-600 hover:text-gray-800 border-transparent'
              }`}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex-4 overflow-hidden">
          <div className="ticker flex whitespace-nowrap text-gray-700">
            <span className="mx-8">📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu</span>
            <span className="mx-8">📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)</span>
            <span className="mx-8">✅ Tỷ lệ hồ sơ đúng hạn: 99,3%</span>
            <span className="mx-8">🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý</span>
            <span className="mx-8">📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu</span>
            <span className="mx-8">📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)</span>
            <span className="mx-8">✅ Tỷ lệ hồ sơ đúng hạn: 99,3%</span>
            <span className="mx-8">🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý</span>
          </div>
        </div>
      </div>
    </>
  );
}