import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetHangNamChiTieuVanHoaXaHoi = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);

  const DATA = [
    {
      id: 6,
      title: "Tỷ lệ giải quyết hồ sơ hành chính đúng hạn",
      description: "Đạt 100% trên các lĩnh vực.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 7,
      title: "Phấn đấu 100% Khu phố đạt chuẩn văn hóa",
      description: "99% Gia đình đạt chuẩn văn hóa.",
      value: 99,
      remain: 1,
      totalText: "99%",
      color: "#14b8a6",
      textColor: "text-teal-600",
    },
    {
      id: 8,
      title: "Tỷ lệ người dân tham gia bảo hiểm y tế",
      description: "Đạt từ 95% trở lên (lộ trình đến 2030 bao phủ toàn dân).",
      value: 95,
      remain: 5,
      totalText: "95%",
      color: "#f59e0b",
      textColor: "text-amber-600",
    },
    {
      id: 9,
      title: "Tỷ lệ trẻ em dưới 1 tuổi được tiêm chủng đầy đủ",
      description: "Đạt các loại vắc xin quy định đạt 98%.",
      value: 98,
      remain: 2,
      totalText: "98%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
    {
      id: 10,
      title: "Duy trì tỷ lệ tốt nghiệp Trung học cơ sở",
      description: "Đạt 99,5% trở lên.",
      value: 99.5,
      remain: 0.5,
      totalText: "99,5%",
      color: "#ef4444",
      textColor: "text-red-600",
    },
    {
      id: 11,
      title: "Phấn đấu có 01 trường học đạt chuẩn quốc gia",
      description: "Hoặc tiến tới hội nhập.",
      value: 1,
      remain: 0,
      totalText: 1,
      color: "#10b981",
      textColor: "text-green-600",
    },
    {
      id: 12,
      title: "Triển khai các giải pháp hỗ trợ việc làm",
      description: "Phấn đấu tăng thu nhập bình quân đầu người theo lộ trình tăng 5%/năm (cả nhiệm kỳ tăng 25%).",
      value: 25,
      remain: 75,
      totalText: "25%",
      color: "#3b82f6",
      textColor: "text-blue-500",
    },
    {
      id: 13,
      title: "Xây dựng 01 mô hình du lịch phù hợp với địa phương",
      description: "Phát triển du lịch bền vững.",
      value: 1,
      remain: 0,
      totalText: 1,
      color: "#f97316",
      textColor: "text-orange-500",
    },
  ];

  return {
    data,
  };
};
