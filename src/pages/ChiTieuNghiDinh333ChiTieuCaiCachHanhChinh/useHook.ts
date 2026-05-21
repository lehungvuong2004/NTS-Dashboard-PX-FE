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
      max: 100,
      totalText:"100%",
      color: "#2563eb",
    },
    {
      id: 21,
      title: "Chỉ số cải cách hành chính",
      description: "Phấn đấu xếp loại Xuất sắc (hoặc trong nhóm 10/22 quận huyện nếu tính theo thang Thành phố).",
    },
    {
      id: 22,
      title: "Tỷ lệ hài lòng của người dân, tổ chức",
      description: "Đạt tỷ lệ từ 95% trở lên về sự hài lòng của người dân đối với sự phục vụ của cơ quan hành chính nhà nước.",
      value: 95,
      max: 100,
      totalText:"100%",
      color: "#0d9488",
    },

    {
      id: 23,
      title: "Tỷ lệ giao quân nghĩa vụ quân sự",
      description: "Đạt tỷ lệ giao quân 100% theo chỉ tiêu được giao.",
      value: 100,
      max: 100,
      totalText:"100%",
      color: "#16a34a",
    },
    {
      id: 24,
      title: "Kéo giảm tội phạm về trật tự xã hội",
      description: "Phấn đấu kéo giảm ít nhất 5% số vụ phạm tội về trật tự xã hội so với năm trước.",
      value: 5,
      max: 100,
      totalText:"100%",
      color: "#dc2626",
    },
    {
      id: 25,
      title: "Tỷ lệ điều tra khám phá án hình sự",
      description: "Đạt tỷ lệ điều tra khám phá án từ 75% trở lên.",
      value: 75,
      max: 100,
      totalText:"100%",
      color: "#ea580c",
    },
  ];
  return {
    data,
  };
};
