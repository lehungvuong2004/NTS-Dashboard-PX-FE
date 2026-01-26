export default function CongTacChinhQuyen() {
  return (
    <div>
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
  );
}