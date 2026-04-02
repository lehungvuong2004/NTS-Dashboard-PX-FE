import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useCongTacDang } from "./useHook";

export default function CongTacDang() {
  const { data, donutOption, bienDongOption, coCauTuoiOption, nguonPhatTrienOption } = useCongTacDang();

  if (!data) return null;

  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen">
      <div>
        <h2 className="text-3xl font-bold text-slate-800 uppercase">Công tác Đảng</h2>
        <p className="text-lg text-slate-500">Thứ Hai, 23/03/2026</p>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="bg-[#FCF1E5] border border-[#E6C29D] p-5 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <div className="text-xl text-gray-500  font-medium">Tổng số Đảng viên</div>
              <div className="text-4xl font-bold text-orange-500 mt-1">{data?.tongSoDangVien?.toLocaleString()}</div>
            </div>
            <Icon icon="lucide:users" className="text-orange-400 w-8 h-8" />
          </div>

          <div className="bg-[#ECF5E7] border border-[#ACCE99] p-5 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <div className="text-xl text-gray-500  font-medium">Kết nạp</div>
              <div className="text-4xl font-bold text-green-600 mt-1">{data?.soLuongDaKetNap?.toLocaleString()}</div>
            </div>
            <Icon icon="mdi:diploma" className="text-green-500 w-8 h-8" />
          </div>
          <div className="bg-[#EBF0FE] border border-[#9CB4D3] p-5 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <div className="text-xl text-gray-500  font-medium">Nguồn bồi dưỡng</div>
              <div className="text-4xl font-bold text-blue-600 mt-1">{data?.nguonBoiDuong || 0}</div>
            </div>
            <Icon icon="solar:book-bookmark-bold" className="text-blue-500 w-8 h-8" />
          </div>

          <div className="bg-[#ECF5F4] border border-[#ADCBC8] p-5 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <div className="text-xl text-gray-500  font-medium">Số lượng chi bộ</div>
              <div className="text-4xl font-bold text-teal-600 mt-1">{data?.tongSoChiBo || 0}</div>
            </div>
            <Icon icon="solar:user-id-bold" className="text-teal-500 w-8 h-8" />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
            <Icon icon="mdi:users-group-outline" className="text-blue-600 w-8 h-8" />
            Tổng số Đảng viên
          </div>
          <div className="h-48">{donutOption && <ReactECharts option={donutOption} style={{ height: "100%" }} />}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-6 font-bold text-slate-700 upppercase text-2xl">
          <Icon icon="lucide:trending-up" className="text-blue-600 w-8 h-8" /> Biến động Đảng viên
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* TỔNG TĂNG */}
          <div className="bg-[#E9FBF0] p-7 rounded-2xl border-l-[6px] border-[#179341] flex flex-col justify-between shadow-sm ">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-bold text-[#179341] uppercase tracking-wide">TỔNG TĂNG</span>
              <div className="bg-[#179341] p-1 rounded-md">
                <Icon icon="solar:graph-up-bold" className="text-white w-6 h-6" />
              </div>
            </div>
            <div className="text-4xl font-bold text-[#179341]">+{data.soLuongDaKetNap + data.soLuongChuyenDen}</div>
          </div>

          {/* TỔNG GIẢM */}
          <div className="bg-[#FFF1F1] p-7 rounded-2xl border-l-[6px] border-[#DB353A] flex flex-col justify-between shadow-sm h-32">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-bold text-[#DB353A] uppercase tracking-wide">TỔNG GIẢM</span>
              <div className="bg-[#DB353A] p-1 rounded-md">
                <Icon icon="solar:graph-down-bold" className="text-white w-6 h-6" />
              </div>
            </div>
            <div className="text-4xl font-bold text-[#DB353A]">-{data.tongGiam}</div>
          </div>

          {/* ĐẦU KỲ */}
          <div className="bg-[#F0F7FF] p-7 rounded-2xl border-l-[6px] border-[#335BB2] flex flex-col justify-between shadow-sm h-32">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-bold text-[#335BB2] uppercase tracking-wide">ĐẦU KỲ</span>
              <div className="bg-[#335BB2] p-1 rounded-md">
                <Icon icon="solar:flag-bold" className="text-white w-6 h-6" />
              </div>
            </div>
            <div className="text-4xl font-bold text-[#1E3A8A]">{data.soLuongDauKy?.toLocaleString()}</div>
          </div>

          {/* CUỐI KỲ */}
          <div className="bg-[#F0F7FF] p-7 rounded-2xl border-l-[6px] border-[#335BB2] flex flex-col justify-between shadow-sm h-32">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-bold text-[#335BB2] uppercase tracking-wide">CUỐI KỲ</span>
              <div className="bg-[#335BB2] p-1 rounded-md">
                <Icon icon="solar:flag-bold" className="text-white w-6 h-6" />
              </div>
            </div>
            <div className="text-4xl font-bold text-[#1E3A8A]">{data.tongSoDangVien?.toLocaleString()}</div>
          </div>
        </div>
        <div className="h-72">{bienDongOption && <ReactECharts option={bienDongOption} style={{ height: "100%" }} />}</div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
            <Icon icon="solar:heart-pulse-2-bold" className="text-blue-600 w-8 h-8" />
            Cơ cấu tuổi Đảng
          </div>
          <div className="h-72">{coCauTuoiOption && <ReactECharts option={coCauTuoiOption} style={{ height: "100%" }} />}</div>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
            <Icon icon="lucide:book-open" className="text-blue-600 w-8 h-8" /> Nguồn phát triển Đảng viên
          </div>
          <div className="h-72">{nguonPhatTrienOption && <ReactECharts option={nguonPhatTrienOption} style={{ height: "100%" }} />}</div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-8 font-bold text-slate-800 text-2xl">
          <Icon icon="solar:shield-star-bold" className="text-blue-700 w-8 h-8" /> Đánh giá chung
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-12">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-green-100 rounded-full flex-shrink-0">
              <Icon icon="solar:chat-round-dots-bold" className="text-green-600 w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Hiệu quả xử lý phản ánh</h4>
              <p className="text-base text-slate-500 mt-1">
                Đạt <span className="text-green-600 font-bold">{data?.danhGia?.hieuQua || "96,5%"}</span>, vượt mức chỉ tiêu 0,61% so với cùng kỳ năm 2025.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-100 rounded-full flex-shrink-0">
              <Icon icon="solar:flag-bold" className="text-yellow-600 w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Xây dựng Đảng</h4>
              <p className="text-base text-slate-500 mt-1">
                Công tác phát triển Đảng viên mới đạt được <span className="text-blue-700 font-bold">{data?.danhGia?.xayDung || "35,35%"}</span>, đúng lộ trình đã đề ra.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-100 rounded-full flex-shrink-0">
              <Icon icon="solar:clipboard-list-bold" className="text-purple-600 w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Cải cách hành chính</h4>
              <p className="text-base text-slate-500 mt-1">
                Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao <span className="text-green-600 font-bold">{data?.danhGia?.caiCach || "99,3%"}</span>, hồ sơ trực tuyến tăng mạnh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
