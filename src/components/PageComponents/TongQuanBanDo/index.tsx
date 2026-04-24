import { useTongQuanBanDo } from "./useHook";
import GoogleMap from "../../GoogleMap";

export default function TongQuanBanDo() {
  const { mid } = useTongQuanBanDo();
  return mid && <div className="w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-30rem)]">
    <GoogleMap mid={mid} />
  </div>;
}
