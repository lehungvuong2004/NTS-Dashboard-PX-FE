import { useTongQuanBanDo } from "./useHook";
import GoogleMap from "../../GoogleMap";

export default function TongQuanBanDo() {
  const { src, introduction } = useTongQuanBanDo();

  return <div className="flex gap-4">
    {introduction && <div className="flex-1 card p-4 h-[calc(100vh-5.4rem)] md:h-[calc(100vh-12rem)]">
      <div className="text-3xl font-bold text-gray-900 indent-4 mb-4">{introduction.title}</div>
      <div className="overflow-y-auto text-lg" dangerouslySetInnerHTML={{ __html: introduction.description }}></div>
    </div>}
    {src && <div className="flex-2 w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-12rem)]">
      <GoogleMap src={src} />
    </div>}
  </div>
}
