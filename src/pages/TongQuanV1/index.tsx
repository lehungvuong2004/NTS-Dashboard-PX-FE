import { Icon } from '@iconify/react';
import { useTongQuanV1 } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
import TongQuanCongTacDang from "../../components/PageComponents/TongQuanCongTacDang";
import TongQuanDauTuCong from "../../components/PageComponents/TongQuanDauTuCong";
import TongQuanQuocPhongAnNinh from "../../components/PageComponents/TongQuanQuocPhongAnNinh";
import TongQuanThuNganSach from "../../components/PageComponents/TongQuanThuNganSach";
import TongQuanChiNganSach from "../../components/PageComponents/TongQuanChiNganSach";
import TongQuanHoSoHanhChinh from "../../components/PageComponents/TongQuanHoSoHanhChinh";
import TongQuanPhanAnhKienNghi from "../../components/PageComponents/TongQuanPhanAnhKienNghi";
import TongQuanBanDo from '../../components/PageComponents/TongQuanBanDo';
import TongQuanDanhGiaChung from "../../components/PageComponents/TongQuanDanhGiaChung";

export default function TongQuanV1() {
  const { year, updatedTime } = useTongQuanV1();

  const defaultRender = () => (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-1 md:grid-cols-3 gap-4">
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
      <div className="col-span-1 md:col-span-2">
        <TongQuanQuocPhongAnNinh />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanDauTuCong />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanThuNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanChiNganSach />
      </div>
      <div className="col-span-1 md:col-span-2">
        <TongQuanPhanAnhKienNghi />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanHoSoHanhChinh />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanDanhGiaChung />
      </div>
    </div>
  )

  const phuongBinhHungHoaRender = () => (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-1 md:grid-cols-3 gap-4">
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

  const phuongCauOngLanhRender = () => (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-1 md:grid-cols-3 gap-4">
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
      <div className="col-span-1 md:col-span-2">
        <TongQuanQuocPhongAnNinh />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanDauTuCong />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanThuNganSach />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanChiNganSach />
      </div>
      <div className="col-span-1 md:col-span-2">
        <TongQuanPhanAnhKienNghi />
      </div>
      <div className="col-span-1 md:col-span-1">
        <TongQuanHoSoHanhChinh />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanBanDo />
      </div>
      <div className="col-span-1 md:col-span-3">
        <TongQuanDanhGiaChung />
      </div>
    </div>
  )

  switch (getCurrentInfo()?.maDonVi ?? null) {
    case "phuongbinhhunghoa": return phuongBinhHungHoaRender();
    case "phuongcauonglanh": return phuongCauOngLanhRender();
    default: return defaultRender();
  }
}
