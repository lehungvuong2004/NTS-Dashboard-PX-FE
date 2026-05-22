import { useEffect, useState } from "react";
export const useChiTieuNghiDinh333ChiTieuQuocPhongAnNinh = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 26,
      title: "Hoàn thành chỉ tiêu tuyển chọn gọi công dân nhập ngũ và tham gia Công an nhân dân",
      description: "Hoàn thành chỉ tiêu tuyển chọn, gọi công dân nhập ngũ và tham gia Công an nhân dân, đảm bảo chất lượng theo quy định.",
      value: 64,
      max: 64,
      unit: "người",
      color: "#16a34a",
    },
    {
      id: 27,
      title: "Kéo giảm tổng số vụ tội phạm về trật tự xã hội",
      description: "Kéo giảm 10% số vụ tội phạm về trật tự xã hội so với năm 2025.",
      value: 20,
      max: 172,
      unit: "số vụ giảm",
      color: "#dc2626",
    },
    {
      id: 28,
      title: "Tỷ lệ khám phá án tội phạm về trật tự xã hội",
      description: "Đạt tỷ lệ khám phá án tội phạm về trật tự xã hội trên 80%.",
      value: 285,
      max: 310,
      unit: "trở lên",
      color: "#ea580c",
    },
    {
      id: 29,
      title: "Kéo giảm tai nạn giao thông trên cả ba tiêu chí",
      description: "Kéo giảm 5% tai nạn giao thông trên cả 03 tiêu chí: số vụ, số người chết, số người bị thương; không để xảy ra tai nạn giao thông đặc biệt nghiêm trọng.",
      value: 10,
      max: 167,
      unit: "giảm",
      color: "#2563eb",
    },
    {
      id: 30,
      title: "Không để xảy ra cháy nổ gây thiệt hại nghiêm trọng",
      description: "Không để xảy ra cháy nổ gây thiệt hại nghiêm trọng trên địa bàn.",
    },
    {
      id: 31,
      title: "Địa phương không phức tạp về ma túy",
      description: "Phấn đấu giữ vững địa phương không phức tạp về ma túy.",
    },
    {
      id: 32,
      title: "Tỷ lệ xử lý phản ánh, kiến nghị đúng hạn",
      description: "Đạt tỷ lệ xử lý phản ánh, kiến nghị đúng hạn từ 50% trở lên.",
      value: 210,
      max: 289,
      unit: "trở lên",
      color: "#65a30d",
    },
  ];
  return {
    data,
  };
};
