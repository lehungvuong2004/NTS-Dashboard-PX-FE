import { useHome } from "./useHook";
import { getCurrentInfo } from "../../features/generral/generralHooks";
import TongQuanV2 from '../TongQuanV2';
import TongQuanV1 from '../TongQuanV1';

export default function Home() {
  const { } = useHome();

  if (getCurrentInfo().maTrangChu === 'tong_quan_v2') {
    return <TongQuanV2 />;
  }
  return <TongQuanV1 />;
}
