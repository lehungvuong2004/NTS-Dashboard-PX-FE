import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from '@iconify/react';
import { useConfirmDialog } from "../../features/generral/generralHooks";
import { useAuth } from "../../features/auth/authHook";

type TabID = 'tongquan' | 'congtacdang' | 'kinhtexahoi' | 'congtacchinhquyen';
const tabs: { id: TabID; label: string; path: string }[] = [
  { id: 'tongquan', label: 'Tổng quan', path: '' },
  { id: 'congtacdang', label: 'Công tác Đảng', path: '/cong-tac-dang' },
  { id: 'kinhtexahoi', label: 'Kinh tế - Xã hội', path: '/kinh-te-xa-hoi' },
  { id: 'congtacchinhquyen', label: 'Công tác chính quyền', path: '/cong-tac-chinh-quyen' },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showConfirm } = useConfirmDialog();
  const { isAuthenticated, logout, hydrate } = useAuth();
  const [activeTab, setActiveTab] = useState<TabID>();
  // const [tickerData, setTickerData] = useState<string[]>([]);

  useEffect(() => {
    // init active tab
    const currentPath = tabs.find((tab) => tab.path === location.pathname);
    setActiveTab(currentPath?.id || 'tongquan');

    // đồng bộ lại auth từ localStorage nếu có
    hydrate();

    // // lấy ticker data
    // setTickerData([
    //   "📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu",
    //   "📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)",
    //   "✅ Tỷ lệ hồ sơ đúng hạn: 99,3%",
    //   "🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý",
    //   "📌 Dữ liệu năm 2026: Tiến độ kết nạp đạt 35,35% chỉ tiêu",
    //   "📊 Thu ngân sách đạt 15,2% kế hoạch (64,9/427 tỷ)",
    //   "✅ Tỷ lệ hồ sơ đúng hạn: 99,3%",
    //   "🔒 An ninh trật tự: 0 vụ hình sự, 11/12 tin báo đã xử lý",
    // ]);
  }, []);

  const selectTab = (tabId: TabID) => {
    setActiveTab(tabId);
    navigate(tabs.find((tab) => tab.id === tabId)?.path || '');
  };

  const handlePressLogin = () => {
    if (isAuthenticated) {
      showConfirm({
        title: 'Đăng xuất',
        description: 'Bạn có chắc?',
        onConfirm: () => {
          logout();
        },
      });
    } else {
      navigate('/login');
    }
  }

  return (
    <header className="flex justify-between items-center gap-4 bg-blue-900 px-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full">
          <img src="/logo.png" alt="logo" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-white">UBND PHƯỜNG BÌNH HƯNG HÒA</h1>
          <span className="text-base text-gray-200">BẢNG THÔNG TIN TỔNG HỢP</span>
        </div>
      </div>
      <div className="flex justify-center flex-wrap gap-8 flex-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`py-5 my-1 flex items-center justify-center text-base transition-colors border-b-2 text-white
              ${ activeTab === tab.id ? 'font-bold' : 'border-transparent font-normal' }`}>
            {tab.label.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="bg-white/20 rounded-lg p-2 border border-white/50 cursor-pointer" onClick={handlePressLogin}>
        <Icon className="text-white" icon={isAuthenticated ? 'material-symbols:logout' : 'material-symbols:login'} width="1.5rem" height="1.5rem" />
      </div>

      {/* <div className="overflow-hidden bg-amber-50 py-1">
        <div className="ticker flex whitespace-nowrap text-gray-700">
          {tickerData.map((item, index) => <span key={index} className="mx-8">{item}</span>)}
        </div>
      </div> */}
    </header>
  );
}