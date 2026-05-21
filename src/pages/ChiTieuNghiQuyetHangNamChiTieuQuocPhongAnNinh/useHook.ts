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
      value: 13.251,
      max: 13.251,
      unit: "giao quân",
      color: "#16a34a",
    },
    {
      id: 23,
      title: "Kéo giảm số vụ phạm tội về trật tự xã hội",
      description: "Phấn đấu kéo giảm 10% số vụ phạm tội về trật tự xã hội so với năm 2025.",
      value: 50,
      max: 500,
      unit: "giảm",
      color: "#dc2626",
    },
    {
      id: 24,
      title: "Tỷ lệ điều tra, khám phá các loại tội phạm về trật tự xã hội",
      description:
        "Phấn đấu tỷ lệ điều tra, khám phá các loại tội phạm về trật tự xã hội trên 80%, tội phạm rất nghiêm trọng, đặc biệt nghiêm trọng đạt trên 95% tổng số án khởi tố (trừ tội phạm công nghệ cao).",
      value: 170,
      max: 190,
      unit: "điều tra",
      color: "#2563eb",
    },
    {
      id: 25,
      title: "Tỷ lệ tiếp nhận, xử lý và giải quyết tố giác, tin báo về tội phạm",
      description:
        "Đảm bảo 100% tố giác, tin báo về tội phạm và kiến nghị khởi tố được tiếp nhận, xử lý đúng quy định. Tỷ lệ giải quyết tố giác, tin báo về tội phạm và kiến nghị khởi tố đạt trên 90%.",
      value: 1150,
      max: 1230,
      unit: "xử lý",
      color: "#0d9488",
    },
    {
      id: 26,
      title: "Kéo giảm tai nạn giao thông và số vụ cháy cấp III trở lên",
      description: "Kéo giảm 5% tai nạn giao thông trên cả 3 tiêu chí; kéo giảm 5% số vụ cháy cấp III trở lên.",
      value: 35,
      max: 132,
      unit: "giảm",
      color: "#ea580c",
    },
    {
      id: 27,
      title: "Xây dựng Khu phố đạt tiêu chí (Khu phố không ma túy)",
      description: "Xây dựng 30% Khu phố đạt tiêu chí (Khu phố không ma túy).",
      value: 150,
      max: 290,
      unit: "khu phố",
      color: "#8b5cf6",
    },
  ];

  return {
    data,
  };
};
