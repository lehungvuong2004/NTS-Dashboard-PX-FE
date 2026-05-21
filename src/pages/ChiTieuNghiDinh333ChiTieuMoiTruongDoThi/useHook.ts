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
      value: 1285,
      max: 1285,
      unit: "hộ dân",
      color: "#0284c7",
    },
    {
      id: 18,
      title: "Tỷ lệ chất thải rắn sinh hoạt được thu gom, xử lý đúng quy định",
      description: "Bảo đảm đạt tỷ lệ thu gom và xử lý rác thải sinh hoạt 100%.",
      value: 34854,
      max: 34854,
      unit: "tấn",
      color: "#16a34a",
    },
    {
      id: 19,
      title: "Tỷ lệ cơ sở sản xuất kinh doanh, dịch vụ xử lý nước thải đạt tiêu chuẩn môi trường",
      description: "Kế hoạch yêu cầu đạt tỷ lệ xử lý nước thải đạt chuẩn 100%.",
      value: 23647,
      max: 23647,
      unit: "tấn",
      color: "#0d9488",
    },
    {
      id: "20",
      title: "Tỷ lệ xử lý nước thải công nghiệp",
      description: "Duy trì tỷ lệ xử lý nước thải công nghiệp đạt chuẩn 100%.",
      value: 38,
      max: 38,
      unit: "cơ sở",
      color: "#06b6d4",
    },
    {
      id: "22.1",
      title: "Số lượng cây xanh bóng mát thêm mới",
      description: "Kế hoạch trồng thêm mới 200 cây xanh bóng mát trên địa bàn.",
      value: 200, 
      unit: "cây xanh",
      color: "#22c55e",
    },
    {
      id: "22.2",
      title: "Diện tích công viên thêm mới",
      description: "Hoàn thành công tác chuẩn bị đầu tư để xây dựng công viên đảm bảo đến năm 2030 hoàn thành phát triển 02 ha công viên.",
      value: 2,
      unit: "công viên",
      color: "#84cc16",
    },
  ];
  return {
    data,
  };
};
