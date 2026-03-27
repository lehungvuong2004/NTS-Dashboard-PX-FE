import { useKinhTeXaHoi } from "../KinhTeXaHoi/useHook";
import { Icon } from "@iconify/react";  

export default function HanhChinhCong() {
   const {
      cchcChuyenDoiSoData,
    } = useKinhTeXaHoi();
    const renderChuyenDoiSo = () => (
      <div className="card p-4 h-78">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Chuyển đổi số</div>
        </div>
        {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
          <div className="flex items-center gap-3">
            <Icon icon="solar:folder-with-files-outline" width="2rem" height="2rem" className="text-gray-500" />
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">TỔNG HỒ SƠ</div>
              <div className="text-3xl font-bold text-gray-900">{cchcChuyenDoiSoData?.tongSoHoSo ?? '---'}</div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeDungHan ?? '---'}% Đúng hạn</span>
            <span className="font-semibold text-red-600">{cchcChuyenDoiSoData?.tyLeQuaHan ?? '---'}% Quá hạn</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-800 uppercase tracking-wide">
              <Icon icon="mdi:earth" width="1rem" height="1rem" />
              NỘP TRỰC TUYẾN
            </div>
            <div className="text-2xl font-bold text-blue-700">{cchcChuyenDoiSoData?.tongSoNopTrucTuyen ?? '---'}</div>
          </div>
          <div className="flex flex-col gap-1 bg-gray-50 rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
              <Icon icon="mdi:office-building-outline" width="1rem" height="1rem" />
              NỘP TRỰC TIẾP
            </div>
            <div className="text-2xl font-bold text-gray-800">{cchcChuyenDoiSoData?.tongSoNopTrucTiep ?? '---'}</div>
          </div>
        </div>
        <div className="text-base font-bold text-gray-900 mb-3">Chuyển đổi số</div> */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">VNEID kích hoạt</span>
            <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.vneidKichHoat ?? '---'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Số hóa hồ sơ</span>
            <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.soHoaHoSo ?? '---'} trang</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Dịch vụ mức 4</span>
            <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.dichVuMuc4 ?? '---'} hồ sơ</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Tỷ lệ số hóa</span>
            <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeSoHoa ?? '---'}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Phiên CDS cộng đồng</span>
            <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.phienCdsCongDong ?? '---'} phiên</span>
          </div>
        </div>
        {/* <div className="text-base font-bold text-gray-900 mb-3">Chỉ tiêu KTXH</div>
        {cchcChuyenDoiSoData?.chiTieuKTXH.map((item: any) => (
          <li key={item} className="flex items-start gap-2">
            <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))} */}
      </div>
    )
  
  return (
    <div>
   <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
          <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderChuyenDoiSo()}
      </div>
    </div>
    </div>
  );
}