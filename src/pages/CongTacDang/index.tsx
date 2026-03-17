import React from "react";
import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useCongTacDang } from "./useCongTacDang";
import ProgressBarNumber from "../../components/ProgressBarNumber";

const NGUON_PHAT_TRIEN = [
  { name: "Cảm tình Đảng", value: 200, color: "#3498DB" },
  { name: "Học lớp nhận thức", value: 150, color: "#A7D9F7" },
  { name: "Đề nghị kết nạp", value: 60, color: "#7FE8B1" },
  { name: "Kết nạp", value: 14, color: "#D0EEF9" },
  { name: "Công nhận chính thức", value: 30, color: "#50B788" },
];
const NGUON_PHAT_TRIEN_TOTAL = NGUON_PHAT_TRIEN.reduce((s, i) => s + i.value, 0);

const nguonPhatTrienOption = {
  // legend: {
  //   orient: 'vertical',
  //   left: 'left'
  // },
  tooltip: { trigger: "item", formatter: "{b}: {c} hồ sơ ({d}%)" },
  graphic: [
    {
      type: "text",
      left: "center",
      top: "47%",
      style: {
        text: String(NGUON_PHAT_TRIEN_TOTAL),
        fontSize: 24,
        fontWeight: "bold",
        fill: "#1f2937",
      },
    },
  ],
  series: [
    {
      name: "Nguồn phát triển Đảng viên",
      type: "pie",
      // roseType: "area",
      radius: [50, 100],
      center: ['50%', '50%'],
      padAngle: 3,
      itemStyle: {
        borderRadius: 6,
      },
      label: {
        show: true,
        formatter: "{b}\n{c} hồ sơ ({d}%)", // {b}=name, {c}=value, {d}=%
        fontSize: 12,
        color: "#374151",
      },
      labelLine: {
        show: true,
        length: 50,      // đoạn trong (tính từ mép pie)
        length2: 8,      // đoạn ngoài (tới label)
        smooth: false,   // true nếu muốn đường cong
        lineStyle: {
          // color: "#9ca3af",
          width: 1.5,
        },
      },
      data: NGUON_PHAT_TRIEN.map((d) => ({
        value: d.value,
        name: d.name,
        itemStyle: { color: d.color },
      })),
    },
  ],
};

