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
        <p className="text-lg text-slate-500">Quý 1/2026</p>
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {/* TỔNG TĂNG */}
          <div className="bg-green-100 rounded-xl p-3 text-green-700 relative border-l-4 border-green-700">
            <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100" />
            <div className="text-xs font-bold uppercase">Tổng tăng</div>
            <div className="text-xl font-bold">+{data.soLuongDaKetNap + data.soLuongChuyenDen}</div>
          </div>

          {/* TỔNG GIẢM */}
          <div className="bg-red-100 rounded-xl p-3 text-red-700 relative border-l-4 border-red-700">
            <Icon icon="heroicons:arrow-trending-down-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100" />
            <div className="text-xs font-bold uppercase">Tổng giảm</div>
            <div className="text-xl font-bold">-{data.tongGiam}</div>
          </div>

          {/* ĐẦU KỲ */}
          <div className="bg-blue-100 rounded-xl p-3 text-blue-700 relative border-l-4 border-blue-700">
            <Icon icon="heroicons:flag-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-blue-700 text-blue-100" />
            <div className="text-xs font-bold uppercase">Đầu kỳ</div>
            <div className="text-xl font-bold">{data.soLuongDauKy?.toLocaleString()}</div>
          </div>

          {/* CUỐI KỲ */}
          <div className="bg-indigo-100 rounded-xl p-3 text-indigo-700 relative border-l-4 border-indigo-700">
            <Icon icon="heroicons:bolt-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-indigo-700 text-indigo-100" />
            <div className="text-xs font-bold uppercase">Cuối kỳ</div>
            <div className="text-xl font-bold">{data.tongSoDangVien?.toLocaleString()}</div>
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
