import { useEffect, useState } from "react";
export const useChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 22,
      title: "Chỉ tiêu giao quân và đảng viên nhập ngũ",
      description: "Hoàn thành 100% chỉ tiêu giao quân; phấn đấu có đảng viên nhập ngũ.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 23,
      title: "Kéo giảm số vụ phạm tội về trật tự xã hội",
      description: "Phấn đấu kéo giảm 10% số vụ phạm tội về trật tự xã hội so với năm 2025.",
      value: 10,
      remain: 90,
      totalText: "10%",
      color: "#dc2626",
      textColor: "text-red-600",
    },
    {
      id: 24,
      title: "Tỷ lệ điều tra, khám phá các loại tội phạm về trật tự xã hội",
      description:
        "Phấn đấu tỷ lệ điều tra, khám phá các loại tội phạm về trật tự xã hội trên 80%, tội phạm rất nghiêm trọng, đặc biệt nghiêm trọng đạt trên 95% tổng số án khởi tố (trừ tội phạm công nghệ cao).",
      value: 80,
      remain: 20,
      totalText: "80%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 25,
      title: "Tỷ lệ tiếp nhận, xử lý và giải quyết tố giác, tin báo về tội phạm",
      description:
        "Đảm bảo 100% tố giác, tin báo về tội phạm và kiến nghị khởi tố được tiếp nhận, xử lý đúng quy định. Tỷ lệ giải quyết tố giác, tin báo về tội phạm và kiến nghị khởi tố đạt trên 90%.",
      value: 90,
      remain: 10,
      totalText: "90%",
      color: "#0d9488",
      textColor: "text-teal-600",
    },
    {
      id: 26,
      title: "Kéo giảm tai nạn giao thông và số vụ cháy cấp III trở lên",
      description: "Kéo giảm 5% tai nạn giao thông trên cả 3 tiêu chí; kéo giảm 5% số vụ cháy cấp III trở lên.",
      value: 5,
      remain: 95,
      totalText: "5%",
      color: "#ea580c",
      textColor: "text-orange-600",
    },
    {
      id: 27,
      title: "Xây dựng Khu phố đạt tiêu chí (Khu phố không ma túy)",
      description: "Xây dựng 30% Khu phố đạt tiêu chí (Khu phố không ma túy).",
      value: 30,
      remain: 70,
      totalText: "30%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
  ];

  return {
    data,
  };
};
