import { useBanDo } from "./useHook";
import GoogleMap from "../../components/GoogleMap";

export default function BanDo() {
  const { data } = useBanDo();
  return data && data.src && <div className="w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-9rem)]">
    <GoogleMap src={data.src} />
  </div>;
}
