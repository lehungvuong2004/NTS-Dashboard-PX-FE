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
      value: 1348,
      max: 1375,
      unit:"hồ sơ",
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
      unit:"% người dân hài lòng",
      color: "#0d9488",
    },
  ];
  return {
    data,
  };
};
