
import { Icon } from "@iconify/react";  
import ReactECharts from "echarts-for-react";
import { useVanHoaXaHoi } from "./useHook";
export default function VanHoaXaHoi() {
   const {
      vanHoaXaHoiData,
      moiTruongData,
      moiTruongOption,
    } = useVanHoaXaHoi();
    const renderHocTap = () => (
      <div className="card p-4 space-y-2">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Văn hóa - Xã hội</div>
        </div>
        {vanHoaXaHoiData && vanHoaXaHoiData.map((item: any) => <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-gray-600">{item.tieuChi} <b>({item.thucTe} / {item.keHoach})</b></span>
          </div>
          {item.tyLe < 50 && <div className="text-red-700 bg-red-50 rounded-full border border-red-700 px-4">Đạt {item.tyLe}%</div>}
          {item.tyLe >= 50 && item.tyLe < 80 && <div className="text-orange-700 bg-orange-50 rounded-full border border-orange-700 px-4">Đạt {item.tyLe}%</div>}
          {item.tyLe >= 80 && item.tyLe <= 100 && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Đạt {item.tyLe}%</div>}
          {item.tyLe > 100 && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Vượt {item.tyLe - 100}%</div>}
        </div>)}
      </div>
    )
   const renderMoiTruongOverview = () => (
      <>
        <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
          <div className="text-gray-600">Hộ dân dùng nước sạch</div>
          <div className="text-4xl text-blue-800 font-bold">
            {moiTruongData?.textHoDanDungNuocSach}
            <span className="text-xl ml-2 text-blue-900">hộ dân</span>
          </div>
          <div className="text-base">
            chỉ tiêu đạt {moiTruongData?.tyLeHoDanDungNuocSach}%
          </div>
        </div>
        <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
          <div className="text-gray-600">Thu gom chất thải y tế</div>
          <div className="text-4xl text-blue-800 font-bold">
            {moiTruongData?.textCoSoKiemTraMoiTruong}
            <span className="text-xl ml-2 text-blue-900"></span>
          </div>
          <div className="text-base">
            chỉ tiêu đạt {moiTruongData?.tyLeCoSoKiemTraMoiTruong}%
          </div>
        </div>
        <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
          <div className="text-gray-600">Thu gom chất thải rắn</div>
          <div className="text-4xl text-blue-800 font-bold">
            {moiTruongData?.textRacThaiThuGom}
            <span className="text-xl ml-2 text-blue-900"></span>
          </div>
          <div className="text-base">
            chỉ tiêu đạt {moiTruongData?.tyLeRacThaiThuGom}%
          </div>
        </div>
      </>
    )
  
    const renderMoiTruongChart = () => (
      <div className="col-span-2 md:col-span-6 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Chỉ tiêu môi trường</div>
        </div>
        <div className="col-span-1 md:col-span-3 h-100">
          {moiTruongOption != null && <ReactECharts option={moiTruongOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
        </div>
      </div>
    )
  
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
       <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderHocTap()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderMoiTruongOverview()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
         {renderMoiTruongChart()}
      </div>
    </div>
    </div>
  );
}