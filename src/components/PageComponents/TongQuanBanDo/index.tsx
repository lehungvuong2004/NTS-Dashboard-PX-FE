import { useTongQuanBanDo } from "./useHook";
import GoogleMap from "../../GoogleMap";

export default function TongQuanBanDo() {
  const { src } = useTongQuanBanDo();
  return src && <div className="w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-30rem)]">
    <GoogleMap src={src} />
  </div>;
}
