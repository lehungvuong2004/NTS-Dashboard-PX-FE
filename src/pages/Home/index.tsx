import { Icon } from '@iconify/react';
import { useHome } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
import TongQuanCongTacDang from "../../components/TongQuanPageComponents/TongQuanCongTacDang";
import TongQuanDauTuCong from "../../components/TongQuanPageComponents/TongQuanDauTuCong";
import TongQuanQuocPhongAnNinh from "../../components/TongQuanPageComponents/TongQuanQuocPhongAnNinh";
import TongQuanThuNganSach from "../../components/TongQuanPageComponents/TongQuanThuNganSach";
import TongQuanChiNganSach from "../../components/TongQuanPageComponents/TongQuanChiNganSach";
import TongQuanHoSoHanhChinh from "../../components/TongQuanPageComponents/TongQuanHoSoHanhChinh";
import TongQuanPhanAnhKienNghi from "../../components/TongQuanPageComponents/TongQuanPhanAnhKienNghi";
import TongQuanDanhGiaChung from "../../components/TongQuanPageComponents/TongQuanDanhGiaChung";
import { ceilDiv, formatNumberVI, formatToTy } from '../../utils';

export default function Home() {
  const { data, tickerData, time, date, year, updatedTime } = useHome();
  if (data === undefined) console.error("Home: data is not loaded");

  const defaultRender = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-1 flex flex-col pr-3 border-r border-white/50">
        <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
        <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-2 text-base">
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="1rem" height="1rem" />
          Hồ sơ đúng hạn:
          <span className="font-semibold text-green-600">99,3%</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-red-600" icon="zondicons:shield" width="1rem" height="1rem" />
          An ninh:
          <span className="font-semibold text-green-600">0 vụ hình sự</span>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanCongTacDang />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanDauTuCong />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanQuocPhongAnNinh />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanThuNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanChiNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanHoSoHanhChinh />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanPhanAnhKienNghi />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanDanhGiaChung />
      </div>
    </div>
  )

  const phuongBinhHungHoaRender = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-1 flex flex-col pr-3 border-r border-white/50">
        <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
        <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-2 text-base">
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="1rem" height="1rem" />
          Hồ sơ đúng hạn:
          <span className="font-semibold text-green-600">99,3%</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-red-600" icon="zondicons:shield" width="1rem" height="1rem" />
          An ninh:
          <span className="font-semibold text-green-600">0 vụ hình sự</span>
        </div>
      </div>
      {/* <div className="col-span-1 md:col-span-1">
        <TongQuanCongTacDang />
      </div> */}
      <div className="col-span-1 md:col-span-1">
        <TongQuanDauTuCong />
      </div>
      <div className="col-span-1 md:col-span-2">
        <TongQuanQuocPhongAnNinh />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanThuNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanChiNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanHoSoHanhChinh />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanPhanAnhKienNghi />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanDanhGiaChung />
      </div>
    </div>
  )

  const xaHoaHoiRender = () => (
    <div className="relative mb-16 md:mb-0 pt-12">
      <div className="absolute items-center bg-amber-300 h-12 -top-6 -left-8 -right-8 z-10 overflow-x-hidden">
        <div className="ticker h-full flex items-center whitespace-nowrap text-gray-700">
          {tickerData.map((item: string, index: number) => (
            <span key={index} className="mx-8">{item}</span>
          ))}
        </div>
      </div>
      <div className="w-full max-w-[1480px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="col-span-1 md:col-span-6 flex flex-col pr-3 border-r border-white/50">
          <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
          <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span>
        </div>
        <div className="col-span-1 md:col-span-6 flex flex-col justify-end text-base">
          <div className="text-2xl text-gray-900 text-right font-bold">{time}</div>
          <div className="text-lg text-gray-900 text-right">{date}</div>
        </div>

        <div className="col-span-1 md:col-span-3 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-red-600">☭</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Công tác Đảng</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.congTacDang?.tongSoDangVien)} đảng viên</p>
          <p className="text-sm text-gray-500 mt-1">{data?.congTacDang?.tongSoChiBo} chi bộ</p>
          <div className="mt-2 pt-2 border-t">
            <p className="text-sm text-gray-500">Kết nạp: {data?.congTacDang?.soLuongDaKetNap}/{data?.congTacDang?.chiTieuKetNap} ({data?.congTacDang?.tyLeDaKetNap}%)</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600">💰</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Thu ngân sách</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatToTy(data?.thuNganSach?.tongSoThu)}</p>
          <p className="text-sm text-gray-500 mt-1">KH: {formatToTy(data?.thuNganSach?.tongSoKH)}</p>
          <div className="mt-2">
            <div className="progress-bar">
              <div className="progress-fill bg-yellow-500" style={{ width: `${data?.thuNganSach?.tyLeDaThu}%` }}></div>
            </div>
            <p className="text-sm text-yellow-600 mt-1">15,2% - Đang tiếp tục</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600">📋</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Hồ sơ TTHC</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.hoSoHanhChinh?.tongSoHoSo)} hồ sơ</p>
          <p className="text-sm text-gray-500 mt-1">Đúng hạn: {data?.hoSoHanhChinh?.tongSoHoSoDungHan}%</p>
          <div className="mt-2 pt-2 border-t">
            <p className="text-sm text-gray-500">Online: {data?.hoSoHanhChinh?.tongSoHoSoDangXuLy} ({data?.hoSoHanhChinh?.tyLeHoSoDangXuLy}%)</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600">🛡️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">An ninh trật tự</h3>
          </div>
          <p className={`text-2xl font-bold ${data?.anNinhTratTu?.tongSoVuHinhSu > 0 ? "text-yellow-600" : "text-green-600"}`}>{data?.anNinhTratTu?.tongSoVuHinhSu} vụ hình sự</p>
          <p className="text-sm text-gray-500 mt-1">{data?.anNinhTratTu?.tongSoTinBaoDaXuly}/{data?.anNinhTratTu?.tongSoTinBao} tin báo đã xử lý</p>
          <div className="mt-2 pt-2 border-t">
            <p className="text-sm text-gray-500">{data?.anNinhTratTu?.noiDung}</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-4 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-orange-600">📢</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Phản ánh kiến nghị</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.phanAnhKienNghi?.tongSoPhanAnh)} phản ánh</p>
          <div className="mt-2">
            <div className="progress-bar">
              <div className="progress-fill bg-green-500" style={{ width: `${data?.phanAnhKienNghi?.tyLePhanAnhDaXuLy ?? 0}%` }}></div>
            </div>
            <p className="text-sm text-green-600 mt-1">Xử lý: {data?.phanAnhKienNghi?.tyLePhanAnhDaXuLy}%</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-4 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
              <span className="text-cyan-600">🏗️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Đầu tư công</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatToTy(data?.dauTuCong?.tongSoDauTu)}</p>
          <p className="text-sm text-gray-500 mt-1">{data?.dauTuCong?.tongSoDuAn} dự án</p>
          <div className="mt-2 pt-2 border-t">
            <p className="text-sm text-blue-600">Chuẩn bị đầu tư</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-4 card p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
              <span className="text-indigo-600">💻</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">Chuyển đổi số</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.chuyenDoiSo?.tongSoVneidKichHoat)}</p>
          <p className="text-sm text-gray-500 mt-1">VNeID kích hoạt</p>
          <div className="mt-2 pt-2 border-t">
            <p className="text-sm text-gray-500">Số hóa: {formatNumberVI(data?.chuyenDoiSo?.tongSosoHoa)} trang</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-12 card p-4 bg-linear-to-r! from-blue-50 to-indigo-50 border-blue-200">
          <h3 className="text-lg font-bold text-blue-800 mb-4">📊 Đánh giá chung {year}</h3>
          <div className={`grid grid-cols-1 md:grid-cols-none md:grid-flow-col md:grid-rows-${ceilDiv(data?.danhGiaChung?.length ?? 0, 2)} gap-2 text-sm`}>
            {(data?.danhGiaChung ?? []).map((item: any, index: number) => (
              <p key={index} className="text-md text-gray-700 mb-2">
                <span className={`font-semibold text-${item.color}-600`}>{item.icon}</span> {item.content}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  if (getCurrentInfo().maDonVi === 'phuongbinhhunghoa') { // TODO: trường hợp bình hưng hòa
    return phuongBinhHungHoaRender();
  } else if (getCurrentInfo().maDonVi === 'xahoahoi') {
    return xaHoaHoiRender();
  }
  return defaultRender();
}
