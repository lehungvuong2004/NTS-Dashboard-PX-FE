export default function CongTacDang() {
  return (
    <div>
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
  );
}