import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from '@iconify/react';
import { useLoading } from "../../features/generral/generralHooks";

import defaultPXAvatar from "@/assets/images/phuongxa-avatar-default.png";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const { showLoading, hideLoading } = useLoading();
  const [activeTab, setActiveTab] = useState<TabID>();
  // const [time, setTime] = useState<string>('--:--:--');
  const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');
  const [tickerData, setTickerData] = useState<string[]>([]);

  useEffect(() => {
    // init active tab
    const currentPath = tabs.find((tab) => tab.path === location.pathname);
    setActiveTab(currentPath?.id || 'tongquan');

    // đếm giờ
    const updateClock = () => {
      const now = new Date();
      // const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const dateStr = now.toLocaleDateString('vi-VN', { weekday: 'long',day: '2-digit', month: '2-digit', year: 'numeric' });
      // setTime(timeStr);
      setDate(dateStr);
      setYear(dateStr.split('/')[2]);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);

    // lấy ticker data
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

    showLoading();
    setTimeout(() => {
      hideLoading();
    }, 2000);

    // clear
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
      <header className="flex justify-between items-center bg-blue-900 px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full p-px">
            <img src={defaultPXAvatar} alt="logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white">ỦY BAN NHÂN DÂN PHƯỜNG ABC</h1>
            <span className="text-base text-gray-200">BẢNG THÔNG TIN TỔNG HỢP</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end text-right pr-3 border-r border-white/50">
            <h2 className="text-lg font-bold text-white">Dữ liệu tổng hợp năm {year}</h2>
            <span className="text-base text-gray-200">{date}</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer">
            <Icon className="text-white" icon="material-symbols:login" width="1.5rem" height="1.5rem" />
            <span className="text-base text-white text-bold">Login</span>
          </div>
        </div>
      </header>

      <div className="flex items-center gap-8 px-8 border-b border-gray-200">
        <div className="flex flex-wrap shrink-0 max-w-5xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => selectTab(tab.id)}
              className={`px-3 py-3 flex items-center justify-center text-base transition-colors border-b-4 ${
                activeTab === tab.id
                  ? 'text-blue-800 border-blue-800 font-bold'
                  : 'text-gray-600 hover:text-gray-800 border-transparent font-medium'
              }`}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="ticker flex whitespace-nowrap text-gray-700">
            {tickerData.map(item => <span className="mx-8">{item}</span>)}
          </div>
        </div>
      </div>
    </>
  );
}