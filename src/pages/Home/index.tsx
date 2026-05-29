import { useHome } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
import TongQuanV1 from '../TongQuanV1';
import TongQuanV2 from '../TongQuanV2';
import TongQuanV3 from "../TongQuanV3";

export default function Home() {
  const { } = useHome();

  switch (getCurrentInfo().maTrangChu) {
    case 'tong_quan_v2':
      return <TongQuanV2 />;
    case 'tong_quan_v3':
      return <TongQuanV3 />;
    default:
      return <TongQuanV1 />;
  }
}
