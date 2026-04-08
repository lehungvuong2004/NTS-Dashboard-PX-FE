import { Icon } from "@iconify/react";
import { useHanhChinhCong } from "./useHook";
// import { formatNumberVI } from "../../utils";
import ReactECharts from "echarts-for-react";
import {  createBarOption } from "./useHook";
// import PeriodFilterDropdown from "../../components/PeriodFilterDropdown";

export default function HanhChinhCong() {
  const { cchcChuyenDoiSoData, tthccList, tthccOption, hoSoHanhChinhData } = useHanhChinhCong();

  const renderTTHCC = () => (
    <div className="col-span-1 md:col-span-2 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Thủ tục hành chính</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="col-span-1 md:col-span-3 min-h-[280px]">
          {tthccOption != null && <ReactECharts option={tthccOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col">
          {tthccList.map((item: any, index: number) => {
            let statusTextClass = "";
            let statusBgClass = "";
            if (item.tyLe >= 80) {
              statusTextClass = "text-green-600";
              statusBgClass = "bg-green-50";
            } else if (item.tyLe >= 50) {
              statusTextClass = "text-amber-600";
              statusBgClass = "bg-amber-50";
            } else {
              statusTextClass = "text-red-600";
              statusBgClass = "bg-red-50";
            }
            return (
              <div key={item.loai} className={`flex justify-between items-center py-2 ${index !== 0 ? "border-t border-t-gray-200" : ""}`}>
                <div className="flex flex-col gap-1">
                  <div className="font-semibold text-gray-900">{item.loai}</div>
                  {/* <div className="text-sm text-gray-500">{formatNumberVI(item.soLuong)}</div> */}
                </div>
                <div className="flex items-center justify-end gap-2">
                  <div className={`text-sm font-bold ${statusTextClass} ${statusBgClass}`}>{item.soLuong}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderHoSoHanhChinh = () => {
    const data = hoSoHanhChinhData;
    return (
      <div className="col-span-1 p-6 bg-white rounded-2xl shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Icon className="text-white" icon="solar:chart-square-bold" width="1.2rem" height="1.2rem" />
          </div>
          <span className="text-xl font-bold text-gray-800">Hồ sơ hành chính</span>
        </div>
        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            <ReactECharts option={ 
              createBarOption(data?.dangXuLy || 0, data?.daXuLy || 0, "#2E7AE0", "#56AAE5")} 
              style={{ height: "100%", width: "100%" }} 
              opts={{ renderer: "canvas" }} />
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-600"></span>
              <span className="text-sm">Đang giải quyết</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-400"></span>
              <span className="text-sm">Đã giải quyết</span>
            </div>
          </div>
        </div>

        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            <ReactECharts option={
              createBarOption(data?.dungHan || 0, data?.quaHan || 0, "#1BAD6C", "#EC6F49")} 
              style={{ height: "100%", width: "100%" }} 
              opts={{ renderer: "canvas" }} />
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
              <span className="text-sm">Đúng hạn</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-orange-500"></span>
              <span className="text-sm">Trễ hạn</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderChuyenDoiSo = () => (
    <div className="col-span-1 md:col-span-1 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Chuyển đổi số</div>
      </div>
      {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
        <div className="flex items-center gap-3">
          <Icon icon="solar:folder-with-files-outline" width="2rem" height="2rem" className="text-gray-500" />
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">TỔNG HỒ SƠ</div>
            <div className="text-3xl font-bold text-gray-900">{cchcChuyenDoiSoData?.tongSoHoSo ?? '---'}</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeDungHan ?? '---'}% Đúng hạn</span>
          <span className="font-semibold text-red-600">{cchcChuyenDoiSoData?.tyLeQuaHan ?? '---'}% Quá hạn</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-800 uppercase tracking-wide">
            <Icon icon="mdi:earth" width="1rem" height="1rem" />
            XỬ LÝ ĐÚNG HẠN
          </div>
          <div className="text-2xl font-bold text-blue-700">{cchcChuyenDoiSoData?.tongSoXuLyDungHan ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-red-50 rounded-xl border border-red-200 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-red-600 uppercase tracking-wide">
            <Icon icon="mdi:office-building-outline" width="1rem" height="1rem" />
            XỬ LÝ QUÁ HẠN
          </div>
          <div className="text-2xl font-bold text-red-800">{cchcChuyenDoiSoData?.tongSoXuLyQuaHan ?? '---'}</div>
        </div>
      </div>
      <div className="text-base font-bold text-gray-900 mb-3">Chuyển đổi số</div> */}
      <div className="space-y-2 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-700">VNEID kích hoạt</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.vneidKichHoat ?? "---"}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Số hóa hồ sơ</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.soHoaHoSo ?? "---"} trang</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Dịch vụ mức 4</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.dichVuMuc4 ?? "---"} hồ sơ</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Tỷ lệ số hóa</span>
          <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeSoHoa ?? "---"}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Phiên CDS cộng đồng</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.phienCdsCongDong ?? "---"} phiên</span>
        </div>
      </div>
      {/* <div className="text-base font-bold text-gray-900 mb-3">Chỉ tiêu KTXH</div>
      {cchcChuyenDoiSoData?.chiTieuKTXH.map((item: any) => (
        <li key={item} className="flex items-start gap-2">
          <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
          <span>{item}</span>
        </li>
      ))} */}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-2 flex flex-col">
        <h2 className="text-3xl font-bold text-slate-800">Hành chính công</h2>
        {/* <PeriodFilterDropdown /> */}
      </div>
      {renderTTHCC()}
      {renderHoSoHanhChinh()}
      {renderChuyenDoiSo()}
    </div>
  );
}
