import { Icon } from "@iconify/react";
import { useChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi } from "./useHook";
import ReactECharts from "echarts-for-react";
export default function ChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi() {
  const {
    // vanHoaXaHoiData,
    moiTruongOverviewData,
    moiTruongChartData,
  } = useChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi();

  const renderMoiTruongOverview = () => {
    const getStatusConfig = (percent: number) => {
      if (percent < 30) {
        return {
          className: "bg-red-50 text-red-700 border-red-400",
        };
      }
      if (percent < 50) {
        return {
          className: "bg-orange-50 text-orange-700 border-orange-400",
        };
      }
      if (percent < 80) {
        return {
          className: "bg-yellow-50 text-yellow-700 border-yellow-400",
        };
      }
      return {
        className: "bg-green-50 text-green-700 border-green-400",
      };
    };
    const renderBadge = (percent: any) => {
      const config = getStatusConfig(percent);
      return <div className={`self-start px-4 py-1 rounded-full text-sm font-bold ${config.className}`}>{percent}%</div>;
    };

    return (
      <div className="flex flex-col gap-4 h-full">
        <div className="flex-1 relative p-5 rounded-2xl bg-[#EBF0FE] border border-[#9CB4D3] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Hộ dân dùng nước sạch</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-blue-700">{moiTruongOverviewData?.textHoDanDungNuocSach ?? "0/0"}</span>
            <span className="text-base ml-1 text-blue-700"> hộ dân</span>
          </div>
          {renderBadge(78)}
          <Icon icon="mdi:water" className="absolute top-4 right-4 text-[#2663EB]" width="2.5rem" height="2.5rem" />
        </div>
        <div className="flex-1 relative p-5 rounded-2xl bg-[#ECF5F4] border border-[#ADCBC8] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Cơ sở kiểm tra môi trường</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-emerald-700">{moiTruongOverviewData?.textCoSoKiemTraMoiTruong ?? "0/0"}</span>
            <span className="text-base ml-1 text-emerald-700"> cơ sở</span>
          </div>
          {renderBadge(100)}
          <Icon icon="tdesign:building-filled" className="absolute top-4 right-4 text-[#0D887A]" width="2.5rem" height="2.5rem" />
        </div>
        <div className="flex-1 relative p-5 rounded-2xl bg-[#F9F6D3] border border-[#EAD671] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Thu gom rác thải sinh hoạt</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-amber-700">{moiTruongOverviewData?.textRacThaiThuGom ?? "0/0"}</span>
            <span className="text-base ml-1 text-amber-700"> tấn</span>
          </div>
          {renderBadge(25)}
          <Icon icon="maki:waste-basket" className="absolute top-4 right-4 text-[#DE971E]" width="2.5rem" height="2.5rem" />
        </div>
      </div>
    );
  };

  const renderMoiTruongChart = () => (
    <div className="h-full bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:leaf-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-800">Chỉ tiêu môi trường</div>
      </div>
      <div className="h-100 w-full">{moiTruongChartData != null && <ReactECharts option={moiTruongChartData} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}</div>
    </div>
  );
  return (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-1 md:grid-cols-6 gap-4">
      <div className="col-span-1 md:col-span-2">{renderMoiTruongOverview()}</div>
      <div className="col-span-1 md:col-span-4">{renderMoiTruongChart()}</div>
    </div>
  );
}
