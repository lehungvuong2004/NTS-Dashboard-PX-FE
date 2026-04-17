import ReactECharts from "echarts-for-react";
import { Icon } from "@iconify/react";
import { useMatTranToQuoc } from "./useHook";

export default function MatTranToQuoc() {
  const { uyBanMatTranToQuoc, hoiNongDanXa, doanThanhNien, hoiPhuNu, hoiCuuChienBinh } = useMatTranToQuoc();

  const renderMatTranToQuoc = () => {
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm h-full">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:shield-user-bold" width="2rem" height="2rem" className="text-blue-700" />
          <h3 className="text-blue-900 font-bold uppercase text-xl">Ủy ban MTTQVN xã</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#FCF1E5] p-4 rounded-xl border border-[#E6C29D]">
            <div className="flex justify-between items-center">
              <p className="text-base text-gray-600 max-w-[50%]">Công tác an sinh xã hội đã tặng</p>

              <div className="bg-orange-100 p-2 rounded-lg">
                <Icon icon="solar:users-group-two-rounded-bold" width="2rem" height="2rem" className="text-orange-600" />
              </div>
            </div>
            <p className="text-4xl font-extrabold text-[#E78D29]">
              {uyBanMatTranToQuoc?.raw?.anSinhXaHoi}
              <span className="text-base ml-1">quà</span>
            </p>
            <div className="mt-2 inline-block bg-white px-3 py-1 rounded-full text-sm text-gray-500">Trị giá 1.041 triệu đồng</div>
          </div>
          <div className="bg-[#ECF5E7] p-4 rounded-xl border border-[#ACCE99]">
            <div className="flex justify-between items-center">
              <p className="text-base text-gray-600 max-w-[50%]">Tổng số Ban công tác mặt trận ấp</p>
              <div className="bg-green-100 p-2 rounded-lg">
                <Icon icon="mdi:diploma" width="2rem" height="2rem" className="text-green-600" />
              </div>
            </div>
            <p className="text-4xl font-bold text-[#179341] mt-2">{uyBanMatTranToQuoc?.raw?.tongBanCongTac}</p>
          </div>
        </div>

        <div className="border rounded-xl p-4 mb-6 border-[#D2DBE1]">
          <p className="text-lg text-gray-700 mb-3">Nhà Đại đoàn kết</p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#D9EAFE] rounded-xl p-4 text-green-700 relative border-l-4 border-[#2574D0]">
              <Icon icon="heroicons:arrow-trending-up-solid" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100" />
              <div className="text-base font-bold uppercase mb-1">XÂY MỚI</div>
              <div className="text-3xl font-bold">{uyBanMatTranToQuoc?.raw?.xayMoi} căn</div>
            </div>
            <div className="bg-[#FFECEC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#DB353A]">
              <Icon icon="heroicons:arrow-trending-down-solid" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100" />
              <div className="text-base font-bold uppercase mb-1">SỬA CHỮA</div>
              <div className="text-3xl font-bold">{uyBanMatTranToQuoc?.raw?.suaChua} căn</div>
            </div>
          </div>
        </div>

        <div className="border border-gray-200 border-dashed mb-4"></div>
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Quỹ Vì người nghèo</span>
            <div className="flex-1 flex items-center">{uyBanMatTranToQuoc?.charts && <ReactECharts option={uyBanMatTranToQuoc.charts.quyNgheo} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {uyBanMatTranToQuoc?.raw?.quyNguoiNgheo}/ <span>{uyBanMatTranToQuoc?.raw?.tongquyNguoiNgheo}</span> triệu
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Giảm</span>
            <div className="flex-1 flex items-center">{uyBanMatTranToQuoc?.charts && <ReactECharts option={uyBanMatTranToQuoc.charts.bienDao} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700  whitespace-nowrap ml-auto">
              {uyBanMatTranToQuoc?.raw?.bienDao}/ <span> {uyBanMatTranToQuoc?.raw?.tongBienDao} triệu </span>
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderHoiNongDan = () => {
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm h-full">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="material-symbols:badge" width="2rem" height="2rem" className="text-blue-700" />
          <h3 className="text-blue-900 font-bold uppercase text-xl">Hội nông dân xã</h3>
        </div>

        <div className="flex border rounded-lg mb-6 overflow-hidden text-center bg-gray-50/50 border-gray-200">
          <div className="flex-1 py-3 border-r border-r-gray-200">
            <p className="text-base text-gray-600 uppercase">TỔNG SỐ CHI HỘI</p>
            <p className="text-xl font-bold text-gray-800">{hoiNongDanXa?.raw?.chiHoi}</p>
          </div>
          <div className="flex-1 py-3">
            <p className="text-base text-gray-400 uppercase">TỔNG SỐ HỘI VIÊN</p>
            <p className="text-xl font-bold text-gray-800">{hoiNongDanXa?.raw?.tongChiHoi} hội viên</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Chỉ tiêu phát triển</span>
            <div className="flex-1 flex items-center">{hoiNongDanXa?.charts && <ReactECharts option={hoiNongDanXa.charts.phatTrien} style={{ height: "50%", width: "100%" }} />}</div>

            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {hoiNongDanXa?.raw?.chiTieuPhatTrien}/{hoiNongDanXa?.raw?.tongchiTieuPhatTrien} hội viên
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Giảm</span>
            <div className="flex-1 flex items-center">{hoiNongDanXa?.charts && <ReactECharts option={hoiNongDanXa.charts.giam} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">{hoiNongDanXa?.raw?.tongGiam} hội viên</span>
          </div>
        </div>

        <div className="border border-gray-200 border-dashed"></div>
        <p className="text-base font-bold  my-4">Nguồn vốn vay từ Quỹ hỗ trợ nông dân</p>
        <div className="mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-[#DDFEE9] rounded-xl p-4  relative border-l-4 border-[#179341] text-left">
              <Icon icon="solar:hand-money-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100 hidden md:block" />
              <p className="text-base font-bold text-green-700 uppercase">Dự án</p>
              <p className="text-2xl font-bold  mt-1">{hoiNongDanXa?.raw?.quyNongDanDuAn}</p>
            </div>

            <div className="bg-[#FFEFDC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#EC6F49] text-left ">
              <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100 hidden md:block" />
              <p className="text-base font-bold text-orange-700 uppercase">TỔNG SỐ HỘ VAY</p>
              <p className="text-2xl font-bold  mt-1">{hoiNongDanXa?.raw?.quyNongDanTongHoVay}</p>
            </div>
            <div className="bg-[#D9EAFE] rounded-xl p-4 text-[#0D52A1] relative border-l-4 border-[#2574D0] text-left">
              <Icon icon="solar:banknote-2-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-[#2574D0] text-[#D9EAFE] hidden md:block" />
              <p className="text-base font-bold text-blue-700 uppercase">TỔNG SỐ TIỀN</p>
              <p className="text-2xl font-bold mt-1">{hoiNongDanXa?.raw?.quyNongDanTongSoTien} tỷ</p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-base font-bold my-4">Nguồn vốn vay từ Ngân hàng chính sách xã hội</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-[#DDFEE9] rounded-xl p-4 relative border-l-4 border-[#179341] text-left">
              <Icon icon="solar:hand-money-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100 hidden md:block" />
              <p className="text-base font-bold text-green-700 uppercase">Tổ vay vốn</p>
              <p className="text-2xl font-bold mt-1">{hoiNongDanXa?.raw?.cSxhVayVon}</p>
            </div>

            <div className="bg-[#FFEFDC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#EC6F49] text-left ">
              <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100 hidden md:block" />
              <p className="text-base font-bold text-orange-700 uppercase">TỔNG SỐ HỘ VAY</p>
              <p className="text-2xl font-bold mt-1">{hoiNongDanXa?.raw?.cSxhtongSoVay}</p>
            </div>
            <div className="bg-[#D9EAFE] rounded-xl p-4 text-[#0D52A1] relative border-l-4 border-[#2574D0] text-left">
              <Icon icon="solar:banknote-2-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-[#2574D0] text-[#D9EAFE] hidden md:block" />
              <p className="text-base font-bold text-blue-700 uppercase">TỔNG SỐ TIỀN</p>
              <p className="text-2xl font-bold mt-1">{hoiNongDanXa?.raw?.cSxhTongSoTien} tỷ</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHoiPhuNuComp = () => {
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm h-full">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:users-group-two-rounded-bold" width="2rem" height="2rem" className="text-blue-700" />
          <h3 className="text-blue-900 font-bold uppercase text-xl">Hội Liên hiệp phụ nữ xã</h3>
        </div>
        <div className="flex border rounded-lg mb-4 overflow-hidden text-center bg-gray-50 border-gray-200">
          <div className="flex-1 py-2 border-r border-r-gray-200">
            <p className="text-base text-gray-600 uppercase">TỔNG SỐ CHI HỘI</p>
            <p className="font-bold text-xl">{hoiPhuNu?.raw?.tongChiHoi}</p>
          </div>
          <div className="flex-1 py-2">
            <p className="text-base text-gray-600 uppercase">TỔNG SỐ HỘI VIÊN</p>
            <p className="font-bold text-xl">{hoiPhuNu?.raw?.tongHoiVien} hội viên</p>
          </div>
        </div>
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Chỉ tiêu phát triển</span>
            <div className="flex-1 flex items-center">{hoiPhuNu?.charts && <ReactECharts option={hoiPhuNu.charts.phatTrien} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {hoiPhuNu?.raw?.phatTrienHoiVien}/<span>{hoiPhuNu?.raw?.tongPhatTrienHoiVien} hội viên</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Giảm</span>
            <div className="flex-1 flex items-center">{hoiPhuNu?.charts && <ReactECharts option={hoiPhuNu.charts.giam} style={{ height: "50%", width: "100%" }} />}</div>

            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {hoiPhuNu?.raw?.giam}/<span>{hoiPhuNu?.raw?.tongGiam} hội viên</span>
            </span>
          </div>
        </div>

        <div className="border border-gray-200 border-dashed"></div>
        <p className="font-bold text-base my-4">Nguồn vốn vay từ Ngân hàng chính sách xã hội</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-[#DDFEE9] rounded-xl p-4  relative border-l-4 border-[#179341] text-left">
            <Icon icon="solar:hand-money-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100 hidden md:block" />
            <p className="text-base font-bold text-green-700">TỔ VAY VỐN</p>
            <p className="text-2xl font-bold">{hoiPhuNu?.raw?.toVayVon}</p>
          </div>
          <div className="bg-[#FFEFDC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#EC6F49] text-left  ">
            <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100 hidden md:block" />
            <p className="text-base font-bold text-orange-700">TỔNG SỐ HỘ VAY</p>
            <p className="text-2xl font-bold">{hoiPhuNu?.raw?.tongSoHoVay}</p>
          </div>
          <div className="bg-[#D9EAFE] rounded-xl p-4 text-[#0D52A1] relative border-l-4 border-[#2574D0] text-left">
            <Icon icon="solar:banknote-2-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-[#2574D0] text-[#D9EAFE] hidden md:block" />
            <p className="text-base font-bold text-blue-700">TỔNG SỐ TIỀN</p>
            <p className="text-2xl font-bold">{hoiPhuNu?.raw?.tongSoTien} tỷ</p>
          </div>
        </div>
      </div>
    );
  };

  const renderCuuChienBinhComp = () => {
    return (
      <div className="bg-white p-5 rounded-xl shadow-sm h-full">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="material-symbols:badge" width="2rem" height="2rem" className="text-blue-700" />
          <h3 className="text-blue-900 font-bold uppercase text-xl">Hội cựu chiến binh xã</h3>
        </div>
        <div className="flex border border-gray-200 rounded-lg mb-4 overflow-hidden text-center ">
          <div className="flex-1 py-2 border-r border-r-gray-200">
            <p className="text-base text-gray-400">TỔNG SỐ CHI HỘI</p>
            <p className="font-bold text-xl">{hoiCuuChienBinh?.raw?.tongChiHoi}</p>
          </div>
          <div className="flex-1 py-2">
            <p className="text-base text-gray-400">TỔNG SỐ HỘI VIÊN</p>
            <p className="font-bold text-xl">{hoiCuuChienBinh?.raw?.tongHoiVien} hội viên</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Chỉ tiêu phát triển</span>
            <div className="flex-1 flex items-center">{hoiCuuChienBinh?.charts && <ReactECharts option={hoiCuuChienBinh.charts.phatTrien} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {hoiCuuChienBinh?.raw?.phatTrienHoiVien}/{hoiCuuChienBinh?.raw?.tongPhatTrienHoiVien} hội viên
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Giảm</span>
            <div className="flex-1 flex items-center">{hoiCuuChienBinh?.charts && <ReactECharts option={hoiCuuChienBinh.charts.giam} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 w-24 text-right">{hoiCuuChienBinh?.raw?.giam} hội viên</span>
          </div>
        </div>
        <div className="border border-gray-200 border-dashed"></div>
        <p className="text-base font-bold my-4">Nguồn vốn vay từ Ngân hàng chính sách xã hội</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#DDFEE9] rounded-xl p-4 relative border-l-4 border-[#179341] text-left">
            <Icon icon="solar:hand-money-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100 hidden md:block" />
            <p className="text-base font-bold text-green-700">TỔ VAY VỐN</p>
            <p className="text-2xl font-bold">{hoiCuuChienBinh?.raw?.toVayVon}</p>
          </div>
          <div className="bg-[#FFEFDC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#EC6F49] text-left">
            <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100 hidden md:block" />
            <p className="text-base font-bold text-orange-700">TỔNG SỐ HỘ VAY</p>
            <p className="text-2xl font-bold">{hoiCuuChienBinh?.raw?.tongSoHoVay}</p>
          </div>
          <div className="bg-[#D9EAFE] rounded-xl p-4 text-[#0D52A1] relative border-l-4 border-[#2574D0] text-left ">
            <Icon icon="solar:banknote-2-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-[#2574D0] text-[#D9EAFE] hidden md:block" />
            <p className="text-base font-bold text-blue-700">TỔNG SỐ TIỀN</p>
            <p className="text-2xl font-bold">{hoiCuuChienBinh?.raw?.tongSoTien} tỷ</p>
          </div>
        </div>
      </div>
    );
  };

  const renderDoanThanhNienComp = () => {
    return (
      <div className="bg-white p-5 rounded-xl  shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:health-bold" width="2rem" height="2rem" className="text-blue-700" />
          <h3 className="text-blue-900 font-bold uppercase text-xl">Đoàn thanh niên xã</h3>
        </div>
        <div className="flex border rounded-lg mb-4 text-center bg-gray-50 border-gray-200">
          <div className="flex-1 py-2 border-r border-r-gray-200">
            <p className="text-base text-gray-600">TỔNG SỐ CHI ĐOÀN</p>
            <p className="text-2xl font-bold">{doanThanhNien?.raw?.tongChiHoi}</p>
          </div>
          <div className="flex-1 py-2">
            <p className="text-base text-gray-600">TỔNG SỐ ĐOÀN VIÊN</p>
            <p className="text-2xl font-bold">{doanThanhNien?.raw?.tongHoiVien} đoàn viên</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Phát triển đoàn viên</span>
            <div className="flex-1 flex items-center">{doanThanhNien?.charts && <ReactECharts option={doanThanhNien.charts.phatTrien} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">
              {doanThanhNien?.raw?.phatTrienHoiVien}/{doanThanhNien?.raw?.tongPhatTrienHoiVien} đoàn viên
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-base text-gray-500 w-28 leading-tight">Giảm</span>
            <div className="flex-1 flex items-center">{doanThanhNien?.charts && <ReactECharts option={doanThanhNien.charts.giam} style={{ height: "50%", width: "100%" }} />}</div>
            <span className="text-base font-bold text-gray-700 whitespace-nowrap ml-auto">{doanThanhNien?.raw?.giam} đoàn viên</span>
          </div>
        </div>

        <div className="border border-gray-200 border-dashed"></div>
        <p className="font-bold text-base my-4">Nguồn vốn vay từ Ngân hàng chính sách xã hội</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#DDFEE9] rounded-xl p-4 relative border-l-4 border-[#179341] text-left">
            <Icon icon="solar:hand-money-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100 hidden md:block " />
            <p className="text-base font-bold text-green-700">TỔ VAY VỐN</p>
            <p className="text-2xl font-bold">{doanThanhNien?.raw?.toVayVon}</p>
          </div>

          <div className="bg-[#FFEFDC] rounded-xl p-4 text-red-700 relative border-l-4 border-[#EC6F49] text-left">
            <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100 hidden md:block" />
            <p className="text-base font-bold text-orange-700">TỔNG SỐ HỘ VAY</p>
            <p className="text-2xl font-bold">{doanThanhNien?.raw?.tongSoHoVay}</p>
          </div>
          <div className="bg-[#D9EAFE] rounded-xl p-4 text-[#0D52A1] relative border-l-4 border-[#2574D0] text-left">
            <Icon icon="solar:banknote-2-bold" width="2rem" height="2rem" className="absolute top-3 right-3 rounded-lg p-1 bg-[#2574D0] text-[#D9EAFE] hidden md:block" />
            <p className="text-base font-bold text-blue-700">TỔNG SỐ TIỀN</p>
            <p className="text-2xl font-bold">{doanThanhNien?.raw?.tongSoTien} tỷ</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-slate-800">Mặt trận Tổ quốc</h1>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">Thứ Hai, 23/03/2026</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {renderMatTranToQuoc()}
        {renderHoiNongDan()}
        {renderHoiPhuNuComp()}
        {renderCuuChienBinhComp()}
        {renderDoanThanhNienComp()}
      </div>
    </>
  );
}
