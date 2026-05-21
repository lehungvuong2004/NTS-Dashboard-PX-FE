import { useEffect, useState } from "react";

export const useChiTieuNghiDinh333ChiTieuVanHoaXaHoi = () => {

  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 4,
      title: "Tỷ lệ dân số tham gia bảo hiểm y tế",
      description: "Kế hoạch năm 2026 đạt từ 95% trở lên.",
      value: 95,
      max: 100,
      totalText: "95%",
      color: "#2563eb",
    },
    {
      id: 5,
      title: "Tỷ lệ lực lượng lao động trong độ tuổi tham gia bảo hiểm xã hội",
      description: "Kế hoạch đạt mức 59,5%.",
      value: 59.5,
      max: 100,
      totalText: "59,5%",
      color: "#0d9488",
    },
    {
      id: 6,
      title: "Tỷ lệ trường Mầm non đạt chuẩn Quốc gia",
      description: "Phấn đấu đạt chỉ tiêu 50%.",
      value: 50,
      max: 100,
      totalText: "50%",
      color: "#16a34a",
    },
    {
      id: 7,
      title: "Tỷ lệ trường Tiểu học đạt chuẩn Quốc gia",
      description: "Phấn đấu đạt chỉ tiêu 25%.",
      value: 25,
      max: 100,
      totalText: "25%",
      color: "#ea580c",
    },
    {
      id: 8,
      title: "Tỷ lệ trường Trung học cơ sở đạt chuẩn Quốc gia",
      description: "Chỉ tiêu kế hoạch đề ra là 0%.",
    },
    {
      id: 9,
      title: "Bảo đảm số phòng học/10.000 dân trong độ tuổi đi học (từ 3 đến 18 tuổi)",
      description: "Tối thiểu đạt 259 phòng học.",
      value: 100, 
      max: 100,
      totalText: "259",
      color: "#8b5cf6",
    },
    {
      id: 10,
      title: "Tỷ lệ hoàn thành cấp Trung học cơ sở",
      description: "Kế hoạch đạt tỷ lệ hoàn thành 99%.",
      value: 99,
      max: 100,
      totalText: "99%",
      color: "#0284c7",
    },
    {
      id: 11,
      title: "Giảm tỷ lệ hộ nghèo theo chuẩn nghèo đa chiều",
      description: "Thực hiện rà soát theo kế hoạch năm.",
    },
    {
      id: 12,
      title: "Tỷ lệ khu phố văn hóa",
      description: "Kế hoạch đạt mục tiêu 95%.",
      value: 95,
      max: 100,
      totalText: "95%",
      color: "#db2777",
    },
    {
      id: 13,
      title: "Tỷ lệ gia đình văn hóa",
      description: "Kế hoạch đạt mục tiêu 93%.",
      value: 93,
      max: 100,
      totalText: "93%",
      color: "#e11d48",
    },
    {
      id: 14,
      title: "Tỷ lệ trẻ em dưới 01 tuổi được tiêm chủng đầy đủ các loại vắc xin",
      description: "Bảo đảm đạt tỷ lệ từ 95% trở lên.",
      value: 95,
      max: 100,
      totalText: "95%",
      color: "#4f46e5",
    },
    {
      id: 15,
      title: "Số lao động trên địa bàn được giới thiệu việc làm",
      description: "Chỉ tiêu kế hoạch giới thiệu cho 500 lao động.",
      value: 500,
      unit: "lao động",
      color: "#059669",
    },
    {
      id: 16,
      title: "Xây dựng mô hình du lịch phù hợp với địa phương",
      description: "Xây dựng 01 mô hình hoặc phối hợp tổ chức 01 chương trình du lịch gắn kết các điểm đến, di tích trên địa bàn.",
      value: 1,
      unit: "mô hình",
      color: "#ca8a04",
    },
  ];

  return {  
    data
  };
};

