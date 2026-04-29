import { Icon } from "@iconify/react";
import { useHanhChinhCongV2 } from "./useHook";
import ReactECharts from "echarts-for-react";

const HanhChinhCongV2 = () => {
  const { tthccData, hoSoHanhChinhData, phanAnhKienNghiData, donThukhieuNaiData, dataTable } = useHanhChinhCongV2();
  const arrayTable = [
    { id: 1, name: "STT" },
    { id: 2, name: "Tiến độ giải quyết" },
    { id: 3, name: "Dịch vụ trực tuyến" },
    { id: 4, name: "Mức độ hài lòng" },
    { id: 5, name: "Số hóa hồ sơ" },
    { id: 6, name: "Tổng điểm" },
  ];
  const renderFiltersTable = () => {
    const getScoreColor = (score: number) => {
      if (score >= 80) return "bg-green-600";
      if (score >= 50) return "bg-yellow-400";
      if (score >= 30) return "bg-orange-400";
      return "bg-red-500";
    };

    if (!dataTable) return null;

    return (
      <>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 overflow-hidden">
          <div className="flex flex-wrap gap-6 mb-4 md:right-0">
            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-gray-600">Nhóm chỉ tiêu</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white min-w-45 outline-none">
                <option>Tổng hợp</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-gray-600">Loại thời gian</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white min-w-45 outline-none">
                <option>Năm</option>
                <option>Quý</option>
                <option>Tháng</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-gray-600">Năm</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white min-w-35 outline-none">
                <option>2026</option>
                <option>2025</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-base font-medium text-gray-600">Tỉnh/thành phố</label>
              <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white min-w-45 outline-none">
                <option>Cả nước</option>
                <option>Vĩnh Long</option>
              </select>
            </div>
          </div>

          <div className="text-base text-gray-500 mb-4 px-1">Kết quả đánh giá Bộ chỉ số phục vụ người dân, doanh nghiệp</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  {arrayTable.map((col) => (
                    <th key={col.id} className="px-4 py-3 text-center font-bold text-base border border-gray-200 text-gray-700">
                      {col.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-100 transition-colors">
                  <td className="px-4 py-3 text-center text-base border border-gray-200">1</td>
                  <td className="px-4 py-3 text-center text-base border border-gray-200">{dataTable.tienDoGiaiQuyet}</td>
                  <td className="px-4 py-3 text-center text-base border border-gray-200">{dataTable.dichVuTrucTuyen}</td>
                  <td className="px-4 py-3 text-center text-base border border-gray-200">{dataTable.mucDoHaiLong}</td>
                  <td className="px-4 py-3 text-center text-base border border-gray-200">{dataTable.soHoSoHoa}</td>
                  <td className="px-4 py-3 text-center text-base border border-gray-200">
                    <span className={`text-white px-3 py-1 rounded font-bold ${getScoreColor(dataTable.tongDiem)}`}>{dataTable.tongDiem}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };

  const renderTTHCC = () => (
    <div className="flex flex-1 flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-900">Thủ tục hành chính</div>
      </div>
      <div className="col-span-1 md:col-span-3 h-60">
        {tthccData?.option != null && <ReactECharts option={tthccData.option ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
      </div>
      <div className="col-span-1 md:col-span-2 flex flex-col">
        {tthccData?.list.map((item: any, index: number) => (
          <div key={item.loai} className={`flex justify-between items-center py-2 ${index !== 0 ? "border-t border-t-gray-200" : ""}`}>
            <div className="flex flex-col gap-1">
              <div className="font-semibold text-gray-900 text-base">{item.loai}</div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <div className={`text-base font-bold text-blue-800 `}>{item.soLuong}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHoSoHanhChinh = () => {
    const data = hoSoHanhChinhData;
    return (
      <div className="flex flex-1 flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-2">
          <Icon icon="solar:document-add-bold" width="2rem" height="2rem" className="text-blue-800/85" />

          <span className="text-xl font-bold text-gray-800">Hồ sơ hành chính</span>
        </div>
        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            {data?.daDangXuLyOption != null && <ReactECharts option={data.daDangXuLyOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-600"></span>
              <span className="text-base">Đang giải quyết</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-400"></span>
              <span className="text-base">Đã giải quyết</span>
            </div>
          </div>
        </div>

        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            {data?.dungQuaHanOption != null && <ReactECharts option={data.dungQuaHanOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
              <span className="text-base">Đúng hạn</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-orange-500"></span>
              <span className="text-base">Trễ hạn</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPhanAnhKienNghi = () => (
    <div className="flex flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="ant-design:message-filled" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-800">Phản ánh kiến nghị</div>
      </div>
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-7 h-72">
          {phanAnhKienNghiData?.phanLoaiPhanAnhOption && <ReactECharts option={phanAnhKienNghiData?.phanLoaiPhanAnhOption} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-5 space-y-5">
          {phanAnhKienNghiData?.phanLoaiPhanAnhList.map((item: any) => (
            <div key={item.maphongBan} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600 text-base">{item.tenPhongBan}</span>
              </div>
              <span className="font-bold text-gray-900 text-base">{item.tong}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-gray-500 font-medium text-base whitespace-nowrap leading-tight">Phản ánh đã xử lý</div>
        <div className="flex-1 h-10 bg-[#DDFEE9] rounded-sm overflow-hidden relative rounded-r-xl">
          <div className="h-full bg-[#1BAD6C] transition-all duration-500 rounded-r-xl" style={{ width: `${(phanAnhKienNghiData?.daGiaiQuyet / phanAnhKienNghiData?.tong) * 100}%` }} />
        </div>
        <div className="font-bold text-lg text-gray-800 whitespace-nowrap">
          {phanAnhKienNghiData?.daGiaiQuyet}/{phanAnhKienNghiData?.tong}
        </div>
      </div>
    </div>
  );

  const renderDonThuKhieuNai = () => {
    return (
      <div className="h-full bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-6">
          <Icon icon="mdi:note-edit" width="2rem" height="2rem" className="text-blue-800/85" />
          <div className="text-xl font-bold text-gray-900">Đơn thư khiếu nại</div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center">
            <div className="h-64 w-full">{donThukhieuNaiData?.khieuNaiOption && <ReactECharts option={donThukhieuNaiData?.khieuNaiOption} style={{ height: "100%", width: "100%" }} />}</div>
            <div className="mt-4 space-y-3 w-full px-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-700" />
                  <span className="text-gray-600 text-base">Thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{donThukhieuNaiData?.thuocThamQuyen}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-400" />
                  <span className="text-gray-600 text-base">Không thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{donThukhieuNaiData?.khongThuocThamQuyen}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 border border-gray-100 rounded-2xl ">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đang xử lý</div>
              <div className="h-12 mb-4">{donThukhieuNaiData?.barDangXuLyOption && <ReactECharts option={donThukhieuNaiData?.barDangXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#56AAE5]" />
                  <span className="text-base text-gray-500 font-medium">Trong hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.dangXuLyTrongHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-base text-gray-500 font-medium">Trễ hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.dangXuLyQuaHan})</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-gray-100 rounded-2xl">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đã xử lý</div>
              <div className="h-12 mb-4">{donThukhieuNaiData?.barDaXuLyOption && <ReactECharts option={donThukhieuNaiData?.barDaXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#1FAF86]" />
                  <span className="text-base text-gray-500 font-medium">Đúng hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.daXuLyDungHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-base text-gray-500 font-medium">Quá hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.daXuLyQuaHan})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="grid md:grid-cols-2 gap-4 grid-cols-1 px-4 md:px-8 md:pb-0 pb-48 py-4 md:py-6 ">
      <div className="md:col-span-2">{renderFiltersTable()}</div>
      {renderTTHCC()}
      {renderHoSoHanhChinh()}
      {renderPhanAnhKienNghi()}
      {renderDonThuKhieuNai()}
    </div>
  );
};
export default HanhChinhCongV2;
