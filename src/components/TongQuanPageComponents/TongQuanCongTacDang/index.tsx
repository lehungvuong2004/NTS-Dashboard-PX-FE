import { Icon } from "@iconify/react";
import { useTongQuanCongTacDang } from "./useHook";
import ProgressBarPercent from "../../ProgressBarPercent";
import color from "tailwindcss/colors";

export default function TongQuanCongTacDang() {
  const { data } = useTongQuanCongTacDang();
  if (!data) return <></>;

  return (
    <div className="h-90 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="text-blue-600 shrink-0" icon="solar:users-group-two-rounded-bold" width="2rem" height="2rem" />
        <span className="text-2xl font-bold text-gray-900">Công tác Đảng</span>
      </div>
      <div className="text-base text-gray-500 mb-2">
        <span className="text-6xl font-bold text-gray-900">{data.tongSoDangVien}</span>
        {' '}Tổng số Đảng viên ({data.tongSoChiBo} chi bộ)
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-sm text-gray-900">Chỉ tiêu kết nạp</span>
          <span className="text-sm font-semibold text-gray-900">
            {data.soLuongDaKetNap}/{data.chiTieuKetNap}{' '}
            <span className="text-xs font-normal text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">{data.tyLeDaKetNapText}%</span>
          </span>
        </div>
        <ProgressBarPercent value={data.tyLeDaKetNap} color={color.blue[600]} height={4} />
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-green-100 rounded-xl p-3 text-green-700 relative border-l-4 border-green-700">
          <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" 
            className="absolute top-3 right-3 rounded-lg p-1 bg-green-700 text-green-100" />
          <div className="text-xs font-bold uppercase">Tổng tăng</div>
          <div className="text-xl font-bold">+{data.tongTang}</div>
        </div>
        <div className="bg-red-100 rounded-xl p-3 text-red-700 relative border-l-4 border-red-700">
          <Icon icon="heroicons:arrow-trending-down-solid" width="1.5rem" height="1.5rem" 
            className="absolute top-3 right-3 rounded-lg p-1 bg-red-700 text-red-100" />
          <div className="text-xs font-bold uppercase">Tổng giảm</div>
          <div className="text-xl font-bold">-{data.tongGiam}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-sm uppercase text-gray-700">Đầu kỳ</div>
          <div className="text-xl font-bold text-gray-900">{data.dauKy}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-sm uppercase text-gray-700">Cuối kỳ</div>
          <div className="text-xl font-bold text-gray-900">{data.cuoiKy}</div>
        </div>
      </div>
    </div>
  );
}