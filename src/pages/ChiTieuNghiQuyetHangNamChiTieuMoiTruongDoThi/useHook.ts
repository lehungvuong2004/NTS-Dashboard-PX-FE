import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetHangNamChiTieuMoiTruongDoThi = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 14,
      title: "Tỷ lệ hộ dân được sử dụng nước sạch",
      description: "100% hộ dân được sử dụng nước sạch.",
      value: 22.193,
      max: 22.193,
      unit: "hộ dân",
      color: "#0284c7",
    },
    {
      id: 15,
      title: "Thu gom và xử lý chất thải, nước thải đúng quy định",
      description: "100% rác thải sinh hoạt, chất thải y tế và nước thải công nghiệp được thu gom và xử lý đúng quy định.",
      value: 18.344,
      max: 18.3444,
      unit: "xử lý",
      color: "#16a34a",
    },
    {
      id: 16,
      title: "Tỷ lệ thu gom chất thải rắn sinh hoạt, phương tiện đạt chuẩn",
      description: "Tỷ lệ thu gom chất thải rắn sinh hoạt, phương tiện đạt chuẩn và đảm bảo vệ sinh môi trường đạt 100%.",
      value: 8.888,
      max: 8.888,
      unit: "đạt chuẩn",
      color: "#0d9488",
    },
    {
      id: 17,
      title: "Thống kê, rà soát các điểm phức tạp về trật tự lòng lề đường",
      description: "Thống kê, rà soát các điểm phức tạp về trật tự lòng lề đường và kéo giảm 30% điểm phức tạp trong năm 2026.",
      value: 45,
      max: 140,
      unit: "giảm",
      color: "#ea580c",
    },
  ];

  return {
    data,
  };
};
