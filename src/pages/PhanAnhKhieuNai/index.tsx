import { usePhanAnhKhieuNai } from "./useHook";
import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";

export default function PhanAnhKhieuNai() {
  const { donThukhieuNaiData, phanAnhKienNghiData } = usePhanAnhKhieuNai();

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
    <div className="px-4 md:px-8 py-4 md:py-6 mb-16 md:mb-0 grid grid-cols-1 md:grid-cols-2 gap-6">
      {renderPhanAnhKienNghi()}
      {renderDonThuKhieuNai()}
    </div>
  );
}
