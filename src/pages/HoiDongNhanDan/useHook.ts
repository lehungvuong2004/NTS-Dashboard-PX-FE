import { useEffect, useState } from "react";
import { EResponseStatus } from "../../enums";

export const useHoiDongNhanDan = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // const response = await getDashboardHoiDongNhanDan();
      const response = mockData;
      if (response.status === EResponseStatus.SUCCESS) {
        setData(response.data.map((item: any, index: number) => ({
          name: item.tenKyHop,
          color: COLORS[index % COLORS.length],
          list: item.dsCongViec.map((i: string) => {
            let icon = "";
            if (i.includes("Thông qua kết quả bầu cử")) icon = "streamline-flex:inbox-open-solid";
            else if (i.includes("Thông qua thông báo")) icon = "bxs:id-card";
            else if (i.includes("Tiến hành bầu")) icon = "mdi:vote";
            else if (i.includes("Xem xét báo cáo")) icon = "solar:document-text-bold";
            else if (i.includes("Thông qua Nghị quyết")) icon = "fa7-solid:legal";
            else if (i.includes("Thảo luận và thông qua")) icon = "jam:messages-f";
            else if (i.includes("Phê chuẩn")) icon = "solar:bill-check-bold";
            else if (i.includes("Quyết toán")) icon = "solar:bill-list-bold";
            else icon = "clock";
            return {
              icon,
              value: i,
            }
        }) })));
      }
    }
    fetchData();
  }, []);

  return { data }
}

const COLORS = [ "#165CCE", "#168E76", "#FF9800", "#F44336" ]

const mockData = {
  status: EResponseStatus.SUCCESS,
  data: [
    {
      tenKyHop: "Kỳ họp thứ Nhất",
      dsCongViec: [
        "Thông qua kết quả bầu cử & báo cáo kết quả xác nhận tư cách đại biểu HĐND xã khóa XIII, nhiệm kỳ 2026-2031.",
        "Thông qua thông báo, tờ trình về công tác nhân sự.",
        "Tiến hành bầu các chức danh thuộc thẩm quyền của HĐND xã.",
        "Xem xét báo cáo tổng hợp ý kiến, kiến nghị cử tri.",
        "Thông qua Nghị quyết về việc kế hoạch và tổ chức kỳ họp thường lệ năm 2026.",
        "Thảo luận và thông qua các dự thảo Nghị quyết.",
      ]
    },
    {
      tenKyHop: "Kỳ họp thứ Hai",
      dsCongViec: [
        "Phê chuẩn quyết toán thu ngân sách nhà nước trên địa bàn.",
        "Quyết toán thu, chi ngân sách xã Hòa Hội năm 2025.",
      ]
    },
  ],
}