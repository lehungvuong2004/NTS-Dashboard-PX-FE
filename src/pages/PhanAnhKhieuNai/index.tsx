import { usePhanAnhKhieuNai } from "./useHook";
import { Icon } from "@iconify/react";  
import ReactECharts from "echarts-for-react";
import { createKhieuNaiOption } from "./useHook";
import { createKhieuNaiBarOption } from "./useHook";
export default function PhanAnhKhieuNai() {
  const {
    phanAnhKienNghiData,
    khieuNaiData,
  } = usePhanAnhKhieuNai();
  const renderPhanAnhKienNghi = () => {
  const data = phanAnhKienNghiData;
  if (!data) return null;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="ant-design:message-filled" width="2.4rem" height="2.4rem" className="text-blue-700" />
        <div className="text-2xl font-bold text-gray-800">Phản ánh kiến nghị</div>
      </div>

      <div className="flex items-center gap-4 mb-10">
        <div className="text-gray-500 text-sm whitespace-nowrap w-20 leading-tight">
          Phản ánh<br/>đã xử lý
        </div>
        <div className="flex-1 h-10 bg-[#DDFEE9] rounded-sm overflow-hidden relative rounded-r-xl">
          <div 
            className="h-full bg-[#1BAD6C] transition-all duration-500 rounded-r-xl"
            style={{ width: `${(data.daGiaiQuyet / data.tong) * 100}%` }}
          />
        </div>
        <div className="font-bold text-lg text-gray-800 whitespace-nowrap">
          {data.daGiaiQuyet}/{data.tong}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-7 h-72">
          {data.phanLoaiPhanAnhOption && (
            <ReactECharts
              option={data.phanLoaiPhanAnhOption}
              style={{ height: "100%", width: "100%" }}
            />
          )}
        </div>
        <div className="col-span-5 space-y-5">
          {data.phanLoaiPhanAnhList.map((item: any) => (
            <div key={item.phongBan} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}  />
                <span className="text-gray-600 text-lg">{item.phongBan}</span>
              </div>
              <span className="font-bold text-gray-900 text-lg">{item.tong}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

  const renderKhieuNai = () => {
    const data = khieuNaiData;
    if (!data) return null;
    const khieuNaiOption = createKhieuNaiOption(data);
    const barDangXuLyOption = createKhieuNaiBarOption(
      data.dangXuLyTrongHan,
      data.dangXuLyQuaHan,
      '#56AAE5'
    );
    const barDaXuLyOption = createKhieuNaiBarOption(
      data.daXuLyDungHan,
      data.daXuLyQuaHan,
      '#1FAF86'
    );

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="mdi:note-edit" width="2.4rem" height="2.4rem" className="text-blue-800" />
        <div className="text-2xl font-bold text-gray-900">Đơn thư khiếu nại</div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="flex flex-col items-center">
          <div className="h-64 w-full">
            <ReactECharts
              option={khieuNaiOption}
              style={{ height: "100%", width: "100%" }}
            />
          </div>
          <div className="mt-4 space-y-3 w-full px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-700" />
                <span className="text-gray-600 text-xl">Thuộc thẩm quyền</span>
              </div>
              <span className="font-bold text-gray-900">{data.thuocThamQuyen}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-400" />
                <span className="text-gray-600 text-xl">Không thuộc thẩm quyền</span>
              </div>
              <span className="font-bold text-gray-900">{data.khongThuocThamQuyen}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 border border-gray-100 rounded-2xl bg-white shadow-sm">
            <div className="font-bold text-gray-800 mb-4 text-lg">Đang xử lý</div>
            <div className="h-12 mb-4">
              <ReactECharts 
                option={barDangXuLyOption} 
                style={{ height: "100%", width: "100%" }} 
              />
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[#56AAE5]" />
                <span className="text-lg text-gray-500 font-medium">Trong hạn</span>
                <span className="font-bold text-gray-800 text-lg">({data.dangXuLyTrongHan})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-orange-500" />
                <span className="text-lg text-gray-500 font-medium">Trễ hạn</span>
                <span className="font-bold text-gray-800 text-lg">({data.dangXuLyQuaHan})</span>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-100 rounded-2xl bg-white shadow-sm">
            <div className="font-bold text-gray-800 mb-4 text-lg">Đã xử lý</div>
            <div className="h-12 mb-4">
              <ReactECharts 
                option={barDaXuLyOption} 
                style={{ height: "100%", width: "100%" }} 
              />
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[#1FAF86]" />
                <span className="text-lg text-gray-500 font-medium">Đúng hạn</span>
                <span className="font-bold text-gray-800 text-lg">({data.daXuLyDungHan})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-orange-500" />
                <span className="text-lg text-gray-500 font-medium">Quá hạn</span>
                <span className="font-bold text-gray-800 text-lg">({data.daXuLyQuaHan})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 md:mb-0">
      <div className="col-span-2 md:col-span-6 flex flex-col">
        <h2 className="text-3xl font-bold text-slate-800">Phản ánh - Khiếu nại</h2>
        <span className="text-lg">Quý 1/2026</span>
      </div>
      <div className="flex flex-col gap-4">
        {renderPhanAnhKienNghi()}
      </div>
      <div className="flex flex-col gap-4">
        {renderKhieuNai()}
      </div>
    </div>
  );
}