import { useEffect, useState } from "react";
export const useChiTieuNghiDinh333ChiTieuQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: "17",
      title: "Tỷ lệ dân số được sử dụng nước sạch",
      description: "Kế hoạch bảo đảm đạt tỷ lệ 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
    {
      id: "18",
      title: "Tỷ lệ thu gom chất thải rắn sinh hoạt đạt chuẩn",
      description: "Phấn đấu thu gom chất thải rắn sinh hoạt đạt tỷ lệ 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: "19",
      title: "Tỷ lệ chất thải y tế được xử lý đạt quy chuẩn",
      description: "Duy trì tỷ lệ xử lý chất thải y tế đạt quy chuẩn 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0d9488",
      textColor: "text-teal-600",
    },
    {
      id: "20",
      title: "Tỷ lệ xử lý nước thải công nghiệp",
      description: "Duy trì tỷ lệ xử lý nước thải công nghiệp đạt chuẩn 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#06b6d4",
      textColor: "text-cyan-500",
    },
    {
      id: "22.1",
      title: "Số lượng cây xanh bóng mát thêm mới",
      description: "Kế hoạch trồng thêm mới 200 cây xanh bóng mát trên địa bàn.",
      value: 100, 
      remain: 0,
      totalText: "100%",
      color: "#22c55e",
      textColor: "text-green-500",
    },
    {
      id: "22.2",
      title: "Diện tích công viên thêm mới",
      description: "Hoàn thành công tác chuẩn bị đầu tư để xây dựng công viên đảm bảo đến năm 2030 hoàn thành phát triển 02 ha công viên.",
      value: 100,
      remain: 0,
      totalText: 2,
      color: "#84cc16",
      textColor: "text-lime-500",
    },
  ];
  return {
    data,
  };
};
