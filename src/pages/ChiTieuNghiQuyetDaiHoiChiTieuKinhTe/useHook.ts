import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetDaiHoiKinhTe = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData(DATA);
  }, []);

  const DATA = [
    {
      id: 1,
      title: "Tổng thu ngân sách nhà nước",
      description: "Tổng thu ngân sách nhà nước được giao hằng năm đạt 100% so với dự toán.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 2,
      title: "Tốc độ tăng tổng giá trị sản phẩm trên địa bàn",
      description: "Tốc độ tăng tổng giá trị sản phẩm trên địa bàn bình quân hằng năm đạt từ 10,5% trở lên.",
      value: 10.5,
      remain: 89.5,
      totalText: "10,5%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 3,
      title: "Tỷ lệ giải ngân vốn đầu tư công",
      description: "Tỷ lệ giải ngân vốn đầu tư công từ nguồn ngân sách nhà nước hằng năm đạt 95%.",
      value: 95,
      remain: 5,
      totalText: "95%",
      color: "#ea580c",
      textColor: "text-orange-500",
    },
    {
      id: 4,
      title: "Số doanh nghiệp đang hoạt động trên 1.000 dân",
      description: "Đến năm 2030, số doanh nghiệp đang hoạt động trên 1.000 dân đạt 35 doanh nghiệp.",
      value: 100,
      remain: 0,
      totalText: 35,
      color: "#0d9488",
      textColor: "text-teal-600",
    },
    {
      id: 5,
      title: "Hoàn thành chỉ tiêu về công tác giảm nghèo hằng năm",
      description: "Hoàn thành chỉ tiêu về công tác giảm nghèo hằng năm theo tiêu chí mới. Tiếp tục chăm lo để người dân thoát nghèo bền vững, không để tái nghèo.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
  ];

  return {
    data,
  };
};
