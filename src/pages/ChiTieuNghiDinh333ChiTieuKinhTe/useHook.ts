import { useEffect, useState } from "react";
export const useChiTieuNghiDinh333ChiTieuKinhTe = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 1,
      title: "Tốc độ tăng tổng giá trị sản phẩm trên địa bàn",
      description: "Kế hoạch năm 2026 tăng trưởng đạt mức 10,5%.",
      value: 10.5,
      remain: 89.5,
      totalText: "10,5%",
      color: "#3b82f6",
      textColor: "text-blue-500",
    },
    {
      id: 2,
      title: "Tổng thu ngân sách nhà nước so với dự toán được giao",
      description: "Đảm bảo đạt 100% chỉ tiêu thu ngân sách (tương ứng 1.328 tỷ đồng).",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 3,
      title: "Tỷ lệ giải ngân vốn đầu tư công",
      description: "Phấn đấu đạt tỷ lệ giải ngân nguồn vốn đầu tư công đạt 100%.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#ea580c",
      textColor: "text-orange-600",
    },
  ];
  return {
    data,
  };
};
