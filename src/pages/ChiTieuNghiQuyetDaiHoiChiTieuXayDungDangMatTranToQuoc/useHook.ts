export const useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc = () => {
  const DATA = [
    {
      id: 22,
      title: "Đánh giá chất lượng cơ sở đảng và kết nạp đảng viên mới",
      description:
        "Hằng năm, trên 90% tổ chức cơ sở đảng, đảng viên được đánh giá xếp loại từ 'Hoàn thành tốt nhiệm vụ' trở lên. Tỷ lệ kết nạp đảng viên mới đạt từ 3% trở lên so với tổng số đảng viên đầu nhiệm kỳ (trừ đảng viên miễn sinh hoạt).",
      value: 90,
      remain: 10,
      totalText: "90%",
      color: "#dc2626",
      textColor: "text-red-600",
    },
    {
      id: 23,
      title: "Kế hoạch thực hiện công tác kiểm tra, giám sát",
      description: "Hằng năm, 100% tổ chức đảng trực thuộc xây dựng và triển khai kế hoạch thực hiện công tác kiểm tra, giám sát.",
      value: 100,
      remain: 0,
      totalText: "100%",
      color: "#ef4444",
      textColor: "text-red-500",
    },
    {
      id: 24,
      title: "Triển khai mô hình chuyển đổi số có hiệu quả",
      description: "Trong nhiệm kỳ, phấn đấu triển khai thực hiện ít nhất 02 mô hình chuyển đổi số có hiệu quả.",
      value: 100,
      remain: 0,
      totalText: 2,
      color: "#8b5cf6",
      textColor: "text-violet-600",
    },
    {
      id: 25,
      title: "Xây dựng mô hình 'Dân vận khéo'",
      description: "Hằng năm, có ít nhất 01 mô hình 'Dân vận khéo'.",
      value: 100,
      remain: 0,
      totalText: 1,
      color: "#f59e0b",
      textColor: "text-amber-500",
    },
    {
      id: 26,
      title: "Công nhận khu dân cư 'Đoàn kết - Nghĩa tình - Tự quản'",
      description: "Phấn đấu 50% trở lên khu phố được công nhận khu dân cư 'Đoàn kết - Nghĩa tình - Tự quản'. Vận động đạt chỉ tiêu các nguồn quỹ do thành phố phân bổ.",
      value: 50,
      remain: 50,
      totalText: "50%",
      color: "#0284c7",
      textColor: "text-sky-600",
    },
  ];

  return {
    data: DATA,
  };
};
