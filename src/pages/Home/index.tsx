export default function Home() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="p-5">
          <div className="text-sm font-semibold text-gray-700">Công tác Đảng</div>
          <div className="text-3xl font-bold text-gray-900">3.304</div>
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
            <span>Tổng số Đảng viên (185 chi bộ)</span>
            <span>
              Chỉ tiêu kết nạp:{" "}
              <span className="font-semibold">35/99</span>{" "}
              <span className="text-red-600 font-semibold">(35,35%)</span>
            </span>
          </div>
        </div>  
        <hr className="border-gray-200" />
        <div className="grid grid-cols-2 gap-3 text-center text-white text-sm font-semibold p-4">
          <div className="rounded-xl bg-emerald-600 p-4 flex justify-between items-center">
            <span className="uppercase tracking-wide text-base">TỔNG TĂNG</span>
            <span className="text-lg">+49</span>
          </div>
          <div className="rounded-xl bg-red-600/70 p-4 flex justify-between items-center">
            <span className="uppercase tracking-wide text-base">TỔNG GIẢM</span>
            <span className="text-lg">-15</span>
          </div>
          <div className="flex items-center justify-between bg-slate-100 rounded-xl px-4 py-3 text-sm">
            <span className="text-gray-600">Đầu kỳ</span>
            <span className="font-semibold text-gray-900">3.230</span>
          </div>
          <div className="flex items-center justify-between bg-slate-100 rounded-xl px-4 py-3 text-sm">
            <span className="text-gray-600">Cuối kỳ</span>
            <span className="font-semibold text-gray-900">3.264</span>
          </div>
        </div>
      </div>
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="p-5">
          <div className="text-sm font-semibold text-gray-700">Kinh tế - Xã hội</div>
          <div className="font-bold text-gray-900">
            <span className="text-3xl">64,9</span>
            {' '}
            <span className="text-xl">tỷ</span>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-gray-600">
            Kế hoạch năm 2026: 427 tỷ VNĐ
          </div>
        </div>  
        <hr className="border-gray-200" />
        <div className="grid grid-cols-2 gap-3 text-center text-sm font-semibold p-4">
          <div className="bg-gray-200 p-4 rounded-xl text-center">
            <div className="text-gray-900 text-lg font-bold">10</div>
            <div className="text-gray-600 uppercase font-normal">TỔNG DỰ ÁN</div>
          </div>
          <div className="bg-gray-200 p-4 rounded-xl text-center">
            <div className="text-orange-500 text-lg font-bold">03</div>
            <div className="text-gray-600 uppercase font-normal">ĐANG THỰC HIỆN</div>
          </div>
        </div>
      </div>
      <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-4 grid grid-cols-2 grid-rows-[auto_1fr] gap-4">
        <div className="col-span-2 py-1 text-sm font-semibold text-gray-700">Phản ánh kiến nghị</div>
        <div className="col-span-1 row-span-2 bg-gray-200 p-4 rounded-xl">
          {/* chart ở đây */}
        </div>
        <div className="col-span-1 row-span-1 bg-gray-200 p-4 rounded-xl text-center">
          <div className="text-orange-500 text-lg font-bold">03</div>
          <div className="text-gray-600 uppercase font-normal">ĐANG THỰC HIỆN</div>
        </div>
        <div className="col-span-1 row-span-1 bg-gray-200 p-4 rounded-xl text-center">
          <div className="text-orange-500 text-lg font-bold">03</div>
          <div className="text-gray-600 uppercase font-normal">ĐANG THỰC HIỆN</div>
        </div>
      </div>
    </div>
  );
}
