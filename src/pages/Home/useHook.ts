import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";

export const useHome = () => {
  const { showLoading, hideLoading } = useLoadingActions();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    showLoading();
    setTimeout(() => hideLoading(), 2000)
    setData(null);
  }, []);

  return { data }
}
