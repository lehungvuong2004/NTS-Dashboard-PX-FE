import { usePhanAnhKhieuNai } from "./useHook";
import { Icon } from "@iconify/react";  
import ReactECharts from "echarts-for-react";
export default function PhanAnhKhieuNai() {
   const {
      phanAnhKienNghiData,
      khieuNaiData,
    } = usePhanAnhKhieuNai();
    const renderPhanAnhKienNghi = () => (
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="line-md:chat-bubble" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Phản ánh kiến nghị</div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1 flex flex-col gap-2 bg-blue-50 rounded-lg border border-blue-100 p-4">
            <div className="text-sm text-gray-600">TỔNG SỐ PHẢN ÁNH</div>
            <div className="text-5xl font-bold text-blue-600">{phanAnhKienNghiData?.tongSoPhanAnh ?? '---'}</div>
          </div>
          <div className="col-span-1 flex flex-col gap-2 bg-green-50 rounded-lg border border-green-100 p-4">
            <div className="text-sm text-gray-600">ĐÃ XỬ LÝ</div>
            <div className="text-5xl font-bold text-green-600">
              {phanAnhKienNghiData?.daXuLy ?? '---'}
              {' '}
              <span className="text-base">{phanAnhKienNghiData?.tyLe ?? '---'}%</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-8 mb-4">
          <Icon icon="tabler:layout-2" width="1.5rem" height="1.5rem" className="text-blue-700" />
          <div className="text-lg font-bold text-gray-900">Phân loại phản ánh</div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="h-68">
            {phanAnhKienNghiData?.phanLoaiPhanAnhOption != null && (
              <ReactECharts
                option={phanAnhKienNghiData.phanLoaiPhanAnhOption ?? { series: [] }}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />
            )}
          </div>
          <div className="space-y-2">
            {(phanAnhKienNghiData?.phanLoaiPhanAnhList ?? []).map((item: any) => (
              <div key={item.loai} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.loai}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.soLuong}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
    const renderKhieuNai = () => (
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="hugeicons:complaint" width="2rem" height="2rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Đơn thư khiếu nại</div>
        </div>
        <div className="text-base text-gray-500 mb-4">
          <span className="text-7xl font-bold text-gray-900 mr-3">{khieuNaiData?.tong ?? '---'}</span>
          Tổng số đơn thư khiếu nại
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 mb-4">
            <Icon icon="material-symbols:file-copy-outline-rounded" width="2rem" height="2rem" className="text-gray-500" />
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">ĐƠN THƯ KHIẾU NẠI THUỘC THẨM QUYỀN</div>
              <div className="text-3xl font-bold text-gray-900">{khieuNaiData?.thuocThamQuyen ?? '---'}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl border border-red-200 mb-4">
            <Icon icon="material-symbols:file-copy-off-outline-rounded" width="2rem" height="2rem" className="text-red-500" />
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">ĐƠN THƯ KHIẾU NẠI KHÔNG THUỘC THẨM QUYỀN</div>
              <div className="text-3xl font-bold text-gray-900">{khieuNaiData?.khongThuocThamQuyen ?? '---'}</div>
            </div>
          </div>
        </div>
        <div className="text-base text-gray-900 mb-2">Đang xử lý: <span className="text-2xl font-bold ml-2">{khieuNaiData?.dangXuLy ?? '---'}</span></div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 mb-4">
          <div className="flex-1 text-center border-r border-gray-200">
            <div className="text-md uppercase text-gray-700">Trong hạn</div>
            <div className="text-xl font-bold text-yellow-600">{khieuNaiData?.dangXuLyTrongHan ?? '---'}</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-md uppercase text-gray-700">Trễ hạn</div>
            <div className="text-xl font-bold text-red-600">{khieuNaiData?.dangXuLyQuaHan ?? '---'}</div>
          </div>
        </div>
        <div className="text-base text-gray-900 mb-2">Đã xử lý: <span className="text-2xl font-bold ml-2">{khieuNaiData?.daXuLy ?? '---'}</span></div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 mb-3">
          <div className="flex-1 text-center border-r border-gray-200">
            <div className="text-md uppercase text-gray-700">Đúng hạn</div>
            <div className="text-xl font-bold text-green-600">{khieuNaiData?.daXuLyDungHan ?? '---'}</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-md uppercase text-gray-700">Quá hạn</div>
            <div className="text-xl font-bold text-red-600">{khieuNaiData?.daXuLyQuaHan ?? '---'}</div>
          </div>
        </div>
      </div>
    )
  return (
   <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderPhanAnhKienNghi()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderKhieuNai()}
      </div>
    </div>
  );
}