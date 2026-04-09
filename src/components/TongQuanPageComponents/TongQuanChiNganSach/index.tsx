import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useTongQuanChiNganSach } from "./useHook";

export default function TongQuanChiNganSach() {
  const { data, chartOption } = useTongQuanChiNganSach();
  if (data === undefined) console.error("TongQuanChiNganSach: data is not loaded");

  return (
    <div className="flex flex-col gap-4 h-full card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Chi ngân sách <span className="text-base font-normal italic">(triệu VNĐ)</span></span>
      </div>
      <div className="flex gap-4 items-center flex-1">
        <div className="h-58 w-60">
          {chartOption != null && <ReactECharts
            option={chartOption ?? { series: [] }}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {data?.map((item: any, index: number) => (
            <div key={index} className="flex justify-between gap-2">
              <span className="text-gray-800">
                <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                {item.name}
              </span>
              <span className="font-semibold text-right text-gray-900">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}