import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetDaiHoiChiTieuMoiTruongDoThi = () => {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 14,
      title: "Tỷ lệ dân số được sử dụng nước sạch",
      description: "Hằng năm, tỷ lệ dân số được sử dụng nước sạch đạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
    {
      id: 15,
      title: "Tỷ lệ thu gom chất thải rắn sinh hoạt",
      description: "Hằng năm, tỷ lệ thu gom chất thải rắn sinh hoạt đạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 16,
      title: "Tỷ lệ xử lý chất thải y tế và nước thải công nghiệp",
      description: "Hằng năm, tỷ lệ xử lý chất thải y tế và nước thải công nghiệp đạt 100%.",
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
