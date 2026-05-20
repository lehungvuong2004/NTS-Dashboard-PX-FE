import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetDaiHoiChiTieuVanHoaXaHoi = () => {
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 6,
      title: "Tỷ lệ giải quyết hồ sơ hành chính đúng hạn",
      description: "Hằng năm, tỷ lệ giải quyết hồ sơ hành chính đúng hạn trên các lĩnh vực đạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 7,
      title: "Tăng thu nhập bình quân đầu người",
      description: "Thu nhập bình quân đầu người trên địa bàn đến năm 2030 so với năm 2025 tăng 25%.",
      value: 25,
      remain: 75,
      totalText: "25%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 8,
      title: "Tỷ lệ Khu phố đạt chuẩn văn hóa",
      description: "Đến năm 2030, tỷ lệ Khu phố đạt chuẩn văn hóa đạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0d9488",
      textColor: "text-teal-600",
    },
    {
      id: 9,
      title: "Tỷ lệ Gia đình đạt chuẩn văn hóa",
      description: "Đến năm 2030, tỷ lệ Gia đình đạt chuẩn văn hóa trên địa bàn phường đạt 99%.",
      value: 99,
      remain: 1,
      totalText: "99%",
      color: "#db2777", 
      textColor: "text-pink-600",
    },
    {
      id: 10,
      title: "Xây dựng trường đạt chuẩn quốc gia, tiên tiến, hội nhập",
      description: "Đến năm 2030, phấn đấu xây dựng 15% - 20% trường đạt chuẩn quốc gia và 01 trường đạt chuẩn tiên tiến, hội nhập.",
      value: 20,
      remain: 80,
      totalText: "15-20%",
      color: "#ea580c",
      textColor: "text-orange-500",
    },
    {
      id: 11,
      title: "Tỷ lệ tốt nghiệp Trung học cơ sở",
      description: "Đến năm 2030, tỷ lệ tốt nghiệp Trung học cơ sở đạt 99,5%.",
      value: 99.5,
      remain: 0.5,
      totalText: "99,5%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
    {
      id: 12,
      title: "Tỷ lệ dân số tham gia bảo hiểm y tế",
      description: "Đến năm 2030, tỷ lệ dân số tham gia bảo hiểm y tế đạt 97%.",
      value: 97,
      remain: 3,
      totalText: "97%",
      color: "#4f46e5",
      textColor: "text-indigo-600",
    },
    {
      id: 13,
      title: "Tỷ lệ trẻ em dưới 01 tuổi được tiêm chủng đầy đủ",
      description: "Hằng năm, tỷ lệ trẻ em dưới 01 tuổi được tiêm chủng đầy đủ các loại vắc xin quy định đạt 98%.",
      value: 98,
      remain: 2,
      totalText: "98%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
  ];

  return {
    data,
  };
};
