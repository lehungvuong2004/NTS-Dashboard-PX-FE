import { getCurrentInfo } from "../../features/generral/generralHooks";

export default function Footer() {
  return (
    <footer className="hidden md:flex flex-col items-center justify-center mt-auto mb-0 py-2 bg-blue-900">
      <span className="text-lg text-white uppercase">{getCurrentInfo().tenDonVi} {getCurrentInfo().maDonVi === 'xahoahoi' && ' - Bảng thông tin tổng hợp'}</span>
      <span className="text-sm text-slate-200">Thời gian cập nhật dữ liệu: 22/04/2026 07:53</span>
      {/* <span className="text-sm text-slate-200">Copyright © 2026. All Rights Reserved</span> */}
    </footer>
  );
}