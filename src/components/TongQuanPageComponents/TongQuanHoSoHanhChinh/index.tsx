import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useTongQuanHoSoHanhChinh } from "./useHook";

export default function TongQuanHoSoHanhChinh() {
  const { data, chartOption } = useTongQuanHoSoHanhChinh();
  if (data === undefined) console.error("TongQuanHoSoHanhChinh: data is not loaded");

  return (
    <div className="h-full card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Hồ sơ hành chính</span>
      </div>
      <div className="flex gap-4">
        <div className="flex flex-col gap-2">
          <div className="h-55 w-55">
            {chartOption != null && <ReactECharts
              option={chartOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          {/* <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-gray-700">Online</span>
            </div>
            <span className="font-semibold text-gray-900">225</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-gray-700">Trực tiếp</span>
            </div>
            <span className="font-semibold text-gray-900">116</span>
          </div> */}
        </div>
        <div className="flex flex-col gap-2 flex-1 pt-8">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-emerald-800">
              <span>Đã giải quyết</span>
              <Icon icon="ri:police-badge-fill" width="1rem" height="1rem" className="text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-600 leading-none">2,586</div>
          </div>
          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-blue-800">
              <span>Đang giải quyết</span>
              <Icon icon="zondicons:shield" width="1rem" height="1rem" className="text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600 leading-none">244</div>
          </div>
        </div>
      </div>
    </div>
  );
}