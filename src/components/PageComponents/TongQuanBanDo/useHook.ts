import { useEffect, useState } from "react";
import { getCurrentInfo } from "../../../features/generral/generralHooks";
import { encodeHtml } from "../../../utils";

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
          title: "Tóm tắt đặc điểm, tình hình của Phường Bình Hưng Hòa",
          description: encodeHtml("\tPhường Bình Hưng Hòa là một trong 168 phường, xã, đặc khu được thành lập theo Nghị quyết số 1685/NQ-UBTVQH15 của Ủy Ban thường vụ Quốc hội về việc sắp xếp các đơn vị hành chính cấp xã của Thành phố Hồ Chí Minh năm 2025 được Ủy Ban Thường vụ Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam khóa XV thông qua ngày 16 tháng 6 năm 2025. Phường cách trung tâm hành chính Thành phố khoảng 10 km về phía Tây Nam\n\n\tVề vị trí địa lý: Phía Bắc giáp phường Đông Hưng Thuận, phía Nam giáp phường Bình Bình Trị Đông, phía Đông giáp phường Tây Thạnh, phía Tây giáp phường Bình Tân. Ranh giới của phường được giới hạn bởi các tuyến đường Lê Đức Anh (Quốc lộ 1 cũ) - Hương Lộ 3 - Lê Trọng Tấn - đường số 18 (đường M1) – Đường Lê Văn Quới.\n\n\tPhường có diện tích tự nhiên 8,47km², dân số 58.082 hộ, với 187.950 nhân khẩu được chia làm 81 khu phố; mật độ dân số là 22.190 người/km² . Phường có cơ sở hạ tầng tương đối hoàn chỉnh, khu dân cư mới là các dự án phát triển đô thị đã thu hút các ngành kinh tế dịch vụ thương mại phát triển, giải quyết được nguồn lao động, nhân lực, việc làm và nâng cao đời sống nhân dân. Xung quanh phường là khu công nghiệp Tân Bình, Khu công nghiệp Vĩnh Lộc,.. thu hút hàng nghìn lao động từ các tỉnh, thành cả nước đến sinh sống và làm việc. Phường có các trục lộ lớn đi qua như đường Lê Đức Anh (Quốc lộ 1A cũ), đường Lê Trọng Tấn, Tân Kỳ Tân Quý…và cơ sở hạ tầng giao thông được đầu tư khá tốt tạo điều kiện đi lại thuận tiện hơn, kết nối các trung tâm kinh tế chính trị liên phường. Kinh tế trên địa bàn phường tiếp tục phát triển nhanh, ổn định, cơ cấu chuyển dịch theo hướng tích cực phù hợp với định hướng Nghị quyết Đại hội Đảng bộ phường. Từ sự phát triển nhanh của kinh tế, nhất là ngành thương mại dịch vụ đã góp phần tăng nguồn thu ngân sách hàng năm, qua đó tạo nguồn kết dư hàng năm để đầu tư cơ sở hạ tầng, nâng cao chất lượng cuộc sống của Nhân dân và đáp ứng yêu cầu phát triển của phường. Tuy nhiên, một số khu dân cư hiện hữu trước đây vẫn còn đường đất, hẻm nhỏ, kết nối giao thông không thuận lợi, cơ sở hạ tầng còn chưa hoàn thiện, ngay từ khi mới thành lập phường đã chú trọng đến việc chỉnh trang và nâng cấp các tuyến hẻm thuộc khu dân cư hiện hữu để phù hợp và tạo sự phát triển của phường."),
        })
        break;
      default:
        setSrc(null);
        break;
    }
  }, []);

  return { src, introduction }
}