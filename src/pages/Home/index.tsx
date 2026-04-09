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
import TongQuanV2 from '../TongQuanV2';

export default function Home() {
  const { year, updatedTime } = useHome();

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

  if (getCurrentInfo().maDonVi === 'phuongbinhhunghoa') { // TODO: trường hợp bình hưng hòa
    return phuongBinhHungHoaRender();
  } else if (getCurrentInfo().maDonVi === 'xahoahoi') {
    return <TongQuanV2 />;
  }
  return defaultRender();
}
