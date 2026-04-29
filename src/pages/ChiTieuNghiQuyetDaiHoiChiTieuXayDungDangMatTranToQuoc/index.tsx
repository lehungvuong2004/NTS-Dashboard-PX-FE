import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
// import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function ChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc() {
  const { data, donutOption, bienDongOption, coCauTuoiOption, nguonPhatTrienOption } = useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc();
  if (!data) return null;

  return (
    <div className="px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 grid grid-cols-12 gap-4">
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

      {getCurrentInfo().maDonVi === "xahoahoi" && (
        <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-8">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-2xl">
            <Icon icon="solar:shield-star-bold" className="text-blue-700 w-8 h-8" /> Nội dung công tác Đảng
          </div>
          <div className="px-4 text-xl">
            <p className="font-bold">1. Giám sát chi bộ ấp 1</p>
            <p className="indent-4">
              Giám sát đối với Chi bộ ấp 1 và đồng chí Võ Ngọc Bảo, ĐUV, Bí thư Chi bộ trong việc thực hiện Kết luận số 01-KL/TW, ngày 18/5/2021 của Bộ chính trị tiếp tục thực hiện Chỉ thị số 05-CT/TW
              về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh gắn với Kết luận 21-KL/TW, ngày 25/10/2021 của Ban Chấp hành Trung ương Đảng (Khóa XIII) về đẩy mạnh xây dựng,
              chỉnh đốn Đảng và hệ thống chính trị; kiên quyết ngăn chặn, đẩy lùi, xử lý nghiêm cán bộ, đảng viên suy thoái về tư tưởng chính trị, đạo đức, lối sống, biểu hiện “tự diễn biến”, “tự
              chuyển hóa”.
            </p>
            <p className="font-bold">2. Giám sát chi bộ ấp 3</p>
            <p className="indent-4">
              Giám sát đối với Chi bộ ấp 3 và đồng chí Trần Huy Quyền, Bí thư Chi bộ trong việc thực hiện công tác lãnh đạo, chỉ đạo tạo nguồn, phát triển đảng viên và đánh giá chất lượng đảng viên
              hằng năm.
            </p>
            <p className="font-bold">3. Kê khai tài sản</p>
            <p className="indent-4">Xác minh tài sản, thu nhập năm 2026 đối với 07 đồng chí là cán bộ diện Ban Thường vụ Đảng ủy quản lý, cụ thể như sau:</p>
            <p className="indent-8">01. Đồng chí Vũ Quang Khải, ĐUV, Phó Bí thư Đảng ủy Công ty cổ phần Cao su Hòa Bình;</p>
            <p className="indent-8">02. Đồng chí Hoàng Đình Tỉnh, ĐUV, Phó Chỉ huy trưởng BCH Quân sự xã;</p>
            <p className="indent-8">03. Đồng chí Võ Ngọc Bảo, ĐUV, Bí thư Chi bộ ấp 1;</p>
            <p className="indent-8">04. Đồng chí Phan Thị Tố Nga, Phó Trưởng phòng Văn hóa-xã hội;</p>
            <p className="indent-8">05. Đồng chí Nguyễn Mạc Trí, Bí thư Chi bộ trường THCS Quang Trung;</p>
            <p className="indent-8">06. Đồng chí Đồng Thị Huế, Phó Bí thư Chi bộ trường Tiểu học Lương Thế Vinh;</p>
            <p className="indent-8">07. Đồng chí Hoàng Thị Hảo, Phó Bí thư Chi bộ trường Mầm non Hòa Hưng.</p>
          </div>
        </div>
      )}

      <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-8 font-bold text-slate-800 text-2xl">
          <Icon icon="solar:shield-star-bold" className="text-blue-700 w-8 h-8" /> Mặt trận tổ quốc
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-12">
          <div className="flex  gap-4 items-center">
            <div className="p-3 bg-green-200 rounded-full shrink-0">
              <Icon icon="solar:checklist-minimalistic-bold" className="text-green-400 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">100% các tổ chức cơ sở Đảng trực thuộc xây dựng và hoàn thành chương trình kiểm tra, giám sát năm 2026.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-yellow-200 rounded-full shrink-0">
              <Icon icon="solar:users-group-rounded-bold" className="text-yellow-400 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Thực hiện mô hình "Dân vận khéo": "Tuyến hẻm Cầu Ông Lãnh kiểu mẫu".</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-red-200 rounded-full shrink-0">
              <Icon icon="solar:medal-star-circle-bold" className="text-red-400 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Phấn đấu 100% các cơ quan, đơn vị trong các cụm thi đua của Thành phố được đánh giá, xếp loại "Hoàn thành tốt nhiệm vụ" trở lên.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-blue-200 rounded-full shrink-0">
              <Icon icon="solar:hand-heart-bold" className="text-blue-400 w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg text-slate-500 font-medium">Hoàn thành chỉ tiêu vận động quỹ "Vì người nghèo" và quỹ "Vì biển đảo quê hương - Vì tuyến đầu Tổ quốc" do Thành phố giao.</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-fuchsia-200 rounded-full shrink-0">
              <Icon icon="solar:leaf-bold" className="text-fuchsia-400 w-8 h-8" />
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
