import { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import { Icon } from '@iconify/react';
import ProgressBar from "../../components/ProgressBar";
import color from "tailwindcss/colors";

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
      itemStyle: { color: "#e5e7eb" },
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
      itemStyle: { color: "#34d399" },
      z: 1,
    },
  ],
};

const kinhTeXaHoiOption = {
  tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
  series: [
    {
      type: "pie",
      radius: ["30%", "80%"],
      center: ["50%", "55%"],
      avoidLabelOverlap: false,
      label: { show: false },
      labelLine: { show: false },
      padAngle: 3,
      itemStyle: {
        borderRadius: 10
      },
      data: [
        {
          value: 1,
          name: "Đang thực hiện",
          itemStyle: { color: "#22d3ee" },
        },
        {
          value: 2,
          name: "Đang nghiệm thu",
          itemStyle: { color: "#3b82f6" },
        },
        {
          value: 1,
          name: "Đang thẩm định",
          itemStyle: { color: "#8b5cf6" },
        },
        {
          value: 8,
          name: "Đang lập trình duyệt dự án",
          itemStyle: { color: "#7c3aed" },
        },
      ],
    },
  ],
};

const congAnOption = {
  grid: { left: 32, right: 8, top: 24, bottom: 40 },
  tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
  xAxis: {
    type: "category",
    data: [
      "An ninh\nchính trị",
      "Đấu tranh\nphòng",
      "Tội phạm\nKT&MT",
      "Tội phạm\nma tuý",
      "Tình hình\ncháy nổ",
      "Tình hình\nTTATGT",
    ],
    axisTick: { alignWithLabel: true },
    axisLine: { lineStyle: { color: "#e5e7eb" } },
    axisLabel: {
      color: "#4b5563",
      fontSize: 11,
      interval: 0,
      lineHeight: 14,
    },
  },
  yAxis: {
    type: "value",
    min: 0,
    max: 10,
    splitNumber: 5,
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: "#9ca3af", fontSize: 11 },
    splitLine: { lineStyle: { color: "#e5e7eb" } },
  },
  series: [
    {
      type: "bar",
      data: [2, 3, 2, 5, 1, 7],
      barWidth: 28,
      itemStyle: {
        color: "#14b8a6",
        borderRadius: [10, 10, 0, 0],
      },
    },
  ],
};

const hoSoHanhChinhDonutOption = {
  tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
  graphic: [
    {
      type: "text",
      left: "42%",
      top: "38%",
      style: {
        text: "341",
        fontSize: 22,
        fontWeight: "bold",
        fill: "#111827",
        textAlign: "center",
      },
    },
    {
      type: "text",
      left: "33%",
      top: "48%",
      style: {
        text: "Tổng số\nhồ sơ tiếp nhận",
        fontSize: 11,
        fill: "#6b7280",
        textAlign: "center",
      },
    },
  ],
  series: [
    {
      type: "pie",
      radius: ["50%", "90%"],
      center: ["50%", "50%"],
      padAngle: 3,
      itemStyle: {
        borderRadius: 10
      },
      avoidLabelOverlap: false,
      label: { show: false },
      labelLine: { show: false },
      data: [
        { value: 225, name: "Online", itemStyle: { color: "#2563eb" } },
        { value: 116, name: "Trực tiếp", itemStyle: { color: "#10b981" } },
      ],
    },
  ],
};

export default function Home() {
  const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');

  useEffect(() => {
    // đếm giờ
    const updateClock = () => {
      const now = new Date();
      // const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const dateStr = now.toLocaleDateString('vi-VN', { weekday: 'long',day: '2-digit', month: '2-digit', year: 'numeric' });
      // setTime(timeStr);
      setDate(dateStr);
      setYear(dateStr.split('/')[2]);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-1 flex flex-col pr-3 border-r border-white/50">
        <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
        <span className="text-gray-700">{date}</span>
      </div>
      <div className="col-span-2 flex justify-end gap-2 text-sm">
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width=".8rem" height=".8rem" />
          Hồ sơ đúng hạn:
          <span className="font-semibold text-green-600">99,3%</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-red-600" icon="zondicons:shield" width=".8rem" height=".8rem" />
          An ninh:
          <span className="font-semibold text-green-600">0 vụ hình sự</span>
        </div>
      </div>
      <div className="col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600 shrink-0" icon="solar:users-group-two-rounded-bold" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Công tác Đảng</span>
        </div>
        <div className="text-base text-gray-500 mb-4">
          <span className="text-6xl font-bold text-gray-900">3.304</span>
          {' '}Tổng số Đảng viên (185 chi bộ)
        </div>
        <div className="mb-4">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-sm text-gray-900">Chỉ tiêu kết nạp</span>
            <span className="text-sm font-semibold text-gray-900">
              35/99{' '}
              <span className="text-xs font-normal text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">35,35%</span>
            </span>
          </div>
          <ProgressBar value={35.35} color={color.blue[600]} height={4} />
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-green-100 rounded-xl p-3 text-green-700 relative border-l-4 border-green-700">
            <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" 
              className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100" />
            <div className="text-xs font-bold uppercase">Tổng tăng</div>
            <div className="text-xl font-bold">+49</div>
          </div>
          <div className="bg-red-100 rounded-xl p-3 text-red-700 relative border-l-4 border-red-700">
            <Icon icon="heroicons:arrow-trending-down-solid" width="1.5rem" height="1.5rem" 
              className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100" />
            <div className="text-xs font-bold uppercase">Tổng giảm</div>
            <div className="text-xl font-bold">-15</div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
          <div className="flex-1 text-center border-r border-gray-200">
            <div className="text-xs uppercase text-gray-700">Đầu kỳ</div>
            <div className="text-lg font-bold text-gray-900">3.230</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-xs uppercase text-gray-700">Cuối kỳ</div>
            <div className="text-lg font-bold text-gray-900">3.264</div>
          </div>
        </div>
      </div>
      <div className="col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Kinh tế - Xã hội</span>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
          <div className="flex-1 text-center border-r border-gray-200">
            <div className="text-xs uppercase text-gray-700">Tổng dự án</div>
            <div className="text-lg font-bold text-gray-900">12</div>
          </div>
          <div className="flex-1 text-center">
            <div className="text-xs uppercase text-gray-700">Tổng mức đầu tư</div>
            <div className="text-lg font-bold text-gray-900">5.420.880 tỷ</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="h-58">
            <ReactECharts
              option={kinhTeXaHoiOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />
          </div>
          <div className="flex flex-col gap-2 text-sm">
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
      <div className="col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="ri:police-badge-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Công an - Quốc phòng an ninh</span>
        </div>
        <div className="h-77">
          <ReactECharts
            option={congAnOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        </div>
      </div>
      <div className="col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Hồ sơ hành chính</span>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <div className="h-55 w-55">
              <ReactECharts
                option={hoSoHanhChinhDonutOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />
            </div>
            <div className="flex items-center justify-between">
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
            </div>
          </div>
          <div className="flex flex-col gap-2 flex-1 pt-8">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-medium text-emerald-800">
                <span>Đã giải quyết</span>
                <Icon icon="ri:police-badge-fill" width="1rem" height="1rem" className="text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-600 leading-none">200</div>
            </div>
            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-medium text-blue-800">
                <span>Đang giải quyết</span>
                <Icon icon="zondicons:shield" width="1rem" height="1rem" className="text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600 leading-none">141</div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-2 card p-8">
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
      <div className="col-span-3 card p-8">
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
