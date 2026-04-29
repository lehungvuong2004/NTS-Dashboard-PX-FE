import { useEffect, useState } from "react";
import { getCurrentInfo, useLoadingActions } from "../../features/generral/generralHooks";

export const useTongQuanV1 = () => {
  const { showLoading, hideLoading } = useLoadingActions();

  const [time, setTime] = useState<string>('--:--:--');
  const [date, setDate] = useState<string>('--');
  const [year, setYear] = useState<string>('--');
  const [updatedTime, setUpdatedTime] = useState<string>('');

  useEffect(() => {
    // clock
    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('vi-VN', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      });
      const dateStr = now.toLocaleDateString('vi-VN', { 
        weekday: 'long', 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
      });
      setTime(timeStr);
      setDate(dateStr);
      setYear(dateStr.split('/')[2]);
    };
    updateClock();

    showLoading();
    setTimeout(() => hideLoading(), 500)
    setUpdatedTime(getCurrentInfo().thoiGianCapNhatMoiNhat);
  }, []);

  return { time, date, year, updatedTime }
}
