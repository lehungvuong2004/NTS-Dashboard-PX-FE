import { Icon } from "@iconify/react";
import { useTongQuanPhanAnhKienNghi } from "./useHook";
import ReactECharts from "echarts-for-react";

export default function TongQuanPhanAnhKienNghi() {
  const { data, phanAnhChartOption, phanAnhTreHanChartOption } = useTongQuanPhanAnhKienNghi();
  if (data === undefined) console.error("TongQuanPhanAnhKienNghi: data is not loaded");

  return (
    <div className="h-auto md:h-90 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600" icon="line-md:chat-filled" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Phản ánh kiến nghị</span>
      </div>
      <div className="flex flex-col md:flex-row gap-16">
        <div className="flex flex-col gap-2 pl-4">
          <div className="h-55 w-full md:w-55">
            {phanAnhChartOption != null && <ReactECharts
              option={phanAnhChartOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />}
          </div>
          <div className="flex items-center justify-between md:mx-0 mx-40">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              <span className="text-gray-700">Đã xử lý</span>
            </div>
            <span className="font-semibold text-gray-900">111</span>
          </div>
          <div className="flex items-center justify-between md:mx-0 mx-40">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-200" />
              <span className="text-gray-700">Đang xử lý</span>
            </div>
            <span className="font-semibold text-gray-900">8</span>
          </div>
        </div>
        <div className="flex-1 flex flex-col align-center gap-2 pr-4">
          <div className="h-59">
            {phanAnhTreHanChartOption != null && <ReactECharts
              option={phanAnhTreHanChartOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />}
          </div>
          <div className="mt-2 text-center text-sm font-semibold text-gray-700">Phản ánh đang xử lý trễ hạn</div>
        </div>
      </div>
    </div>
  );
}