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
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 2,
      title: "Tốc độ tăng tổng giá trị sản phẩm",
      description: "Phấn đấu đạt 10,5% tăng trưởng GRDP trên địa bàn.",
      value: 10.5,
      remain: 89.5,
      totalText: "10,5%",
      color: "#14b8a6",
      textColor: "text-teal-600",
    },
    {
      id: 3,
      title: "Tỷ lệ giải ngân vốn đầu tư công",
      description: "Đạt từ 95% trở lên.",
      value: 95,
      remain: 5,
      totalText: "95%",
      color: "#f59e0b",
      textColor: "text-amber-600",
    },
    {
      id: 4,
      title: "Phát triển doanh nghiệp bền vững",
      description: "Đến năm 2030 đạt 35 doanh nghiệp trên 1000 dân.",
      value: 35,
      remain: 65,
      totalText: 35,
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
    {
      id: 5,
      title: "Chỉ tiêu giảm nghèo bền vững",
      description: "Hoàn thành 100% chỉ tiêu giảm nghèo.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#ef4444",
      textColor: "text-red-600",
    },
  ];

  return {
    data,
  };
};
