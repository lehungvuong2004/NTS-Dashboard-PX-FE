import { useEffect, useState } from "react";
export const useChiTieuNghiQuyetHangNamKinhTe = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 1,
      title: "Tổng thu ngân sách nhà nước",
      description: "Đạt 100% chỉ tiêu pháp lệnh năm 2026.",
      value: 178,
      max: 178,
      unit: "chỉ tiêu",
      color: "#2563eb",
    },
    {
      id: 2,
      title: "Tốc độ tăng tổng giá trị sản phẩm",
      description: "Phấn đấu đạt 10,5% tăng trưởng GRDP trên địa bàn.",
      value: 2.293,
      max: 12.627,
      unit: "tăng trưởng",
      color: "#14b8a6",
    },
    {
      id: 3,
      title: "Tỷ lệ giải ngân vốn đầu tư công",
      description: "Đạt từ 95% trở lên.",
      value: 13.9128,
      max: 14.20110,
      unit: "giải ngân",
      color: "#f59e0b",
    },
    {
      id: 4,
      title: "Phát triển doanh nghiệp bền vững",
      description: "Đến năm 2030 đạt 35 doanh nghiệp trên 1000 dân.",
      value: 35,
      unit: "doanh nghiệp",
      color: "#8b5cf6",
    },
    {
      id: 5,
      title: "Chỉ tiêu giảm nghèo bền vững",
      description: "Hoàn thành 100% chỉ tiêu giảm nghèo.",
      value: 121,
      max: 121,
      unit: "hoàn thành",
      color: "#ef4444",
    },
  ];

  return {
    data,
  };
};