export default function CongTacDang() {
  const { congTacDangData, maxCongTacDangValue, congTacDangPieOption } = useCongTacDang();

  return (
    <div className="grid grid-cols-2 md:grid-cols-12 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">TỔNG ĐẢNG VIÊN</div>
          <div className="text-2xl font-bold text-gray-900">3.304</div>
        </div>
        <div className="flex justify-end items-center">
          <Icon icon="lucide:users" width="2.5rem" height="2.5rem" className="text-blue-600 p-2 bg-blue-200 rounded-xl" />
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">KẾT NẠP</div>
          <div className="text-2xl font-bold text-gray-900">
            3.304 {' '}
            <span className="text-sm text-green-600">+12%</span>
          </div>
        </div>
        <div className="flex justify-end items-center">
          <Icon icon="lucide:user-plus" width="2.5rem" height="2.5rem" className="text-green-600 p-2 bg-green-200 rounded-xl" />
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">NGUỒN BỒI DƯỠNG</div>
          <div className="text-2xl font-bold text-gray-900">200</div>
        </div>
        <div className="flex justify-end items-center">
          <Icon icon="lucide:graduation-cap" width="2.5rem" height="2.5rem" className="text-orange-600 p-2 bg-orange-200 rounded-xl" />
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">SỐ LƯỢNG CHI BỘ</div>
          <div className="text-2xl font-bold text-gray-900">42</div>
        </div>
        <div className="flex justify-end items-center">
          <Icon icon="material-symbols:apartment" width="2.5rem" height="2.5rem" className="text-purple-600 p-2 bg-purple-200 rounded-xl" />
        </div>
      </div>
      <div className="col-span-2 md:col-span-6 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" className="text-green-600" />
          <span className="text-base font-bold text-gray-900">Biến động Đảng viên</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-base text-gray-900">
          <div className="rounded-lg bg-emerald-600 p-2.5 flex justify-between items-center">
            <span className="uppercase tracking-wide text-white">TỔNG TĂNG</span>
            <span className="font-bold text-white">+49</span>
          </div>
          <div className="rounded-lg bg-red-600/70 p-2.5 flex justify-between items-center">
            <span className="uppercase tracking-wide text-white">TỔNG GIẢM</span>
            <span className="font-bold text-white">-15</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-blue-50 rounded">
            <span>Đầu kỳ</span>
            <span className="font-bold">3.230</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-blue-50 rounded">
            <span>Cuối kỳ</span>
            <span className="font-bold">3.264</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-green-50 rounded">
            <span className="text-sm">Kết nạp mới</span>
            <span className="font-bold text-green-600">+34</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-red-50 rounded">
            <span className="text-sm">Xin ra Đảng</span>
            <span className="font-bold text-red-600">-5</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-red-50 rounded">
            <span className="text-sm">Xóa tên</span>
            <span className="font-bold text-red-600">-3</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-red-50 rounded">
            <span className="text-sm">Khai trừ</span>
            <span className="font-bold text-red-600">-1</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-green-50 rounded">
            <span className="text-sm">Chuyển đến</span>
            <span className="font-bold text-green-600">+15</span>
          </div>
          <div className="col-span-2 flex items-center justify-between p-2.5 bg-red-50 rounded">
            <span className="text-sm">Chuyển đi</span>
            <span className="font-bold text-red-600">-6</span>
          </div>
        </div>
      </div>
      <div className="col-span-2 md:col-span-6 card p-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:folder-with-files-outline" width="1.25rem" height="1.25rem" className="text-blue-600" />
          <h3 className="text-base font-bold text-gray-900">Nguồn phát triển Đảng viên</h3>
        </div>
        <div className="w-full h-100 self-center">
          <ReactECharts
            option={nguonPhatTrienOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        </div>
      </div>
      <div className="col-span-2 md:col-span-8 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:calendar-outline" width="1.5rem" height="1.5rem" className="text-blue-600" />
          <div className="text-base font-bold text-gray-900">Cơ cấu tuổi Đảng</div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center">
          <div className="w-100 h-60 self-center">
            {congTacDangPieOption !== null && <ReactECharts
              option={congTacDangPieOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          <div className="grid grid-cols-12 flex-1 items-center md:gap-4 gap-2">
            {
              congTacDangData !== null && congTacDangData.map((item: any, index: number) => <React.Fragment key={index}>
                <div key={index + '_name'} className="col-span-3 md:col-span-2">{item.name}</div>
                <div key={index + '_value'} className="col-span-9 md:col-span-10">
                  <ProgressBarNumber value={item.value} max={maxCongTacDangValue ?? 0} height={8} color={item.color} valueColor='#FFFFFF' />
                </div>
              </React.Fragment>)
            }
          </div>
        </div>
      </div>
      <div className="col-span-2 md:col-span-4 card p-4 flex flex-col justify-center items-center gap-2">
        <Icon icon="stash:user-group-light" width="5rem" height="5rem" />
        <div className="text-sm font-bold text-gray-900">TỔNG SỐ ĐẢNG VIÊN</div>
        <div className="text-5xl font-bold text-blue-700">1027</div>
        <div className="text-sm text-gray-500">27% Đảng viên có tuổi Đảng trên 20 năm</div>
        <div className="text-sm text-gray-500">31,1% Đảng viên có tuổi Đảng từ 10 đến 20 năm</div>
        <div className="text-sm text-gray-500">41,9% Đảng viên có tuổi Đảng dưới 10 năm</div>
      </div>
    </div>
  );
}