import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
// import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function ChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc() {
  const { data, donutOption, bienDongOption, coCauTuoiOption, nguonPhatTrienOption, noiDungCongTacDang } = useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc();
  if (!data) return null;

  return (
    <div className="px-4 md:px-8 py-4 md:py-6 grid grid-cols-12 gap-4">
      <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-4">
        <div className="bg-[#FCF1E5] border border-[#E6C29D] p-5 rounded-2xl flex justify-between items-center shadow-sm">
          <div>
            <div className="text-xl text-gray-500  font-medium">Tổng số Đảng viên</div>
            <div className="text-5xl font-extrabold text-orange-500 mt-1">{data?.tongSoDangVien?.toLocaleString()}</div>
          </div>
          <Icon icon="lucide:users" className="text-orange-400 w-8 h-8" />
        </div>
        <div className="bg-[#ECF5E7] border border-[#ACCE99] p-5 rounded-2xl flex justify-between items-center shadow-sm">
          <div>
            <div className="text-xl text-gray-500 font-medium">Kết nạp</div>
            <div className="text-5xl font-extrabold text-green-600 mt-1 flex items-end gap-2">
              {data?.soLuongDaKetNap?.toLocaleString()} / {data?.chiTieuKetNap?.toLocaleString()}
              <span className="text-lg text-gray-500 font-normal">{data?.tyLeDaKetNap?.toFixed(2).toLocaleString()}%</span>
            </div>
          </div>
          <Icon icon="mdi:diploma" className="text-green-500 w-8 h-8" />
        </div>
        <div className="bg-[#EBF0FE] border border-[#9CB4D3] p-5 rounded-2xl flex justify-between items-center shadow-sm">
          <div>
            <div className="text-xl text-gray-500  font-medium">Nguồn bồi dưỡng</div>
            <div className="text-5xl font-extrabold text-blue-600 mt-1">{data?.nguonBoiDuong || 0}</div>
          </div>
          <Icon icon="solar:book-bookmark-bold" className="text-blue-500 w-8 h-8" />
        </div>
        <div className="bg-[#ECF5F4] border border-[#ADCBC8] p-5 rounded-2xl flex justify-between items-center shadow-sm">
          <div>
            <div className="text-xl text-gray-500  font-medium">Số lượng chi bộ</div>
            <div className="text-5xl font-extrabold text-teal-600 mt-1">{data?.tongSoChiBo || 0}</div>
          </div>
          <Icon icon="solar:user-id-bold" className="text-teal-500 w-8 h-8" />
        </div>
      </div>
      <div className="col-span-12 md:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
          <Icon icon="mdi:users-group-outline" className="text-blue-600 w-8 h-8" />
          Tổng số Đảng viên
        </div>
        <div className="h-48">{donutOption && <ReactECharts option={donutOption} style={{ height: "100%" }} />}</div>
      </div>
      <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-6 font-bold text-slate-700 upppercase text-2xl">
          <Icon icon="lucide:trending-up" className="text-blue-600 w-8 h-8" /> Biến động Đảng viên
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {/* TỔNG TĂNG */}
          <div className="bg-green-100 rounded-xl p-4 text-green-700 relative border-l-4 border-green-700">
            <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100" />
            <div className="text-xs font-bold uppercase mb-1">Tổng tăng</div>
            <div className="text-xl font-bold">+{data.soLuongDaKetNap + data.soLuongChuyenDen}</div>
          </div>

          {/* TỔNG GIẢM */}
          <div className="bg-red-100 rounded-xl p-4 text-red-700 relative border-l-4 border-red-700">
            <Icon icon="heroicons:arrow-trending-down-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100" />
            <div className="text-xs font-bold uppercase mb-1">Tổng giảm</div>
            <div className="text-xl font-bold">-{data.tongGiam}</div>
          </div>

          {/* ĐẦU KỲ */}
          <div className="bg-blue-100 rounded-xl p-4 text-blue-700 relative border-l-4 border-blue-700">
            <Icon icon="heroicons:flag-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-blue-700 text-blue-100" />
            <div className="text-xs font-bold uppercase mb-1">Đầu kỳ</div>
            <div className="text-xl font-bold">{data.soLuongDauKy?.toLocaleString()}</div>
          </div>

          {/* CUỐI KỲ */}
          <div className="bg-indigo-100 rounded-xl p-5 text-indigo-700 relative border-l-4 border-indigo-700">
            <Icon icon="heroicons:bolt-solid" width="1.5rem" height="1.5rem" className="absolute top-3 right-3 rounded-lg p-1 bg-indigo-700 text-indigo-100" />
            <div className="text-xs font-bold uppercase mb-1">Cuối kỳ</div>
            <div className="text-xl font-bold ">{data.tongSoDangVien?.toLocaleString()}</div>
          </div>
        </div>
        <div className="h-72">{bienDongOption && <ReactECharts option={bienDongOption} style={{ height: "100%" }} />}</div>
      </div>
      <div className="col-span-12 md:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
          <Icon icon="solar:heart-pulse-2-bold" className="text-blue-600 w-8 h-8" />
          Cơ cấu tuổi Đảng
        </div>
        <div className="h-72">{coCauTuoiOption && <ReactECharts option={coCauTuoiOption} style={{ height: "100%" }} />}</div>
      </div>
      <div className="col-span-12 md:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4 font-bold text-slate-700 upppercase text-2xl">
          <Icon icon="lucide:book-open" className="text-blue-600 w-8 h-8" /> Nguồn phát triển Đảng viên
        </div>
        <div className="h-72">{nguonPhatTrienOption && <ReactECharts option={nguonPhatTrienOption} style={{ height: "100%" }} />}</div>
      </div>

      {getCurrentInfo().maDonVi === "xahoahoi" && noiDungCongTacDang.map((item: { title: string; value: string; color: string }) => (
        <div key={item.title} className="col-span-12 lg:col-span-4 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="px-8 py-4 text-white font-bold text-2xl" style={{ backgroundColor: item.color }}>
            {item.title}
          </div>
          <div className="px-8 py-4" dangerouslySetInnerHTML={{ __html: item.value }}></div>
        </div>
      ))}

      <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-8 font-bold text-slate-800 text-2xl">
          <Icon icon="solar:shield-star-bold" className="text-blue-700 w-8 h-8" /> Mặt trận tổ quốc
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-12">
          <div className="flex  gap-4 items-center">
            <div className="p-3  rounded-full shrink-0">
              <Icon icon="eva:done-all-fill" className="text-green-700 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">100% các tổ chức cơ sở Đảng trực thuộc xây dựng và hoàn thành chương trình kiểm tra, giám sát năm 2026.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 rounded-full shrink-0">
              <Icon icon="eva:done-all-fill" className="text-green-700 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Thực hiện mô hình "Dân vận khéo": "Tuyến hẻm Cầu Ông Lãnh kiểu mẫu".</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 rounded-full shrink-0">
              <Icon icon="eva:done-all-fill" className="text-green-700 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Phấn đấu 100% các cơ quan, đơn vị trong các cụm thi đua của Thành phố được đánh giá, xếp loại "Hoàn thành tốt nhiệm vụ" trở lên.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 rounded-full shrink-0">
              <Icon icon="eva:done-all-fill" className="text-green-700 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Hoàn thành chỉ tiêu vận động quỹ "Vì người nghèo" và quỹ "Vì biển đảo quê hương - Vì tuyến đầu Tổ quốc" do Thành phố giao.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 rounded-full shrink-0">
              <Icon icon="eva:done-all-fill" className="text-green-700 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">
                Thực hiện 03 công trình "Thành phố muôn sắc hoa" do Ủy ban Mặt trận Tổ quốc Việt Nam Thành phố phát động, hướng đến Hẻm xanh, Trường học xanh và Công sở xanh.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
