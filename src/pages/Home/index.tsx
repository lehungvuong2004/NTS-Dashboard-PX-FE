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
// import { ceilDiv, formatNumberVI } from '../../utils';
import TongQuanV2 from '../TongQuanV2';

export default function Home() {
  // const { data, tickerData, time, date, year, updatedTime } = useHome();
  const { data, year, updatedTime } = useHome();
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

  // const xaHoaHoiRender = () => (
  //   <div className="relative mb-16 md:mb-0 pt-14">
  //     <div className="absolute items-center bg-orange-200 h-14 -top-6 -left-8 -right-8 z-10 overflow-x-hidden">
  //       <div className="ticker h-full flex items-center whitespace-nowrap text-gray-700">
  //         {tickerData.map((item: string, index: number) => (
  //           <span key={index} className="mx-8 text-xl">{item}</span>
  //         ))}
  //       </div>
  //     </div>
  //     <div className="w-full max-w-[1480px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
  //       <div className="col-span-1 md:col-span-6 flex flex-col justify-center pr-3 border-r border-white/50">
  //         <h2 className="text-5xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
  //         {/* <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span> */}
  //       </div>
  //       <div className="col-span-1 md:col-span-6 flex flex-col justify-end text-base">
  //         <div className="text-4xl text-gray-900 text-right font-bold">{time}</div>
  //         <div className="text-xl text-gray-900 text-right">{date}</div>
  //       </div>

  //       {/* <div className="col-span-1 md:col-span-3 card flex flex-col gap-2 p-4">
  //         <div className="flex items-center justify-between">
  //           <div className="h-10 w-10 bg-red-700 rounded-lg flex items-center justify-center">
  //             <span className="text-yellow-400 text-4xl">☭</span>
  //           </div>
  //           <div className="text-gray-500 font-semibold">kết nạp: {data?.congTacDang?.soLuongDaKetNap}/{data?.congTacDang?.chiTieuKetNap}</div>
  //         </div>
  //         <h3 className="text-lg font-semibold text-gray-600">Công tác Đảng</h3>
  //       </div> */}

  //       <div className="col-span-1 md:col-span-3 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
  //             <span className="text-yellow-400 text-3xl">☭</span>
  //           </div>
  //           <span className="text-2xl font-bold text-gray-900">Công tác Đảng</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.congTacDang?.tongSoDangVien)} đảng viên</p>
  //         <p className="text-lg text-gray-500 mt-1">{data?.congTacDang?.tongSoChiBo} chi bộ</p>
  //         <div className="mt-2 pt-2 border-t">
  //           <p className="text-lg text-gray-500">Kết nạp: {data?.congTacDang?.soLuongDaKetNap}/{data?.congTacDang?.chiTieuKetNap} ({data?.congTacDang?.tyLeDaKetNap}%)</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-3 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">Thu ngân sách</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.thuNganSach?.tongSoThucHien)} {data?.thuNganSach?.donViTinh}</p>
  //         <p className="text-lg text-gray-500 mt-1">KH: {formatNumberVI(data?.thuNganSach?.tongSoKeHoach)} {data?.thuNganSach?.donViTinh}</p>
  //         <div className="mt-2">
  //           <div className="progress-bar">
  //             <div className="progress-fill bg-red-500" style={{ width: `${data?.thuNganSach?.tyLe}%` }}></div>
  //           </div>
  //           <p className="text-lg text-red-600 mt-1">{formatNumberVI(data?.thuNganSach?.tyLe) }% - Đang tiếp tục</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-3 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">Chi ngân sách</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.chiNganSach?.tongSoThucHien)} {data?.chiNganSach?.donViTinh}</p>
  //         <p className="text-lg text-gray-500 mt-1">KH: {formatNumberVI(data?.chiNganSach?.tongSoKeHoach)} {data?.chiNganSach?.donViTinh}</p>
  //         <div className="mt-2">
  //           <div className="progress-bar">
  //             <div className="progress-fill bg-yellow-500" style={{ width: `${data?.chiNganSach?.tyLe}%` }}></div>
  //           </div>
  //           <p className="text-lg text-yellow-600 mt-1">{formatNumberVI(data?.chiNganSach?.tyLe) }% - Đang tiếp tục</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-3 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="streamline:investment-selection" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">Đầu tư công</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.dauTuCong?.tongSoDauTu)} triệu</p>
  //         <p className="text-lg text-gray-500 mt-1">{data?.dauTuCong?.tongSoDuAn} dự án</p>
  //         <div className="mt-2 pt-2 border-t">
  //           <p className="text-lg text-blue-600">Đang triển khai lập dự án</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-4 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">Hồ sơ TTHC</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.hoSoHanhChinh?.tongSoHoSo)} hồ sơ</p>
  //         <p className="text-lg text-gray-500 mt-1">Đang xử lý: {data?.hoSoHanhChinh?.tongSoHoSoDangXuLy} hồ sơ</p>
  //         <div className="mt-2 pt-2 border-t">
  //           <p className="text-lg text-gray-500">Đúng hạn: {data?.hoSoHanhChinh?.tongSoHoSoDungHan} hồ sơ</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-4 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="ri:police-badge-fill" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">An ninh trật tự</span>
  //         </div>
  //         <p className={`text-2xl font-bold ${data?.anNinhTratTu?.tongSoVuHinhSu > 0 ? "text-yellow-600" : "text-green-600"}`}>{data?.anNinhTratTu?.tongSoVuHinhSu} vụ hình sự</p>
  //         <p className="text-lg text-gray-500 mt-1">{data?.anNinhTratTu?.tongSoTinBaoDaXuly}/{data?.anNinhTratTu?.tongSoTinBao} tin báo đã xử lý</p>
  //         <div className="mt-2 pt-2 border-t">
  //           <p className="text-lg text-gray-500">{data?.anNinhTratTu?.noiDung}</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-4 card p-6">
  //         <div className="flex items-center gap-4 mb-4">
  //           <Icon className="text-blue-600" icon="line-md:chat-filled" width="2rem" height="2rem" />
  //           <span className="text-2xl font-bold text-gray-900">Phản ánh kiến nghị</span>
  //         </div>
  //         <p className="text-2xl font-bold text-gray-900">{formatNumberVI(data?.phanAnhKienNghi?.tongSoPhanAnh)} phản ánh</p>
  //         <div className="mt-2">
  //           <div className="progress-bar">
  //             <div className="progress-fill bg-green-500" style={{ width: `${data?.phanAnhKienNghi?.tyLePhanAnhDaXuLy ?? 0}%` }}></div>
  //           </div>
  //           <p className="text-lg text-green-600 mt-1">Xử lý: {data?.phanAnhKienNghi?.tyLePhanAnhDaXuLy}%</p>
  //         </div>
  //       </div>

  //       <div className="col-span-1 md:col-span-12 card p-6 bg-linear-to-r! from-blue-50 to-indigo-50 border-blue-200">
  //         <h3 className="text-3xl font-bold text-blue-800 mb-4">📊 Đánh giá chung {year}</h3>
  //         <div className={`grid grid-cols-1 md:grid-cols-none md:grid-flow-col md:grid-rows-${ceilDiv(data?.danhGiaChung?.length ?? 0, 2)} gap-2 text-sm`}>
  //           {(data?.danhGiaChung ?? []).map((item: any, index: number) => (
  //             <p key={index} className="text-xl text-gray-700 mb-2">
  //               <span className={`font-semibold text-${item.color}-600`}>{item.icon}</span> {item.content}
  //             </p>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // )

  if (getCurrentInfo().maDonVi === 'phuongbinhhunghoa') { // TODO: trường hợp bình hưng hòa
    return phuongBinhHungHoaRender();
  } else if (getCurrentInfo().maDonVi === 'xahoahoi') {
    return <TongQuanV2 />;
  }
  return defaultRender();
}
