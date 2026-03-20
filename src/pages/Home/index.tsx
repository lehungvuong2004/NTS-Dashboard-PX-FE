import { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import { Icon } from '@iconify/react';
import ProgressBarPercent from "../../components/ProgressBarPercent";
import color from "tailwindcss/colors";
import { useHome } from "./useHome";
import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function Home() {
  const { kinhTeXaHoiOption, congAnOption, hoSoHanhChinhOption, phanAnhOption, phanAnhTreHanOption, thuNganSachOption, chiNganSachOption, thuNganSachData, chiNganSachData } = useHome();

  // const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');
  const [updatedTime, setUpdatedTime] = useState<string>('');

  useEffect(() => {
    // đếm giờ
    const updateClock = () => {
      const now = new Date();
      // const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      // const dateStr = now.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
      const dateStr = now.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric' });
      // setTime(timeStr);
      // setDate(dateStr);
      setYear(dateStr.split('/')[2]);
    };
    updateClock();
    setUpdatedTime('18/03/2026 11:43');
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  const defaultRender = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-1 flex flex-col pr-3 border-r border-white/50">
        <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
        <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-2 text-base">
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="1rem" height="1rem" />
          Hồ sơ đúng hạn:
          <span className="font-semibold text-green-600">99,3%</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-red-600" icon="zondicons:shield" width="1rem" height="1rem" />
          An ninh:
          <span className="font-semibold text-green-600">0 vụ hình sự</span>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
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
          <ProgressBarPercent value={35.35} color={color.blue[600]} height={4} />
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
      <div className="col-span-1 md:col-span-1 card p-4">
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
            <div className="text-lg font-bold text-gray-900">5.420.880 tỷ</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="h-58">
            {kinhTeXaHoiOption != null && <ReactECharts
              option={kinhTeXaHoiOption ?? { series: [] }}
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
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="ri:police-badge-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Công an - Quốc phòng an ninh</span>
        </div>
        <div className="h-77">
          {congAnOption != null && <ReactECharts
            option={congAnOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Thu ngân sách <span className="text-base font-normal italic">(triệu VNĐ)</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-58 w-60">
            {thuNganSachOption != null && <ReactECharts
              option={thuNganSachOption ?? { series: [] }}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {thuNganSachData?.map((item: any, index: number) => (
              <div key={index} className="flex justify-between gap-2">
                <span className="text-gray-800">
                  <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-right text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Chi ngân sách <span className="text-base font-normal italic">(triệu VNĐ)</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-58 w-60">
            {chiNganSachOption != null && <ReactECharts
              option={chiNganSachOption ?? { series: [] }}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {chiNganSachData?.map((item: any, index: number) => (
              <div key={index} className="flex justify-between gap-2">
                <span className="text-gray-800">
                  <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-right text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Hồ sơ hành chính</span>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <div className="h-55 w-55">
              {hoSoHanhChinhOption != null && <ReactECharts
                option={hoSoHanhChinhOption}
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
      <div className="col-span-1 md:col-span-3 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="line-md:chat-filled" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Phản ánh kiến nghị</span>
        </div>
        <div className="flex flex-col md:flex-row gap-16">
          <div className="flex flex-col gap-2 pl-4">
            <div className="h-55 w-full md:w-55">
              {phanAnhOption != null && <ReactECharts
                option={phanAnhOption}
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
              {phanAnhTreHanOption != null && <ReactECharts
                option={phanAnhTreHanOption}
                  style={{ height: "100%", width: "100%" }}
                  opts={{ renderer: "canvas" }}
                />}
            </div>
            <div className="mt-2 text-center text-sm font-semibold text-gray-700">Phản ánh đang xử lý trễ hạn</div>
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4">
        <div className="flex items-center gap-2 mb-8">
          <Icon className="text-blue-600" icon="streamline-sharp:star-badge-solid" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Đánh giá chung &amp; Điểm nổi bật {year}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-none md:grid-flow-col md:grid-rows-3 gap-8 text-sm">
          <div className="flex gap-4">
            <Icon icon="solar:chat-square-arrow-bold" width="3rem" height="3rem"
              className="text-green-600 bg-green-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Hiệu quả xử lý phản ánh</span>
              <span className="text-gray-700">
                Đạt {' '}
                <span className="font-semibold text-emerald-600">96,5%</span>
                , vượt mức chỉ tiêu
                <span className="font-semibold"> 0,61%</span>
                {' '} so với cùng kỳ năm 2025.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="solar:clipboard-check-bold" width="3rem" height="3rem"
              className="text-purple-600 bg-purple-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Cải cách hành chính</span>
              <span className="text-gray-700">
                Đạt mức <span className="font-semibold text-emerald-600">99,3%</span>, Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao, hồ sơ trực tuyến tăng mạnh.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="zondicons:shield" width="3rem" height="3rem"
              className="text-red-600 bg-red-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">An ninh trật tự</span>
              <span className="text-gray-700">
                Giữ vững thành tích {' '}
                <span className="font-semibold text-emerald-600">0 vụ hình sự</span>
                , đảm bảo an toàn tuyệt đối địa bàn.
              </span>
            </div>
          </div>

          {/* <div className="flex gap-4">
            <Icon icon="solar:flag-2-bold" width="3rem" height="3rem"
              className="text-yellow-600 bg-yellow-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Xây dựng Đảng</span>
              <span className="text-gray-700">
                Đạt <span className="font-semibold text-red-600">35,35%</span> trong công tác phát triển Đảng viên mới, đúng lộ trình đề ra.
              </span>
            </div>
          </div> */}
          <div className="flex gap-4">
            <Icon icon="solar:chart-bold" width="3rem" height="3rem"
              className="text-orange-600 bg-orange-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Thách thức kinh tế</span>
              <span className="text-gray-700">
                Thu ngân sách hiện đạt  {' '}
                <span className="font-semibold text-orange-600">15,2%</span>
                , Cần tập trung giải pháp tăng thu trong quý 2.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="solar:buildings-bold" width="3rem" height="3rem"
              className="text-blue-600 bg-blue-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Hạ tầng đô thị</span>
              <span className="text-gray-700">
                <span className="font-semibold text-blue-600">10 dự án</span>
                , trọng điểm đang trong giai đoạn đấu thầu và chuẩn bị khởi công.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const bhhRender = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-1 flex flex-col pr-3 border-r border-white/50">
        <h2 className="text-2xl font-bold">Dữ liệu tổng hợp năm {year}</h2>
        <span className="text-gray-700">Thời gian cập nhật dữ liệu: {updatedTime}</span>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-2 text-base">
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="1rem" height="1rem" />
          Hồ sơ đúng hạn:
          <span className="font-semibold text-green-600">99,3%</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full h-8 px-4">
          <Icon className="text-red-600" icon="zondicons:shield" width="1rem" height="1rem" />
          An ninh:
          <span className="font-semibold text-green-600">0 vụ hình sự</span>
        </div>
      </div>
      {/* <div className="col-span-1 md:col-span-1 card p-4">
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
          <ProgressBarPercent value={35.35} color={color.blue[600]} height={4} />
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
      </div> */}
      <div className="col-span-1 md:col-span-1 card p-4">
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
            <div className="text-lg font-bold text-gray-900">5.420.880 tỷ</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="h-58">
            {kinhTeXaHoiOption != null && <ReactECharts
              option={kinhTeXaHoiOption ?? { series: [] }}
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
      <div className="col-span-1 md:col-span-2 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="ri:police-badge-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Công an - Quốc phòng an ninh</span>
        </div>
        <div className="h-77">
          {congAnOption != null && <ReactECharts
            option={congAnOption}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />}
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Thu ngân sách <span className="text-base font-normal italic">(triệu VNĐ)</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-58 w-60">
            {thuNganSachOption != null && <ReactECharts
              option={thuNganSachOption ?? { series: [] }}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {thuNganSachData?.map((item: any, index: number) => (
              <div key={index} className="flex justify-between gap-2">
                <span className="text-gray-800">
                  <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-right text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="si:bar-chart-fill" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Chi ngân sách <span className="text-base font-normal italic">(triệu VNĐ)</span></span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-58 w-60">
            {chiNganSachOption != null && <ReactECharts
              option={chiNganSachOption ?? { series: [] }}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {chiNganSachData?.map((item: any, index: number) => (
              <div key={index} className="flex justify-between gap-2">
                <span className="text-gray-800">
                  <div className="inline-block w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-right text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-1 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="icon-park-solid:folder" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Hồ sơ hành chính</span>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            <div className="h-55 w-55">
              {hoSoHanhChinhOption != null && <ReactECharts
                option={hoSoHanhChinhOption}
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
      <div className="col-span-1 md:col-span-3 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="text-blue-600" icon="line-md:chat-filled" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Phản ánh kiến nghị</span>
        </div>
        <div className="flex flex-col md:flex-row gap-16">
          <div className="flex flex-col gap-2 pl-4">
            <div className="h-55 w-full md:w-55">
              {phanAnhOption != null && <ReactECharts
                option={phanAnhOption}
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
              {phanAnhTreHanOption != null && <ReactECharts
                option={phanAnhTreHanOption}
                  style={{ height: "100%", width: "100%" }}
                  opts={{ renderer: "canvas" }}
                />}
            </div>
            <div className="mt-2 text-center text-sm font-semibold text-gray-700">Phản ánh đang xử lý trễ hạn</div>
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4">
        <div className="flex items-center gap-2 mb-8">
          <Icon className="text-blue-600" icon="streamline-sharp:star-badge-solid" width="2rem" height="2rem" />
          <span className="text-2xl font-bold text-gray-900">Đánh giá chung &amp; Điểm nổi bật {year}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-none md:grid-flow-col md:grid-rows-3 gap-8 text-sm">
          <div className="flex gap-4">
            <Icon icon="solar:chat-square-arrow-bold" width="3rem" height="3rem"
              className="text-green-600 bg-green-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Hiệu quả xử lý phản ánh</span>
              <span className="text-gray-700">
                Đạt {' '}
                <span className="font-semibold text-emerald-600">96,5%</span>
                , vượt mức chỉ tiêu
                <span className="font-semibold"> 0,61%</span>
                {' '} so với cùng kỳ năm 2025.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="solar:clipboard-check-bold" width="3rem" height="3rem"
              className="text-purple-600 bg-purple-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Cải cách hành chính</span>
              <span className="text-gray-700">
                Đạt mức <span className="font-semibold text-emerald-600">99,3%</span>, Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao, hồ sơ trực tuyến tăng mạnh.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="zondicons:shield" width="3rem" height="3rem"
              className="text-red-600 bg-red-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">An ninh trật tự</span>
              <span className="text-gray-700">
                Giữ vững thành tích {' '}
                <span className="font-semibold text-emerald-600">0 vụ hình sự</span>
                , đảm bảo an toàn tuyệt đối địa bàn.
              </span>
            </div>
          </div>

          {/* <div className="flex gap-4">
            <Icon icon="solar:flag-2-bold" width="3rem" height="3rem"
              className="text-yellow-600 bg-yellow-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Xây dựng Đảng</span>
              <span className="text-gray-700">
                Đạt <span className="font-semibold text-red-600">35,35%</span> trong công tác phát triển Đảng viên mới, đúng lộ trình đề ra.
              </span>
            </div>
          </div> */}
          <div className="flex gap-4">
            <Icon icon="solar:chart-bold" width="3rem" height="3rem"
              className="text-orange-600 bg-orange-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Thách thức kinh tế</span>
              <span className="text-gray-700">
                Thu ngân sách hiện đạt  {' '}
                <span className="font-semibold text-orange-600">15,2%</span>
                , Cần tập trung giải pháp tăng thu trong quý 2.
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <Icon icon="solar:buildings-bold" width="3rem" height="3rem"
              className="text-blue-600 bg-blue-100 rounded-full p-3" />
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-semibold">Hạ tầng đô thị</span>
              <span className="text-gray-700">
                <span className="font-semibold text-blue-600">10 dự án</span>
                , trọng điểm đang trong giai đoạn đấu thầu và chuẩn bị khởi công.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (getCurrentInfo().maDonVi === 'phuongbinhhunghoa') { // TODO: trường hợp bình hưng hòa
    return bhhRender();
  }
  return defaultRender();
}
