import { useEffect, useState } from "react";
export const useChiTieuNghiDinh333ChiTieuCaiCachHanhChinh = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 20,
      title: "Tỷ lệ hồ sơ giải quyết đúng hạn",
      description: "Đạt tỷ lệ từ 98% trở lên đối với hồ sơ giải quyết đúng hạn thuộc thẩm quyền giải quyết của UBND.",
      value: 98,
      remain: 2,
      totalText: "98%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 21,
      title: "Chỉ số cải cách hành chính",
      description: "Phấn đấu xếp loại Xuất sắc (hoặc trong nhóm 10/22 quận huyện nếu tính theo thang Thành phố).",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
    {
      id: 22,
      title: "Tỷ lệ hài lòng của người dân, tổ chức",
      description: "Đạt tỷ lệ từ 95% trở lên về sự hài lòng của người dân đối với sự phục vụ của cơ quan hành chính nhà nước.",
      value: 95,
      remain: 5,
      totalText: "95%",
      color: "#0d9488",
      textColor: "text-teal-600",
    },

    {
      id: 23,
      title: "Tỷ lệ giao quân nghĩa vụ quân sự",
      description: "Đạt tỷ lệ giao quân 100% theo chỉ tiêu được giao.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#16a34a",
      textColor: "text-green-600",
    },
    {
      id: 24,
      title: "Kéo giảm tội phạm về trật tự xã hội",
      description: "Phấn đấu kéo giảm ít nhất 5% số vụ phạm tội về trật tự xã hội so với năm trước.",
      value: 5,
      remain: 95,
      totalText: "5%",
      color: "#dc2626",
      textColor: "text-red-600",
    },
    {
      id: 25,
      title: "Tỷ lệ điều tra khám phá án hình sự",
      description: "Đạt tỷ lệ điều tra khám phá án từ 75% trở lên.",
      value: 75,
      remain: 25,
      totalText: "75%",
      color: "#ea580c",
      textColor: "text-orange-600",
    },
  ];
  return {
    data,
  };
};
