import { useTongQuanBanDo } from "./useHook";
import GoogleMap from "../../GoogleMap";

export default function TongQuanBanDo() {
  const { src, introduction } = useTongQuanBanDo();

  const introductionRender = () => {
    return <div className="flex-1 flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-1.5 rounded-full bg-blue-900"></div>
        <div className="text-3xl font-bold text-blue-900">Giới thiệu</div>
      </div>
      {introduction?.gioi_thieu && <div className="leading-relaxed text-slate-700 mb-6" dangerouslySetInnerHTML={{ __html: introduction?.gioi_thieu ?? "" }}></div>}
      {introduction?.lich_su_hinh_thanh && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6 mb-6">
        <div className="text-lg tracking-[0.18em] font-semibold uppercase text-blue-900 mb-2">Lịch sử & hình thành</div>
        <div className="leading-relaxed text-slate-700" dangerouslySetInnerHTML={{ __html: introduction?.lich_su_hinh_thanh ?? "" }}></div>
      </div>}
      {introduction?.vi_tri_dia_ly && <div className="rounded-2xl bg-[#002244] p-6 mb-6 text-white">
        <div className="text-2xl font-bold mb-4">Vị trí địa lý</div>
        <div className="space-y-2 leading-relaxed">
          {introduction?.vi_tri_dia_ly?.split("\n").map((item: string, index: number) => (
            <div key={index}>&#x279C;&nbsp;&nbsp;&nbsp;&nbsp;{item}</div>
          ))}
        </div>
      </div>}
      <div className="grid grid-cols-2 gap-4">
        {introduction?.dien_tich && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6">
          <div className="text-4xl font-bold text-slate-800 leading-none mb-2">{introduction?.dien_tich ?? ""} km²</div>
          <div className="text-lg text-slate-700">Diện tích tự nhiên</div>
        </div>}
        {introduction?.dan_so && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6">
          <div className="text-4xl font-bold text-slate-800 leading-none mb-2">{introduction?.dan_so ?? ""}</div>
          <div className="text-lg text-slate-700">Tổng dân số</div>
        </div>}
        {introduction?.ho_dan && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6">
          <div className="text-4xl font-bold text-slate-800 leading-none mb-2">{introduction?.ho_dan ?? ""}</div>
          <div className="text-lg text-slate-700">Hộ dân</div>
        </div>}
        {introduction?.khu_pho && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6">
          <div className="text-4xl font-bold text-slate-800 leading-none mb-2">{introduction?.khu_pho ?? ""}</div>
          <div className="text-lg text-slate-700">Khu phố</div>
        </div>}
        {introduction?.mat_do_dan_so && <div className="rounded-2xl border border-slate-300 bg-slate-100 p-6">
          <div className="text-4xl font-bold text-slate-800 leading-none mb-2">{introduction?.mat_do_dan_so ?? ""}</div>
          <div className="text-lg text-slate-700">người/km²</div>
        </div>}
      </div>
    </div>
  }

  const mapRender = () => {
    return <div className="flex-2 w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-17rem)]">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-1.5 rounded-full bg-blue-900"></div>
        <div className="text-3xl font-bold text-blue-900">Bản đồ hành chính</div>
      </div>
      {src && <GoogleMap src={src} />}
    </div>
  }

  return <div className="flex gap-16">
    {introduction && introductionRender()}
    {src && mapRender()}
  </div>
}
