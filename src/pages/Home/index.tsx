import ReactECharts from "echarts-for-react";
import colors from "tailwindcss/colors";
import { Icon } from '@iconify/react';

const phanAnhOption = {
  tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
  legend: {
    orient: "horizontal",
    bottom: "0",
    left: "center",
    textStyle: { fontSize: 11 },
    itemGap: 8,
    data: ["Đã xử lý", "Chưa xử lý"],
  },
  graphic: [
    {
      type: "text",
      left: "center",
      top: "35%",
      style: {
        text: "480",
        fontSize: 22,
        fontWeight: "bold",
        fill: colors.sky[600],
      },
    },
  ],
  series: [
    {
      type: "pie",
      radius: ["40%", "72%"],
      center: ["50%", "40%"],
      avoidLabelOverlap: false,
      label: { show: false },
      labelLine: { show: false },
      data: [
        { value: 463, name: "Đã xử lý", itemStyle: { color: colors.sky[500] } },
        { value: 17, name: "Chưa xử lý", itemStyle: { color: colors.sky[200] } },
      ],
    },
  ],
};

const hoSoHanhChinhOption = {
  grid: { left: "0%", right: "0%", containLabel: false },
  xAxis: {
    type: "value",
    max: 100,
    show: false,
    splitLine: { show: false },
  },
  yAxis: {
    type: "category",
    data: [""],
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { show: false },
  },
  series: [
    // Thanh nền (100%)
    {
      type: "pictorialBar",
      symbol: "rect",
      symbolSize: ["100%", 16],
      symbolBoundingData: 100,
      data: [100],
      itemStyle: { color: colors.gray[200] },
      z: 0,
    },
    // Phần online (15.7%) được clip theo giá trị
    {
      type: "pictorialBar",
      symbol: "rect",
      symbolSize: ["100%", 14],
      symbolBoundingData: 100,
      symbolClip: true,
      data: [15.7],
      itemStyle: { color: colors.emerald[400] },
      z: 1,
    },
  ]
};

