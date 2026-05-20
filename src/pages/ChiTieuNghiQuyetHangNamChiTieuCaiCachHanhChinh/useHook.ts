import { useEffect, useState } from "react";

export const useChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData(DATA);
  }, []);
  const DATA = [
    {
      id: 18,
      title: "Tiếp nhận, xử lý phản ánh trên Cổng 1022 và Dịch vụ công",
      description:
        "100% phản ánh, kiến nghị của cá nhân, tổ chức về quy định, Thủ tục hành chính thuộc thẩm quyền giải quyết của Thành phố, Cổng 1022 được tiếp nhận, xử lý và công khai kết quả trả lời trên Cổng Dịch vụ công quốc gia và Cổng 1022.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#2563eb",
      textColor: "text-blue-600",
    },
    {
      id: 19,
      title: "Sử dụng phần mềm quản lý, chữ ký số và hướng tới ứng dụng AI",
      description:
        "100% cán bộ công chức, viên chức sử dụng thành thạo các phần mềm về quản lý văn bản, giải quyết phản ánh kiến nghị, dịch vụ công trực tuyến và hoàn tất sử dụng chữ ký số, hướng tới công nghệ trí tuệ nhân tạo AI vào quy trình tiếp nhận và xử lý hồ sơ.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
    {
      id: 20,
      title: "Bộ chỉ số phục vụ người dân, doanh nghiệp trên Bản đồ thể chế",
      description: "Bộ chỉ số phục vụ người dân, doanh nghiệp trên Bản đồ thể chế đạt từ 30 điểm trở lên.",
      value: 30,
      remain: 70,
      totalText: 30,
      color: "#0d9488",
      textColor: "text-teal-600",
    },
    {
      id: 21,
      title: "Ký kết và triển khai hợp tác với VNPT TP. Hồ Chí Minh",
      description: "Ký kết và triển khai thực hiện các nội dung thỏa thuận hợp tác giữa Ủy ban nhân dân phường và VNPT Thành phố Hồ Chí Minh về triển khai thực hiện chuyển đổi số.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
  ];

  return {
    data,
  };
};
