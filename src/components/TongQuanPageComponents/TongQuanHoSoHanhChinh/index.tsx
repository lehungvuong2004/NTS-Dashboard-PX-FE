import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useTongQuanHoSoHanhChinh } from "./useHook";

export default function TongQuanHoSoHanhChinh() {
  const { data, chartOption } = useTongQuanHoSoHanhChinh();
  if (!data) return <></>;

  return (
    <div className="flex flex-col gap-4 h-90 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Hồ sơ hành chính</span>
      </div>
      <div className="flex gap-4 items-center flex-1">
        <div className="h-60 w-60">
          {chartOption != null && <ReactECharts
            option={chartOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
        <div className="flex flex-col gap-2 flex-1">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-emerald-800">
              <span>Đã giải quyết</span>
              <Icon icon="ri:police-badge-fill" width="1rem" height="1rem" className="text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-600 leading-none">{data?.treHanDaGiaiQuyet + data?.dungHanDaGiaiQuyet}</div>
          </div>
          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-blue-800">
              <span>Đang giải quyết</span>
              <Icon icon="zondicons:shield" width="1rem" height="1rem" className="text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-600 leading-none">{data?.treHanDangGiaiQuyet + data?.dungHanDangGiaiQuyet}</div>
          </div>
        </div>
      </div>
    </div>
  );
}