import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useTongQuanChiNganSach } from "./useHook";
import { formatNumberVI } from "../../../utils";

export default function TongQuanChiNganSach() {
  const { data, chartOption, handleViewMore } = useTongQuanChiNganSach();
  if (data === undefined) console.error("TongQuanChiNganSach: data is not loaded");

  return (
    <div className="flex flex-col gap-4 h-90 card p-4">
      <div className="flex items-center gap-2">
        <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Chi ngân sách <span className="text-base font-normal italic">({data?.donViTinh})</span></span>
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-sm uppercase text-gray-700">Dự toán</div>
          <div className="text-xl font-bold text-gray-900">{formatNumberVI(data?.tongSoKeHoach)}</div>
        </div>
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-sm uppercase text-gray-700">Tổng chi</div>
          <div className="text-xl font-bold text-gray-900">{formatNumberVI(data?.tongSoChi)}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-sm uppercase text-gray-700">Tỷ lệ</div>
          <div className="text-xl font-bold text-gray-900">{data?.tyLeText}%</div>
        </div>
      </div>
      <div className="flex gap-4 items-center flex-1">
        <div className="h-full flex-1">
          {chartOption != null && <ReactECharts
            option={chartOption ?? { series: [] }}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {data?.chiTiet.map((item: any) => (
            <div key={item.name} className="flex justify-between gap-2">
              <span className="text-gray-800">
                <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                {item.name}
              </span>
              <span className="font-semibold text-right text-gray-900">{formatNumberVI(item.value)}</span>
            </div>
          ))}
          {data?.chiTietCount > 3 && <div className="text-center text-gray-700 cursor-pointer hover:text-blue-600 mt-2" onClick={handleViewMore}>xem thêm...</div>}
        </div>
      </div>
    </div>
  );
}