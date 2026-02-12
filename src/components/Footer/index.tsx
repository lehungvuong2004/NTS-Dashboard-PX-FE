import { TEN_DON_VI } from "../../constants";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center mt-auto mb-0 py-2 bg-blue-900">
      <span className="text-lg text-white">HỘI ĐỒNG NHÂN DÂN VÀ ỦY BAN NHÂN DÂN {TEN_DON_VI.toUpperCase()}</span>
      <span className="text-sm text-slate-200">Copyright © 2026. All Rights Reserved</span>
      {/* <span className="text-sm text-gray-400">Phát triển bởi Trung tâm kinh doanh giải pháp</span> */}
    </footer>
    // <footer className="flex flex-col items-center justify-center border-t border-slate-200 mt-auto mb-0 py-4 bg-white">
    //   <span className="text-sm text-slate-500">Copyright © 2026. All Rights Reserved</span>
    // </footer>
  );
}