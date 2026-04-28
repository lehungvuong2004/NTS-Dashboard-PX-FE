import { Icon } from "@iconify/react";
import { useChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh } from "./useHook";
import ReactECharts from "echarts-for-react";
export default function ChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh() {
  const {
    // dauTuCongData,
    chuyenDoiSoData,
    tthccData,
    hoSoHanhChinhData,
  } = useChiTieuNghiQuyetDaiHoiChiTieuChuyenDoiSoCaiCachHanhChinh();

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
      <div className="flex flex-1 flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4 h-full">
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

  const renderChuyenDoiSo = () => (
    <div className=" bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:server-square-update-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-900">Chuyển đổi số</div>
      </div>
      <div className="space-y-2 mb-6 text-base">
        <div className="flex justify-between items-center">
          <span className="text-gray-700 text-base">VNEID kích hoạt</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.vneidKichHoat ?? "---"}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Số hóa hồ sơ</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.soHoaHoSo ?? "---"} trang</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Dịch vụ mức 4</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.dichVuMuc4 ?? "---"} hồ sơ</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Tỷ lệ số hóa</span>
          <span className="font-semibold text-emerald-600 text-base">{chuyenDoiSoData?.tyLeSoHoa ?? "---"}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Phiên CDS cộng đồng</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.phienCdsCongDong ?? "---"} phiên</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-1 md:grid-cols-6 gap-4">
      <div className="md:col-span-3">{renderTTHCC()}</div>
      <div className="md:col-span-3">{renderHoSoHanhChinh()}</div>
      <div className="md:col-span-3">{renderChuyenDoiSo()}</div>
    </div>
  );
}
