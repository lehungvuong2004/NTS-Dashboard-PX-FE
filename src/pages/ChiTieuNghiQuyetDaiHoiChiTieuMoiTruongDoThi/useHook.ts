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
      value: 1285,
      max: 1285,
      unit: "hộ dân",
      color: "#0284c7",
    },
    {
      id: 15,
      title: "Tỷ lệ thu gom chất thải rắn sinh hoạt",
      description: "Hằng năm, tỷ lệ thu gom chất thải rắn sinh hoạt đạt 100%.",
      value: 34854,
      max: 34854,
      unit: "tấn",
      color: "#16a34a",
    },
    {
      id: 16,
      title: "Tỷ lệ xử lý chất thải y tế và nước thải công nghiệp",
      description: "Hằng năm, tỷ lệ xử lý chất thải y tế và nước thải công nghiệp đạt 100%.",
      value: 23647,
      max: 23647,
      unit: "tấn",
      color: "#0d9488",
    },
  ];

  return {
    data,
  };
};
