import { useTongQuanDauTuCong } from "./useHook";
import ReactECharts from "echarts-for-react";
import { Icon } from "@iconify/react";
import { formatNumberVI } from "../../../utils";

export default function TongQuanDauTuCong() {
  const { data, chartOption } = useTongQuanDauTuCong();
  if (data === null) return <></>;

  return (
    <div className="flex flex-col gap-4 h-full card p-4">
      <div className="flex items-center gap-2">
        <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Đầu tư công</span>
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-xs uppercase text-gray-700">Tổng dự án</div>
          <div className="text-lg font-bold text-gray-900">{data?.tongSoDuAn}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-xs uppercase text-gray-700">Tổng mức đầu tư</div>
          <div className="text-lg font-bold text-gray-900">{formatNumberVI(data?.tongSoDauTu)} {data?.donViTinh}</div>
        </div>
      </div>
      <div className="flex gap-4 items-center flex-1">
        <div className="h-full min-h-58 flex-1">
          {chartOption != null && <ReactECharts
            option={chartOption ?? { series: [] }}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {data?.chiTiet.map((item: any) => <div key={item.name} className="flex justify-between gap-2">
            <span className="text-gray-800">
              <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
              {item.name}
            </span>
            <span className="font-semibold text-right text-gray-900">{item.value}</span>
          </div>)}
        </div>
      </div>
    </div>
  );
}