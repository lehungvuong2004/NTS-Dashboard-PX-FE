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
      value: 12.329,
      max: 12.3291,
      unit: "hồ sơ",
      color: "#2563eb",
    },
    {
      id: 7,
      title: "Phấn đấu 100% Khu phố đạt chuẩn văn hóa",
      description: "99% Gia đình đạt chuẩn văn hóa.",
      value: 298,
      max: 299,
      unit: "gia đình",
      color: "#14b8a6",
    },
    {
      id: 8,
      title: "Tỷ lệ người dân tham gia bảo hiểm y tế",
      description: "Đạt từ 95% trở lên (lộ trình đến 2030 bao phủ toàn dân).",
      value: 1.2999,
      max: 1.2999,
      unit: "người dân",
      color: "#f59e0b",
    },
    {
      id: 9,
      title: "Tỷ lệ trẻ em dưới 1 tuổi được tiêm chủng đầy đủ",
      description: "Đạt các loại vắc xin quy định đạt 98%.",
      value: 9.88888,
      max: 9.88888,
      unit: "trẻ em",
      color: "#8b5cf6",
    },
    {
      id: 10,
      title: "Duy trì tỷ lệ tốt nghiệp Trung học cơ sở",
      description: "Đạt 99,5% trở lên.",
      value: 11.9,
      max: 12.2,
      unit: "tốt nghiệp",
      color: "#ef4444",
    },
    {
      id: 11,
      title: "Phấn đấu có 01 trường học đạt chuẩn quốc gia",
      description: "Hoặc tiến tới hội nhập.",
      value: 1,
      unit: "trường học",
      color: "#10b981",
    },
    {
      id: 12,
      title: "Triển khai các giải pháp hỗ trợ việc làm",
      description: "Phấn đấu tăng thu nhập bình quân đầu người theo lộ trình tăng 5%/năm (cả nhiệm kỳ tăng 25%).",
      value: 13.2,
      max: 13.982,
      unit: "tăng trưởng",
      color: "#3b82f6",
    },
    {
      id: 13,
      title: "Xây dựng 01 mô hình du lịch phù hợp với địa phương",
      description: "Phát triển du lịch bền vững.",
      value: 1,
      unit: "mô hình",
      color: "#f97316",
    },
  ];

  return {
    data,
  };
};
