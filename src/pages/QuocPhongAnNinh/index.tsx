import { Icon } from "@iconify/react";
import { useQuocPhongAnNinh } from "./useQuocPhongAnNinh";

export default function QuocPhongAnNinh() {

  const { congAnData, quanSuData } = useQuocPhongAnNinh();

  const renderCongAn = () => (
    <div className="card p-4 pt-8">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="uil:shield" width="1.5rem" height="1.5rem" className="text-red-600" />
        <div className="text-lg font-bold text-gray-900">Linh vực Công an</div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
          <div className="text-sm text-gray-600">Vụ hình sự</div>
          <div className="text-3xl font-bold text-blue-600">{congAnData?.tongSoVuHinhSu ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4 ring-1 ring-violet-200/60">
          <div className="text-sm text-gray-600">Tin báo xử lý</div>
          <div className="text-3xl font-bold text-blue-600">{congAnData?.tongSoTinBao ?? '---'}/{congAnData?.tongSoTinBaoDaXuLy ?? '---'}</div>
          <div className="text-sm text-gray-500">{congAnData?.tyLe ?? '---'}% hoàn thành</div>
        </div>
        <div className="flex flex-col gap-1 bg-white rounded-xl border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Va chạm GT</div>
          <div className="text-2xl font-bold text-gray-900">{congAnData?.tongSoVaChamGT ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-white rounded-xl border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Cháy nhỏ</div>
          <div className="text-2xl font-bold text-gray-900">{congAnData?.tongSoChayNho ?? '---'}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-8 mb-4">
        <Icon icon="solar:star-outline" width="1.5rem" height="1.5rem" className="text-blue-700" />
        <div className="text-lg font-bold text-gray-900">Đánh giá chung</div>
      </div>
      <ul className="space-y-2 text-sm text-gray-700">
        {congAnData?.danhGiaChung.map((item: any) => (
          <li key={item} className="flex items-start gap-2">
            <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  
  const renderQuanSu = () => (
    <div className="card p-4 pt-8">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="uil:shield" width="1.5rem" height="1.5rem" className="text-red-600" />
        <div className="text-lg font-bold text-gray-900">Lĩnh vực Quốc phòng An ninh</div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
          <div className="text-sm text-gray-600">Số lượng đăng ký khám sức khỏe nghĩa vụ quân sự</div>
          <div className="text-3xl font-bold text-blue-600">{quanSuData?.tongSoDangKyKhamNVQS ?? '---'}/{quanSuData?.tongSoCongDan ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4 ring-1 ring-violet-200/60">
          <div className="text-sm text-gray-600">Chỉ tiêu xây dựng dân quân</div>
          <div className="text-3xl font-bold text-blue-600">{quanSuData?.tongSoDanQuan ?? '---'}/{quanSuData?.tongSoCongDanDanQuan ?? '---'}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-8 mb-4">
        <Icon icon="solar:star-outline" width="1.5rem" height="1.5rem" className="text-blue-700" />
        <div className="text-lg font-bold text-gray-900">Đánh giá chung</div>
      </div>
      <ul className="space-y-2 text-sm text-gray-700">
        <li className="flex items-start gap-2">
          <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
          <span>Tỉ lệ công dân đăng ký khám sức khỏe nghĩa vụ quân sự đạt 99% trên tổng số 904 công dân</span>
        </li>
        <li className="flex items-start gap-2">
          <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
          <span>Tỷ lệ hoàn thành chỉ tiêu xây dựng lực lượng dân quân đạt 100%.</span>
        </li>
      </ul>
    </div>
  );

  return <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 md:mb-0">
    {renderCongAn()}
    {renderQuanSu()}
  </div>;
}