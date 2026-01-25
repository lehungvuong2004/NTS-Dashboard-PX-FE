import { useState, useEffect } from "react";

type TabName = 'overview' | 'party' | 'economy' | 'government';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabName>('overview');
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

  const showTab = (tabName: TabName) => {
    setActiveTab(tabName);
  };

  const tabs: { name: TabName; label: string }[] = [
    { name: 'overview', label: 'Tổng quan' },
    { name: 'party', label: 'Công tác Đảng' },
    { name: 'economy', label: 'Kinh tế - Xã hội' },
    { name: 'government', label: 'Công tác chính quyền' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="gradient-header text-white py-3 pl-6 pr-6 md:pl-8 md:pr-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
              <span className="text-black font-bold text-lg">☭</span>
            </div>
            <div>
              <p className="text-sm md:text-base font-bold tracking-wide">ĐẢNG ỦY PHƯỜNG AN LẠC</p>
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

      <div className="flex items-center gap-4 pl-6 pr-6 md:pl-8 md:pr-8 py-3 border-b border-gray-200">
        <div className="flex flex-wrap gap-6 flex-[6]">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => showTab(tab.name)}
              className={`px-5 py-3.5 min-h-[52px] flex items-center justify-center text-base font-medium transition-colors border-b-2 ${
                activeTab === tab.name
                  ? 'text-red-600 font-bold border-red-600 pb-[10px]'
                  : 'text-gray-600 hover:text-gray-800 border-transparent'
              }`}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex-[4] overflow-hidden">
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

      <main className="pl-6 pr-6 md:pl-8 md:pr-8 py-6 flex-grow">

        {/* Overview Tab */}
        <div className={`tab-content ${activeTab === 'overview' ? 'active' : ''}`}>
          <div className="grid-4 mb-4">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-red-600">☭</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Công tác Đảng</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">3.304 đảng viên</p>
              <p className="text-sm text-gray-500 mt-1">185 chi bộ</p>
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-gray-500">Kết nạp: 35/99 (35,35%)</p>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600">💰</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Thu ngân sách</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">64,9 tỷ</p>
              <p className="text-sm text-gray-500 mt-1">KH: 427 tỷ</p>
              <div className="mt-2">
                <div className="progress-bar">
                  <div className="progress-fill bg-yellow-500" style={{ width: '15.2%' }}></div>
                </div>
                <p className="text-xs text-yellow-600 mt-1">15,2% - Đang tiếp tục</p>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600">📋</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Hồ sơ TTHC</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">8.318 hồ sơ</p>
              <p className="text-sm text-gray-500 mt-1">Đúng hạn: 99,3%</p>
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-gray-500">Online: 1.306 (15,7%)</p>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600">🛡️</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">An ninh trật tự</h3>
              </div>
              <p className="text-2xl font-bold text-green-600">0 vụ hình sự</p>
              <p className="text-sm text-gray-500 mt-1">11/12 tin báo đã xử lý</p>
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-gray-500">1 va chạm GT, 1 cháy nhỏ</p>
              </div>
            </div>
          </div>

          <div className="grid-3 mb-4">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600">📢</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Phản ánh kiến nghị</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">480 phản ánh</p>
              <div className="mt-2">
                <div className="progress-bar">
                  <div className="progress-fill bg-green-500" style={{ width: '96.5%' }}></div>
                </div>
                <p className="text-xs text-green-600 mt-1">Xử lý: 96,5%</p>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <span className="text-cyan-600">🏗️</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Đầu tư công</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">520 tỷ</p>
              <p className="text-sm text-gray-500 mt-1">10 dự án</p>
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-blue-600">Chuẩn bị đầu tư</p>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <span className="text-indigo-600">💻</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600">Chuyển đổi số</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">42.840</p>
              <p className="text-sm text-gray-500 mt-1">VNeID kích hoạt</p>
              <div className="mt-2 pt-2 border-t">
                <p className="text-xs text-gray-500">Số hóa: 42.000 trang</p>
              </div>
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <h3 className="text-base font-bold text-blue-800 mb-3">📊 Đánh giá chung 2026</h3>
            <div className="grid-2 gap-4">
              <div>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold text-green-600">✓</span> Tỷ lệ xử lý phản ánh đạt 96,5%, cao hơn năm 2025 cùng kỳ (95,89%).
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold text-green-600">✓</span> Tỷ lệ hồ sơ đúng hạn cải thiện từ 99,03% lên 99,3%.
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-green-600">✓</span> An ninh trật tự ổn định, 0 vụ hình sự.
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold text-blue-600">→</span> Tiến độ kết nạp Đảng viên đang thực hiện tốt (35,35%).
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="font-semibold text-yellow-600">⚡</span> Thu ngân sách cần đẩy mạnh (15,2% KH).
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-blue-600">→</span> 10 dự án đầu tư công đang chuẩn bị triển khai.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Party Tab */}
        <div className={`tab-content ${activeTab === 'party' ? 'active' : ''}`}>
          <div className="grid-4 mb-4">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-600">👥</span>
                <span className="text-sm font-medium text-gray-600">Tổng Đảng viên</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">3.304</p>
              <p className="text-xs text-gray-500">Năm 2026</p>
            </div>
            <div className="card p-4 status-good border">
              <div className="flex items-center gap-2 mb-2">
                <span>➕</span>
                <span className="text-sm font-medium text-gray-600">Kết nạp</span>
              </div>
              <p className="text-2xl font-bold">35/99</p>
              <p className="text-xs">35,35% chỉ tiêu</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-600">📚</span>
                <span className="text-sm font-medium text-gray-600">Nguồn bồi dưỡng</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">200+</p>
              <p className="text-xs text-gray-500">Cảm tình Đảng</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-600">🏢</span>
                <span className="text-sm font-medium text-gray-600">Số lượng chi bộ</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">185</p>
              <p className="text-xs text-gray-500">Chi bộ</p>
            </div>
          </div>

          <div className="grid-2 gap-4 mb-4">
            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Biến động Đảng viên</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                  <span className="text-sm">Đầu kỳ</span>
                  <span className="font-bold text-blue-600">3.230</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <span className="text-sm">Kết nạp mới</span>
                  <span className="font-bold text-green-600">+34</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <span className="text-sm">Xin ra Đảng</span>
                  <span className="font-bold text-red-600">-5</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <span className="text-sm">Xóa tên</span>
                  <span className="font-bold text-red-600">-3</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <span className="text-sm">Khai trừ</span>
                  <span className="font-bold text-red-600">-1</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <span className="text-sm">Chuyển đến</span>
                  <span className="font-bold text-green-600">+15</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <span className="text-sm">Chuyển đi</span>
                  <span className="font-bold text-red-600">-6</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-100 rounded">
                  <span className="text-sm font-semibold">Cuối kỳ</span>
                  <span className="font-bold text-blue-700">3.264</span>
                </div>
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Nguồn phát triển Đảng viên</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Cảm tình Đảng</span>
                    <span className="font-bold">200</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-blue-500" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Học lớp nhận thức</span>
                    <span className="font-bold">150</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-blue-400" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Đề nghị kết nạp</span>
                    <span className="font-bold">60</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-blue-300" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Kết nạp</span>
                    <span className="font-bold">34</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-green-500" style={{ width: '17%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Công nhận chính thức</span>
                    <span className="font-bold">30</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-green-600" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-base font-bold text-gray-900 mb-4">Cơ cấu tuổi Đảng</h3>
            <div className="grid-5">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">150</p>
                <p className="text-xs text-gray-500">Dưới 5 năm</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">280</p>
                <p className="text-xs text-gray-500">5-10 năm</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">320</p>
                <p className="text-xs text-gray-500">10-20 năm</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">180</p>
                <p className="text-xs text-gray-500">20-30 năm</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">97</p>
                <p className="text-xs text-gray-500">Trên 30 năm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Economy Tab */}
        <div className={`tab-content ${activeTab === 'economy' ? 'active' : ''}`}>
          <div className="grid-3 mb-4">
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Kế hoạch năm</h4>
              <p className="text-2xl font-bold text-gray-900">427 tỷ</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Thực hiện</h4>
              <p className="text-2xl font-bold text-blue-600">64,9 tỷ</p>
            </div>
            <div className="card p-4 status-warning border">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Tỷ lệ</h4>
              <p className="text-2xl font-bold">15,2%</p>
              <p className="text-xs">Đang tiếp tục</p>
            </div>
          </div>

          <div className="card p-4 mb-4">
            <h3 className="text-base font-bold text-gray-900 mb-4">Chi tiết thu ngân sách (tham khảo 2025)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-3">Khoản mục</th>
                    <th className="text-right p-3">Kế hoạch</th>
                    <th className="text-right p-3">Thực hiện</th>
                    <th className="text-right p-3">Tỷ lệ</th>
                    <th className="text-center p-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3">Thu DN & tổ chức</td>
                    <td className="text-right p-3">501,76 tỷ</td>
                    <td className="text-right p-3">658,36 tỷ</td>
                    <td className="text-right p-3 text-green-600 font-semibold">131,21%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Tốt</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Thu cá nhân kinh doanh</td>
                    <td className="text-right p-3">85,39 tỷ</td>
                    <td className="text-right p-3">99,80 tỷ</td>
                    <td className="text-right p-3 text-green-600 font-semibold">116,88%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Tốt</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Lệ phí trước bạ</td>
                    <td className="text-right p-3">200 tỷ</td>
                    <td className="text-right p-3">216,41 tỷ</td>
                    <td className="text-right p-3 text-green-600 font-semibold">113,84%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Tốt</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Thuế TNCN</td>
                    <td className="text-right p-3">252,4 tỷ</td>
                    <td className="text-right p-3">378,53 tỷ</td>
                    <td className="text-right p-3 text-green-600 font-semibold">147,98%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Tốt</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Phí, lệ phí khác</td>
                    <td className="text-right p-3">25,6 tỷ</td>
                    <td className="text-right p-3">22,45 tỷ</td>
                    <td className="text-right p-3 text-yellow-600 font-semibold">87,71%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">Theo dõi</span>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Tiền sử dụng đất</td>
                    <td className="text-right p-3">144,5 tỷ</td>
                    <td className="text-right p-3">48,07 tỷ</td>
                    <td className="text-right p-3 text-red-600 font-semibold">33,26%</td>
                    <td className="text-center p-3">
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">Chậm</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-base font-bold text-gray-900 mb-4">Đầu tư công 2026 - 10 dự án (520 tỷ)</h3>
            <div className="grid-2 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-sm">Cải tạo trụ sở Đảng ủy – UBND</p>
                <p className="text-xs text-gray-500">100 tỷ - Hành chính công</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-sm">Hệ thống camera + IOC</p>
                <p className="text-xs text-gray-500">85 tỷ - Chuyển đổi số</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-sm">Nâng cấp, chỉnh trang đô thị</p>
                <p className="text-xs text-gray-500">80 tỷ - Đô thị</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-sm">Nâng cấp đường, hẻm (đợt 2)</p>
                <p className="text-xs text-gray-500">60 tỷ - Hạ tầng GT</p>
              </div>
            </div>
          </div>
        </div>

        {/* Công tác chính quyền: CCHC - Chuyển đổi số, An ninh trật tự, Phản ánh kiến nghị */}
        <div className={`tab-content ${activeTab === 'government' ? 'active' : ''}`}>
          {/* CCHC - Chuyển đổi số */}
          <h3 className="text-lg font-bold text-gray-900 mb-3 mt-2">CCHC - Chuyển đổi số</h3>
          <div className="grid-4 mb-4">
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Tổng hồ sơ</h4>
              <p className="text-2xl font-bold text-gray-900">8.318</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Trực tuyến</h4>
              <p className="text-2xl font-bold text-blue-600">1.306</p>
              <p className="text-xs text-gray-500">15,7%</p>
            </div>
            <div className="card p-4 status-good border">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Đúng hạn</h4>
              <p className="text-2xl font-bold">99,3%</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Quá hạn</h4>
              <p className="text-2xl font-bold text-green-600">0</p>
            </div>
          </div>

          <div className="grid-2 gap-4">
            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Chuyển đổi số</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">VNeID kích hoạt</span>
                  <span className="font-bold text-blue-600">42.840</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Số hóa hồ sơ</span>
                  <span className="font-bold text-blue-600">42.000 trang</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Dịch vụ mức 4</span>
                  <span className="font-bold text-blue-600">810 hồ sơ</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Tỷ lệ số hóa</span>
                  <span className="font-bold text-blue-600">35%</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Phiên CĐS cộng đồng</span>
                  <span className="font-bold text-blue-600">3 phiên</span>
                </div>
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Chỉ tiêu KTXH</h3>
              <div className="space-y-2 text-sm">
                <p>✓ Hộ gia đình văn hóa: 34.711/34.879 (99,5%)</p>
                <p>✓ Khu phố văn hóa: 91/92 (98,9%)</p>
                <p>✓ Nước sạch: 36.255 hộ (100%)</p>
                <p>✓ Thu gom rác: 100%</p>
                <p>✓ Giảm hộ cận nghèo: 21/24 (87,5%)</p>
                <p>✓ Việc làm: 2.591/2.650 (97,4%)</p>
              </div>
            </div>
          </div>

          {/* An ninh trật tự */}
          <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">An ninh trật tự</h3>
          <div className="grid-4 mb-4">
            <div className="card p-4 status-good border">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Vụ hình sự</h4>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs">Ổn định</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Tin báo xử lý</h4>
              <p className="text-2xl font-bold text-blue-600">11/12</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Va chạm GT</h4>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Cháy nhỏ</h4>
              <p className="text-2xl font-bold text-gray-900">1</p>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-base font-bold text-gray-900 mb-4">Đánh giá An ninh trật tự 2026</h3>
            <div className="grid-2 gap-4">
              <div>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="text-green-600 font-bold">✓</span> Không có vụ án hình sự nghiêm trọng
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="text-green-600 font-bold">✓</span> Tỷ lệ phạm pháp/1000 dân: 0,06 (rất thấp)
                </p>
                <p className="text-sm text-gray-700">
                  <span className="text-green-600 font-bold">✓</span> Không có TNGT chết người
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="text-blue-600 font-bold">→</span> 11/12 tin báo đã xử lý (91,7%)
                </p>
                <p className="text-sm text-gray-700 mb-2">
                  <span className="text-blue-600 font-bold">→</span> 1 va chạm giao thông nhẹ
                </p>
                <p className="text-sm text-gray-700">
                  <span className="text-blue-600 font-bold">→</span> 1 vụ cháy nhỏ, không thiệt hại
                </p>
              </div>
            </div>
          </div>

          {/* Phản ánh kiến nghị */}
          <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">Phản ánh kiến nghị</h3>
          <div className="grid-3 mb-4">
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Tổng phản ánh</h4>
              <p className="text-2xl font-bold text-gray-900">480</p>
            </div>
            <div className="card p-4">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Đã xử lý</h4>
              <p className="text-2xl font-bold text-green-600">463</p>
            </div>
            <div className="card p-4 status-good border">
              <h4 className="text-sm font-medium text-gray-600 mb-1">Tỷ lệ</h4>
              <p className="text-2xl font-bold">96,5%</p>
            </div>
          </div>

          <div className="grid-2 gap-4">
            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Phân loại phản ánh</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Đô thị</span>
                    <span className="font-bold">190</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-blue-500" style={{ width: '39.6%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Môi trường</span>
                    <span className="font-bold">120</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-green-500" style={{ width: '25%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>ANTT</span>
                    <span className="font-bold">70</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-purple-500" style={{ width: '14.6%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Hạ tầng</span>
                    <span className="font-bold">50</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-orange-500" style={{ width: '10.4%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Khác</span>
                    <span className="font-bold">50</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill bg-gray-400" style={{ width: '10.4%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-base font-bold text-gray-900 mb-4">Công tác tuyên truyền</h3>
              <div className="grid-2 gap-3">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">12</p>
                  <p className="text-sm text-gray-600">Buổi tuyên truyền</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-3xl font-bold text-green-600">38</p>
                  <p className="text-sm text-gray-600">Bài viết</p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Đánh giá:</span> Tỷ lệ xử lý phản ánh đạt 96,5%, cao hơn năm 2025 cùng kỳ (95,89%).
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 mt-auto text-center">
        <div className="pl-6 pr-6 md:pl-8 md:pr-8">
          <p className="text-sm">© 2026 Đảng ủy Phường An Lạc - Bảng Thông Tin Tổng Hợp</p>
          <p className="text-xs text-blue-100 mt-1">Cập nhật: Tháng 01/2026</p>
        </div>
      </footer>
    </div>
  );
}
