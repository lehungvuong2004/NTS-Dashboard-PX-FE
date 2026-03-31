import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function Footer() {
  return (
    <footer className="hidden md:flex flex-col items-center justify-center mt-auto mb-0 py-2 bg-blue-900">
      <span className="text-lg text-white uppercase">{getCurrentInfo().tenDonVi} {getCurrentInfo().maDonVi === 'xahoahoi' && ' - Bảng thông tin tổng hợp'}</span>
      <span className="text-sm text-slate-200">{ getCurrentInfo().maDonVi === 'xahoahoi' ? 'Thời gian cập nhật dữ liệu: 24/03/2026 09:07' : 'Copyright © 2026. All Rights Reserved' }</span>
    </footer>
  );
}