import { Icon } from "@iconify/react";
import { useTongQuanDanhGiaChung } from "./useHook";

export default function TongQuanDanhGiaChung() {
  const { data } = useTongQuanDanhGiaChung();
  if (data === undefined) console.error("TongQuanDanhGiaChung: data is not loaded");

  return (
    <div className="h-full card p-4">
      <div className="flex items-center gap-2 mb-8">
        <Icon className="text-blue-600" icon="streamline-sharp:star-badge-solid" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Đánh giá chung &amp; Điểm nổi bật {data?.year}</span>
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
  );
}