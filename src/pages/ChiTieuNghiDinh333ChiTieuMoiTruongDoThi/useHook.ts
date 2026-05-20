import { useEffect, useState } from "react";

export const useChiTieuNghiDinh333ChiTieuMoiTruongDoThi = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);

  const DATA = [
    {
      id: 17,
      title: "Tỷ lệ hộ dân được sử dụng nước sạch",
      description: "Kế hoạch năm 2026 bảo đảm đạt tỷ lệ 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
    {
      id: 18,
      title: "Tỷ lệ chất thải rắn sinh hoạt được thu gom, xử lý đúng quy định",
      description: "Bảo đảm đạt tỷ lệ thu gom và xử lý rác thải sinh hoạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 19,
      title: "Tỷ lệ cơ sở sản xuất kinh doanh, dịch vụ xử lý nước thải đạt tiêu chuẩn môi trường",
      description: "Kế hoạch yêu cầu đạt tỷ lệ xử lý nước thải đạt chuẩn 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0d9488",
      textColor: "text-teal-600",
    },
  ];
  return {
    data,
  };
};
