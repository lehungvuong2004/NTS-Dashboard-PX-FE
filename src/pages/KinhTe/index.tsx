import { formatToTy } from "../../utils";
import {  useKinhTe } from "./useHook";
import ProgressBarPercent from "../../components/ProgressBarPercent";
import { Icon } from "@iconify/react";  
import ReactECharts from "echarts-for-react";
export default function KinhTe() {
   const {
      overviewData,
      thuNganSachOption,
      chiTietThuList,
      tongDauTuCong,
      dauTuCongList,
    } = useKinhTe();
   const renderOverview = () => (
      <>
        <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
          <div className="text-gray-600">Kế hoạch năm 2026</div>
          <div className="text-4xl font-bold text-gray-900">
            {overviewData?.keHoach ? formatToTy(overviewData?.keHoach) : '---'}
            {' '}
            {overviewData?.keHoachTyLe
              && <span className={`text-sm text-${overviewData?.keHoachTyLe > 0 ? 'green' : 'red'}-600`}>
                {overviewData?.keHoachTyLe > 0 && '+'}{overviewData?.keHoachTyLe}%
              </span>}
          </div>
        </div>
        <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
          <div className="text-gray-600">Thực hiện</div>
          <div className="text-4xl font-bold text-blue-800/85">{overviewData?.thucHien ? formatToTy(overviewData?.thucHien) : '---'}</div>
        </div>
        <div className="col-span-2 md:col-span-2 card p-6 flex justify-between items-end bg-blue-50/50!">
          <div className="flex flex-col gap-2">
            <div className="text-gray-600">TỶ LỆ HOÀN THÀNH</div>
            <div className="text-4xl font-bold text-blue-800/85">{overviewData?.tyLe ?? '---'}%</div>
          </div>
          <div>
            <Icon icon="heroicons:arrow-trending-up-solid" width="3rem" height="3rem"
              className="text-blue-800/85 bg-white rounded-full p-2" />
          </div>
        </div>
      </>
    )
  
    const renderThuNganSach = () => (
      <div className="col-span-2 md:col-span-6 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Chi tiết thu ngân sách (Phân tích theo khoản mục)</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="col-span-1 md:col-span-3 min-h-[280px]">
            {thuNganSachOption != null && <ReactECharts option={thuNganSachOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
          </div>
          <div className="col-span-1 md:col-span-2 flex flex-col">
            {chiTietThuList.map((item: any, index: number) => {
              let statusTextClass = '';
              let statusBgClass = '';
              if (item.status === 'TỐT') {
                statusTextClass = 'text-green-600';
                statusBgClass = 'bg-green-50';
              } else if (item.status === 'CHẬM') {
                statusTextClass = 'text-red-600';
                statusBgClass = 'bg-red-50';
              } else if (item.status === 'THEO DÕI') {
                statusTextClass = 'text-amber-600';
                statusBgClass = 'bg-amber-50';
              }
              return (
                <div key={item.label} className={`flex justify-between items-center py-2 ${index !== 0 ? 'border-t border-t-gray-200' : '' }`}>
                  <div className="flex flex-col gap-1">
                    <div className="font-semibold text-gray-900">{item.label}</div>
                    <div className="text-sm text-gray-500">{formatToTy(item.thucHien)} / {formatToTy(item.keHoach)}</div>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <div className={`text-sm font-bold ${statusTextClass}`}>{item.tyLe}%</div>
                    <div className={`inline-flex w-fit text-xs font-semibold px-2 py-1 rounded-full ${statusTextClass} ${statusBgClass}`}>{item.status}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    )
  
    const renderDauTuCong = () => (
      <div className="col-span-2 md:col-span-6 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="hugeicons:money-02" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">
            Đầu tư công 2026 - Danh mục dự án ({tongDauTuCong ? formatToTy(tongDauTuCong) : '---'})
          </div>
        </div>
  
        <div className="w-full overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">THÔNG TIN DỰ ÁN</th>
                <th className="px-4 py-2 text-center">NGÂN SÁCH</th>
                <th className="px-4 py-2 text-left">TIẾN ĐỘ THI CÔNG</th>
                <th className="px-4 py-2 text-right min-w-35">TRẠNG THÁI</th>
              </tr>
            </thead>
            <tbody>
              {dauTuCongList.map((item: any, index: number) => {
                let badgeTextClass = '';
                let badgeBgClass = '';
                if (item.trangThai === 'Đang thực hiện') {
                  badgeTextClass = 'text-blue-700';
                  badgeBgClass = 'bg-blue-50';
                } else if (item.trangThai === 'Hoàn thành') {
                  badgeTextClass = 'text-emerald-700';
                  badgeBgClass = 'bg-emerald-50';
                } else if (item.trangThai === 'Chuẩn bị') {
                  badgeTextClass = 'text-amber-700';
                  badgeBgClass = 'bg-amber-50';
                }
                return (
                  <tr key={item.tenDuAn} className={index !== 0 ? 'border-t border-gray-100' : ''}>
                    <td className="flex flex-col gap-0.5 align-middle px-4 py-3">
                      <div className="font-semibold text-gray-900">{item.tenDuAn}</div>
                      <div className="text-xs text-gray-500">{item.linhVuc}</div>
                    </td>
                    <td className="px-4 py-3 text-center align-middles text-gray-900 font-medium whitespace-nowrap">
                      {formatToTy(item.nganSach)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <ProgressBarPercent value={item.tienDo} color="#2563eb" height={4} />
                        </div>
                        <div className="w-10 text-right text-sm text-gray-700">{item.tienDo}%</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right align-middle">
                      <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${badgeTextClass} ${badgeBgClass}`}>
                        {item.trangThai}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-4 py-3 text-sm font-medium text-blue-700 text-center cursor-pointer hover:text-blue-800">
            Xem tất cả 10 dự án đầu tư công →
          </div>
        </div>
      </div>
    )
  return (
    <div>

      
       

 <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderOverview()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
         {renderThuNganSach()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
         {renderDauTuCong()}
      </div>
    </div>
    </div>
  );
}