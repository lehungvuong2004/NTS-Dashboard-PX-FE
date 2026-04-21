import { useBanDo } from "./useHook";
import GoogleMap from "../../components/PageComponents/GoogleMap";

export default function BanDo() {
  const { data } = useBanDo();
  return data && data.mid && <div className="w-full h-[calc(100vh-5.4rem)] md:h-[calc(100vh-9rem)]">
    <GoogleMap mid={data.mid} />
  </div>;
}
