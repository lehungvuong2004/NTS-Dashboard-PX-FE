import { useEffect, useState } from "react";
import { getCurrentInfo } from "../../../features/generral/generralHooks";

export const useTongQuanBanDo = () => {
  const [src, setSrc] = useState<string | null>(null);
  const [introduction, setIntroduction] = useState<any>(null);
  useEffect(() => {
    switch (getCurrentInfo().maDonVi) {
      case "phuongcauonglanh":
        setSrc("https://www.google.com/maps/d/embed?mid=1DP5Zc8ANlCvswpabullSrWeA-s_EZFI");
        break;
      case "phuongbinhhunghoa":
        setSrc("https://www.google.com/maps/d/embed?mid=1mMRpw5gEmnyti8KW9JciJGadJENq2OA&ehbc=2E312F");
        setIntroduction({
          gioiThieu: "Phường Bình Hưng Hòa là một trung tâm hành chính năng động thuộc Quận Bình Tân, TP. Hồ Chí Minh với tốc độ đô thị hóa mạnh mẽ và cộng đồng dân cư ổn định.",
          lichSu: "Phường được thành lập vào ngày 05 tháng 11 năm 2003 trên cơ sở tách một phần diện tích và dân số từ xã Bình Hưng Hòa cũ. Trải qua hơn 20 năm phát triển, Bình Hưng Hòa đã vươn mình trở thành một trong những phường có quy mô dân số lớn nhất thành phố.",
          viTri: "Phía Bắc giáp phường Tây Thạnh (Quận Tân Phú)\nPhía Nam giáp phường Bình Trị Đông (Quận Bình Tân)\nPhía Đông giáp phường Tân Quý, phường Tân Sơn Nhì (Quận Tân Phú)\nPhía Tây giáp phường Đông Hưng Thuận (Quận 12)",
          dienTich: "8,47 km²",
          danSo: "187.950",
        })
        break;
      default:
        setSrc(null);
        break;
    }
  }, []);

  return { src, introduction }
}