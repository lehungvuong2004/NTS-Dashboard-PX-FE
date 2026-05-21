import { useEffect, useState } from "react";
export const useChiTieuNghiDinh333ChiTieuQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 23,
      title: "Tỷ lệ giao quân nghĩa vụ quân sự",
      description: "Đạt tỷ lệ giao quân 100% theo chỉ tiêu được giao.",
      value: 100,
      unit:"%",
      color: "#16a34a",
    },
    {
      id: 24,
      title: "Kéo giảm tội phạm về trật tự xã hội",
      description: "Phấn đấu kéo giảm ít nhất 5% số vụ phạm tội về trật tự xã hội so với năm trước.",
      value: 5,
      unit:"% số vụ phạm tội về trật tự xã hội giảm",
      color: "#dc2626",
    },
    {
      id: 25,
      title: "Tỷ lệ điều tra khám phá án hình sự",
      description: "Đạt tỷ lệ điều tra khám phá án từ 75% trở lên.",
      value: 75,
      unit:"% điều tra khám phá án trở lên",
      color: "#ea580c",
    },
  ];
  return {
    data,
  };
};
