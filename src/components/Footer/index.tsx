import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function Footer() {
  const currentInfo = getCurrentInfo();
  return (
    <footer className="hidden md:flex flex-col items-center justify-center mt-auto mb-0 py-2 bg-blue-900">
      <span className="text-lg text-white uppercase">{currentInfo.tenDonVi} {currentInfo.maDonVi === 'xahoahoi' && ' - Bảng thông tin tổng hợp'}</span>
      {currentInfo.thoiGianCapNhatMoiNhat && <span className="text-sm text-slate-200">Thời gian cập nhật dữ liệu: {currentInfo.thoiGianCapNhatMoiNhat}</span>}
      {/* <span className="text-sm text-slate-200">Copyright © 2026. All Rights Reserved</span> */}
    </footer>
  );
}