export default function KinhTeXaHoi() {
  return (
    <div>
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
  );
}