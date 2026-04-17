import ReactECharts from "echarts-for-react";
import { Icon } from "@iconify/react";
import { useHanhChinhCong } from "./useHook";
import { getRootFontSizePx } from "../../utils";

export default function HanhChinhCong() {
  const { hanhChinhCongData, thuTucHanhChinhData, chartData } = useHanhChinhCong();
  const rem = getRootFontSizePx();
  const renderHanhChinh = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Tổng số tiếp nhận */}
      <div className="bg-[#EBF0FE] border border-[#9CB4D3] p-5 rounded-2xl flex flex-col justify-between h-36 relative">
        <div>
          <div className="text-gray-500 text-lg font-medium">Tổng số tiếp nhận</div>
          <h2 className="text-4xl font-bold text-blue-600 mt-3">{hanhChinhCongData?.tiepNhan}</h2>
        </div>
        <div className="absolute top-5 right-5 text-blue-700">
          <Icon icon="solar:document-add-bold" width="2.2rem" height="2.2rem" />
        </div>
      </div>

      {/* Đã xử lý */}
      <div className="bg-[#ECF5E7] border border-[#ACCE99] p-5 rounded-2xl flex flex-col justify-between h-36 relative">
        <div>
          <div className="text-gray-500 text-lg font-medium">Đã xử lý</div>
          <h2 className="text-green-600 text-4xl font-bold mt-3">{hanhChinhCongData?.daXuLy}</h2>
        </div>
        <div className="absolute top-5 right-5 text-[#179341]">
          <Icon icon="mdi:clipboard-check" width="2.2rem" height="2.2rem" />
        </div>
      </div>

      {/* Trễ hạn */}
      <div className="bg-[#FFECEC] border border-[#F6BEBE] p-5 rounded-2xl flex flex-col justify-between h-36 relative">
        <div>
          <div className="text-gray-500 text-lg font-medium">Trễ hạn</div>
          <h2 className="text-red-700 text-4xl font-bold mt-3">{hanhChinhCongData?.treHan}</h2>
        </div>
        <div className="absolute top-5 right-5 text-red-700">
          <Icon icon="solar:clock-circle-bold" width="2.2rem" height="2.2rem" />
        </div>
      </div>

      {/* Tồn */}
      <div className="bg-[#FCF1E5] border border-[#E6C29D] p-5 rounded-2xl flex flex-col justify-between h-36 relative">
        <div>
          <div className="text-gray-500 text-lg font-medium">Tồn</div>
          <h2 className="text-teal-600 text-4xl font-bold mt-3">{hanhChinhCongData?.ton}</h2>
        </div>
        <div className="absolute top-5 right-5 text-[#E78D29]">
          <Icon icon="solar:archive-bold-duotone" width="2rem" height="2.2rem" />
        </div>
      </div>
    </div>
  );
  const renderBaoCaoThuTuc = () => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-10">
        <Icon icon="solar:clipboard-list-bold" width="2rem" height="2rem" className="text-blue-700" />
        <h3 className="text-xl font-bold text-gray-900">Báo cáo thủ tục hành chính</h3>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-12">
        {/* Dòng 1 */}
        <div>
          <div className="flex justify-between items-start gap-4 mb-3">
            <p className="text-base text-gray-500 flex-1 leading-snug">Tỷ lệ số hóa hồ sơ trong ngày (trên Tổng số đã giải quyết)</p>
            <p className="text-base font-bold whitespace-nowrap">
              {thuTucHanhChinhData?.soLuongHoSo} / {thuTucHanhChinhData?.tyLeHoSo} hồ sơ
            </p>
          </div>
          <div className="w-full h-8">
            {thuTucHanhChinhData?.soHoaOption && <ReactECharts option={thuTucHanhChinhData.soHoaOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "svg" }} />}
          </div>
        </div>

        {/* Dòng 2 */}
        <div>
          <div className="flex justify-between items-start gap-4 mb-3">
            <p className="text-base text-gray-500 flex-1 leading-snug">Tỷ lệ Thanh toán trực tuyến trong ngày (trên tổng số hồ sơ...)</p>
            <p className="text-base font-bold whitespace-nowrap">
              {thuTucHanhChinhData?.tyLeThanhToan} / {thuTucHanhChinhData?.soLuongThanhToan} hồ sơ
            </p>
          </div>
          <div className="w-full h-8">
            {thuTucHanhChinhData?.thanhToanOption && <ReactECharts option={thuTucHanhChinhData.thanhToanOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "svg" }} />}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDanhGiaOption = () => {
    if (!chartData?.danhGiaOption) return null;

    const months = Array.from({ length: 12 }, (_, i) => i + 1);

    return (
      <div className="md:col-span-12 bg-white p-4 rounded-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon icon="solar:diploma-verified-bold" width="2rem" height="2rem" className="text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Điểm đánh giá chất lượng phục vụ hành chính công</h3>
          </div>

          <select className="border rounded-lg p-3 text-base">
            {months.map((m) => (
              <option key={m} value={m}>
                Tháng {m.toString().padStart(2, "0")}/2026
              </option>
            ))}
          </select>
        </div>
        <ReactECharts option={chartData.danhGiaOption} style={{ height: `${300 / rem}rem`, width: "100%" }} />
      </div>
    );
  };
  const renderChatLuongOption = () => {
    if (!chartData?.xepHangOption) return null;

    const months = Array.from({ length: 12 }, (_, i) => i + 1);

    return (
      <div className="md:col-span-12 bg-white p-4 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon icon="solar:chart-bold" width="2rem" height="2rem" className="text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Xếp hạng chất lượng phục vụ hành chính công</h3>
          </div>

          {/* Select tháng */}
          {/* <Icon icon="solar:alt-arrow-down-bold" width="24" height="24"  style={{color: #991313}} /> */}
          <select className="border rounded-lg p-4 text-base">
            {months.map((m) => (
              <option key={m} value={m}>
                Tháng {m.toString().padStart(2, "0")}/2026
              </option>
            ))}
          </select>
        </div>

        {/* Chart */}
        <ReactECharts option={chartData.xepHangOption} style={{ height: `${300 / rem}rem`, width: "100%" }} />
      </div>
    );
  };
  return (
    <>
      <div className="md:grid-cols-12 grid-cols-1 gap-4 grid md:col-span-12">
        <div className="md:col-span-12">
          <h1 className="text-3xl font-bold text-slate-800">Hành Chính Công</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">Thứ Hai, 23/03/2026</p>
        </div>
        <div className="md:col-span-6">{renderHanhChinh()}</div>
        <div className="md:col-span-6">{renderBaoCaoThuTuc()}</div>
        {renderDanhGiaOption()}
        {renderChatLuongOption()}
      </div>
    </>
  );
}
