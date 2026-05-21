export const useChiTieuNghiQuyetDaiHoiChiTieuQuocPhongAnNinh = () => {
  const DATA = [
    {
      id: 17,
      title: "Chỉ tiêu tuyển chọn, gọi công dân nhập ngũ",
      description: "Hằng năm, hoàn thành 100% chỉ tiêu tuyển chọn, gọi công dân nhập ngũ và thực hiện nghĩa vụ tham gia Công an nhân dân.",
      value: 574,
      max: 574,
      unit: "công dân",
      color: "#16a34a",
    },
    {
      id: 18,
      title: "Kéo giảm tội phạm về trật tự xã hội",
      description: "Hằng năm, phấn đấu kéo giảm ít nhất 5% số vụ phạm tội về trật tự xã hội so với năm trước.",
      value: 5,
      unit: "% số vụ phạm tội",
      color: "#dc2626",
    },
    {
      id: 19,
      title: "Tỷ lệ điều tra, khám phá các loại tội phạm hình sự",
      description: "Hằng năm, tỷ lệ điều tra, khám phá các loại tội phạm hình sự đạt từ 75% trở lên; án rất nghiêm trọng và đặc biệt nghiêm trọng đạt từ 90% trở lên.",
      value: 75,
      unit: "% vụ án trở lên",
      color: "#3b82f6",
    },
    {
      id: 20,
      title: "Kéo giảm tai nạn giao thông trên cả ba tiêu chí",
      description: "Hằng năm, phấn đấu kéo giảm tai nạn giao thông trên cả ba tiêu chí (số vụ, số người chết và số người bị thương) so với năm trước.",
    },
    {
      id: 21,
      title: "Kiềm chế, phấn đấu kéo giảm số vụ cháy, nổ",
      description: "Kiềm chế, phấn đấu kéo giảm số vụ cháy, nổ và thiệt hại do cháy, nổ gây ra so với năm trước; không để xảy ra cháy, nổ lớn, nghiêm trọng.",
    },
  ];

  return {
    data: DATA,
  };
};
