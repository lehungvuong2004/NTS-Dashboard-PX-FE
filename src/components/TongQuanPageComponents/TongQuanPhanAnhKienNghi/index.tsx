import { Icon } from "@iconify/react";
import { useTongQuanPhanAnhKienNghi } from "./useHook";
import ReactECharts from "echarts-for-react";

export default function TongQuanPhanAnhKienNghi() {
  const { data, trangThaiPhanAnhData, trangThaiPhanAnhChartOption, phanAnhPhongBanChartOption } = useTongQuanPhanAnhKienNghi();
  if (!data) return <></>;

  return (
    <div className="h-auto md:h-90 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="line-md:chat-filled" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Phản ánh kiến nghị</span>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:gap-16">
        <div className="flex flex-col gap-2 pl-4">
          <div className="h-35 w-full md:w-70">
            {trangThaiPhanAnhChartOption != null && <ReactECharts
              option={trangThaiPhanAnhChartOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          {trangThaiPhanAnhData.map((item: any) => (
            <div key={item.name} className="flex items-center justify-between md:mx-0 mx-30">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-700">{item.name}</span>
              </div>
              <span className="font-semibold text-gray-900">{item.value}</span>
            </div>
          ))}
        </div>
        <div className="flex-1 flex flex-col align-center gap-2 pr-4">
          <div className="h-65">
            {phanAnhPhongBanChartOption != null && <ReactECharts
              option={phanAnhPhongBanChartOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />}
          </div>
        </div>
      </div>
    </div>
  );
}