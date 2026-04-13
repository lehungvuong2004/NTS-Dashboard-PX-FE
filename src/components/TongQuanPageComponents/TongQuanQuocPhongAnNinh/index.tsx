import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useTongQuanQuocPhongAnNinh } from "./useHook";

export default function TongQuanQuocPhongAnNinh() {
  const { data, chartOption } = useTongQuanQuocPhongAnNinh();
  if (data === null) return <></>;

  return (
    <div className="flex flex-col gap-4 h-auto md:h-90 card p-4">
      <div className="flex items-center gap-2">
        <Icon className="text-blue-600" icon="ri:police-badge-fill" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Công an - Quốc phòng an ninh</span>
      </div>
      <div className="h-full flex-1">
        {chartOption != null && <ReactECharts
          option={chartOption}
          style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />}
      </div>
    </div>
  );
}