export default function Home() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="p-5">
          <div className="text-sm font-semibold text-gray-700">Công tác Đảng</div>
          <div className="text-3xl font-bold text-gray-900">3.304</div>
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
            <span>Tổng số Đảng viên (185 chi bộ)</span>
            <span>
              Chỉ tiêu kết nạp:{" "}
              <span className="font-semibold">35/99</span>{" "}
              <span className="text-red-600 font-semibold">(35,35%)</span>
            </span>
          </div>
        </div>  
        <hr className="border-gray-200" />
        <div className="grid grid-cols-2 gap-3 text-center text-white text-sm font-semibold p-4">
          <div className="rounded-xl bg-emerald-600 p-4 flex justify-between items-center">
            <span className="uppercase tracking-wide text-base">TỔNG TĂNG</span>
            <span className="text-lg">+49</span>
          </div>
          <div className="rounded-xl bg-red-600/70 p-4 flex justify-between items-center">
            <span className="uppercase tracking-wide text-base">TỔNG GIẢM</span>
            <span className="text-lg">-15</span>
          </div>
          <div className="flex items-center justify-between bg-slate-100 rounded-xl px-4 py-3 text-sm">
            <span className="text-gray-600">Đầu kỳ</span>
            <span className="font-semibold text-gray-900">3.230</span>
          </div>
          <div className="flex items-center justify-between bg-slate-100 rounded-xl px-4 py-3 text-sm">
            <span className="text-gray-600">Cuối kỳ</span>
            <span className="font-semibold text-gray-900">3.264</span>
          </div>
        </div>
      </div>
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="p-5">
          <div className="text-sm font-semibold text-gray-700">Kinh tế - Xã hội</div>
          <div className="font-bold text-gray-900">
            <span className="text-3xl">64,9</span>
            {' '}
            <span className="text-xl">tỷ</span>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-gray-600">
            Kế hoạch năm 2026: 427 tỷ VNĐ
          </div>
        </div>  
        <hr className="border-gray-200" />
        <div className="grid grid-cols-2 gap-3 text-center text-sm font-semibold p-4">
          <div className="bg-gray-200 p-4 rounded-xl text-center">
            <div className="text-gray-900 text-lg font-bold">10</div>
            <div className="text-gray-600 uppercase font-normal">TỔNG DỰ ÁN</div>
          </div>
          <div className="bg-gray-200 p-4 rounded-xl text-center">
            <div className="text-orange-500 text-lg font-bold">03</div>
            <div className="text-gray-600 uppercase font-normal">ĐANG THỰC HIỆN</div>
          </div>
        </div>
      </div>
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-4 grid grid-cols-2 grid-rows-[auto_1fr] gap-4">
        <div className="col-span-2 py-1 text-sm font-semibold text-gray-700">Phản ánh kiến nghị</div>
        <div className="col-span-1 row-span-2 rounded-xl">
          <ReactECharts
            option={phanAnhOption}
            style={{ height: "100%", minHeight: "200px" }}
            opts={{ renderer: "canvas" }}
          />
        </div>
        <div className="col-span-1 row-span-1 bg-sky-100 p-4 rounded-xl">
          <div className="text-sky-900 text-base font-bold">Vụ hình sự</div>
          <div className="text-sky-600 text-4xl font-bold">1</div>
        </div>
        <div className="col-span-1 row-span-1 bg-sky-100 p-4 rounded-xl">
          <div className="text-sky-900 text-base font-bold">Tin báo xử lý</div>
          <div className="flex justify-between items-end">
            <div className="text-sky-600 text-4xl font-bold">11/12</div>
            <div className="text-sky-600 text-sm font-bold">91,7%</div>
          </div>
        </div>
      </div>
      <div className="col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        <div className="flex justify-between items-center">
          <div className="text-gray-900 text-lg font-bold">Hồ sơ hành chính</div>
          <div className="flex items-center justify-end text-right">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            <div className="text-gray-600 text-sm mr-8">TỔNG SỐ HỒ SƠ: 8.308</div>
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <div className="text-gray-600 text-sm mr-8">ONLINE: 1.306</div>
            <div className="w-2 h-2 bg-gray-500 rounded-full mr-2"></div>
            <div className="text-gray-600 text-sm">TRỰC TIẾP: 7.012</div>
          </div>
        </div>
        <ReactECharts
          option={hoSoHanhChinhOption}
          style={{ height: "30px", width: "100%", marginTop: "1rem" }}
          opts={{ renderer: "canvas" }}
        />
        <div className="flex justify-between items-start mb-4">
          <div className="text-gray-600 text-sm">15.7%</div>
          <div className="text-gray-600 text-sm">84.3%</div>
        </div>
        <div className="text-gray-600 text-sm">
          Tỷ lệ hồ sơ trực tuyến duy trì ổn định mức ~15-16%, cần tiếp tục đẩy mạnh tuyên truyền.
        </div>
      </div>
      <div className="col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        {/* Đánh giá chung & Điểm nổi bật 2026 */}
        <div className="flex items-center gap-2 mb-8">
          <div className="rounded-lg bg-blue-600 flex items-center justify-center p-1.5">
            <Icon className="text-blue-100" icon="lucide:building" width="1.5rem" height="1.5rem" />
          </div>
          <span className="text-lg font-bold text-gray-900">
            Đánh giá chung &amp; Điểm nổi bật 2026
          </span>
        </div>
        <div className="grid grid-flow-col grid-rows-3 gap-4 text-sm">
          <div className="flex gap-2">
            <Icon className="text-green-600" icon="prime:check-circle" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">Hiệu quả xử lý phản ánh</span>
              <span className="text-gray-700">
                Đạt {' '}
                <span className="font-semibold text-emerald-600">96,5%</span>
                , vượt mức chỉ tiêu
                <span className="font-semibold"> 0,61%</span>
                {' '} so với cùng kỳ năm 2025.
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Icon className="text-green-600" icon="prime:check-circle" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">Cải cách hành chính</span>
              <span className="text-gray-700">
                Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao {' '}
                <span className="font-semibold text-emerald-600">99,3%</span>
                , hồ sơ trực tuyến tăng mạnh.
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Icon className="text-green-600" icon="prime:check-circle" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">An ninh trật tự</span>
              <span className="text-gray-700">
                Giữ vững thành tích {' '}
                <span className="font-semibold text-emerald-600">0 vụ hình sự</span>
                , đảm bảo an toàn tuyệt đối địa bàn.
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <Icon className="text-blue-700" icon="stash:chart-trend-up" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">Xây dựng Đảng</span>
              <span className="text-gray-700">
                Công tác phát triển Đảng viên mới đạt {' '}
                <span className="font-semibold text-red-600">35,35%</span>
                , đúng lộ trình đề ra.
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Icon className="text-yellow-700" icon="typcn:warning-outline" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">Thách thức kinh tế</span>
              <span className="text-gray-700">
                Thu ngân sách hiện đạt  {' '}
                <span className="font-semibold text-orange-600">15,2%</span>
                , Cần tập trung giải pháp tăng thu trong quý 2.
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Icon className="text-blue-700" icon="cil:building" width="1.5rem" height="1.5rem" />
            <div className="flex flex-col">
              <span className="text-gray-900 font-bold">Hạ tầng đô thị</span>
              <span className="text-gray-700">
                <span className="font-semibold text-blue-600">10 dự án</span>
                , trọng điểm đang trong giai đoạn đấu thầu và chuẩn bị khởi công.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
