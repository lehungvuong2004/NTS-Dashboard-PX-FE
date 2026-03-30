import { useTongQuanDauTuCong } from "./useHook";
import ReactECharts from "echarts-for-react";
import { Icon } from "@iconify/react";

export default function TongQuanDauTuCong() {
  const { data, chartOption } = useTongQuanDauTuCong();
  if (data === undefined) console.error("TongQuanDauTuCong: data is not loaded");

  return (
    <div className="h-full card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Đầu tư công</span>
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-xs uppercase text-gray-700">Tổng dự án</div>
          <div className="text-lg font-bold text-gray-900">12</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-xs uppercase text-gray-700">Tổng mức đầu tư</div>
          <div className="text-lg font-bold text-gray-900">5.420,880 tỷ</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 items-center">
        <div className="h-58">
          {chartOption != null && <ReactECharts
            option={chartOption ?? { series: [] }}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between gap-2">
            <span className="text-gray-800">
              <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#22d3ee' }} />
              Đang thực hiện
            </span>
            <span className="font-semibold text-right text-gray-900">1</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-gray-800">
              <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#3b82f6' }} />
              Đang nghiệm thu
            </span>
            <span className="font-semibold text-right text-gray-900">2</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-gray-800">
              <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#8b5cf6' }} />
              Đang thẩm định
            </span>
            <span className="font-semibold text-right text-gray-900">1</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-gray-800">
              <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: '#7c3aed' }} />
              Đang lập trình duyệt dự án
            </span>
            <span className="font-semibold text-right text-gray-900">8</span>
          </div>
        </div>
      </div>
    </div>
  );
}