export const useChiTieuNghiQuyetDaiHoiChiTieuXayDungDangMatTranToQuoc = () => {
  const DATA = [
    {
      id: 22,
      title: "Đánh giá chất lượng cơ sở đảng và kết nạp đảng viên mới",
      description:
        "Hằng năm, trên 90% tổ chức cơ sở đảng, đảng viên được đánh giá xếp loại từ 'Hoàn thành tốt nhiệm vụ' trở lên. Tỷ lệ kết nạp đảng viên mới đạt từ 3% trở lên so với tổng số đảng viên đầu nhiệm kỳ (trừ đảng viên miễn sinh hoạt).",
      value: 90,
      max: 100,
      totalText: "100%",
      color: "#dc2626",
    },
    {
      id: 23,
      title: "Kế hoạch thực hiện công tác kiểm tra, giám sát",
      description: "Hằng năm, 100% tổ chức đảng trực thuộc xây dựng và triển khai kế hoạch thực hiện công tác kiểm tra, giám sát.",
      value: 100,
      max: 100,
      totalText: "100%",
      color: "#ef4444",
    },
    {
      id: 24,
      title: "Triển khai mô hình chuyển đổi số có hiệu quả",
      description: "Trong nhiệm kỳ, phấn đấu triển khai thực hiện ít nhất 02 mô hình chuyển đổi số có hiệu quả.",
      value: 2,
      unit: "mô hình",
      color: "#8b5cf6",
    },
    {
      id: 25,
      title: "Xây dựng mô hình 'Dân vận khéo'",
      description: "Hằng năm, có ít nhất 01 mô hình 'Dân vận khéo'.",
      value: 1,
      unit: "mô hình",
      color: "#f59e0b",
    },
    {
      id: 26,
      title: "Công nhận khu dân cư 'Đoàn kết - Nghĩa tình - Tự quản'",
      description: "Phấn đấu 50% trở lên khu phố được công nhận khu dân cư 'Đoàn kết - Nghĩa tình - Tự quản'. Vận động đạt chỉ tiêu các nguồn quỹ do thành phố phân bổ.",
    },
  ];

  return {
    data: DATA,
  };
};
