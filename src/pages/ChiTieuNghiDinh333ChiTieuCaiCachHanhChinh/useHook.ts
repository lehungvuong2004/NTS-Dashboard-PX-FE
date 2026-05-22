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
      value: 1352,
      max: 1375,
      unit:"hồ sơ",
      color: "#2563eb",
    },
    // {
    //   id: 21,
    //   title: "Chỉ số cải cách hành chính",
    //   description: "Phấn đấu xếp loại Xuất sắc (hoặc trong nhóm 10/22 quận huyện nếu tính theo thang Thành phố).",
    // },
    {
      id: 22,
      title: "Tỷ lệ sử dụng chữ ký số của cán bộ, công chức",
      description: "Phấn đấu đạt 100% cán bộ, công chức, viên chức đăng ký và sử dụng chữ ký số cá nhân trong xử lý công việc và hồ sơ điện tử.",
      value: 289,
      max: 289,
      unit:"cán bộ sử dụng chữ ký số",
      color: "#0d9488",
    },
  ];
  return {
    data,
  };
};
