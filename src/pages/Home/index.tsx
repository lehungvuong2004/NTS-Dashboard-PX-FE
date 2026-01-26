export default function Home() {
  return (
    <div>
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

      <div className="card p-4 bg-linear-to-r from-blue-50 to-indigo-50 border-blue-200">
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
  );
}
