import { useEffect, useState } from "react";
import { EResponseStatus } from "../../enums";
import { getCurrentInfo } from "../../features/generral/generralHooks";

export const useHoiDongNhanDan = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // const response = await getDashboardHoiDongNhanDan();
      let response: any = {
        status: EResponseStatus.SUCCESS,
        data: [],
      };
      if (getCurrentInfo().maDonVi === "xahoahoi") response = mockDataXaHoaHoi;
      else if (getCurrentInfo().maDonVi === "phuongbinhhunghoa") response = mockDataPhuongBinhHungHoa;
      if (response.status === EResponseStatus.SUCCESS) {
        setData(response.data.map((item: any, index: number) => ({
          name: item.tenKyHop,
          color: COLORS[index % COLORS.length],
          list: item.dsCongViec.map((i: string) => {
            let icon = "";
            const text = i.toLowerCase();
            if (text.includes("thông qua kết quả bầu cử")) icon = "streamline-flex:inbox-open-solid";
            else if (text.includes("thông qua thông báo")) icon = "bxs:id-card";
            else if (text.includes("thông qua các thông báo")) icon = "bxs:id-card";
            else if (text.includes("tiến hành bầu")) icon = "mdi:vote";
            else if (text.includes("xem xét báo cáo")) icon = "solar:document-text-bold";
            else if (text.includes("xem xét, thảo luận")) icon = "solar:document-text-bold";
            else if (text.includes("thông qua nghị quyết")) icon = "fa7-solid:legal";
            else if (text.includes("thảo luận và thông qua")) icon = "jam:messages-f";
            else if (text.includes("phê chuẩn")) icon = "solar:bill-check-bold";
            else if (text.includes("quyết toán")) icon = "solar:bill-list-bold";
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

const mockDataXaHoaHoi = {
  status: EResponseStatus.SUCCESS,
  data: [
    {
      tenKyHop: "Kỳ họp thứ Nhất",
      dsCongViec: [
        "Thông qua kết quả bầu cử đại biểu HĐND xã khóa XIII, nhiệm kỳ 2026 - 2031; Báo cáo kết quả xác nhận tư cách đại biểu HĐND xã khóa XIII, nhiệm kỳ 2026-2031",
        "Thông qua các Thông báo, Tờ trình về công tác nhân sự",
        "Tiến hành bầu các chức danh thuộc thẩm quyền của Hội đồng nhân dân xã",
        "Xem xét, thảo luận Báo cáo tổng hợp những ý kiến, kiến nghị của cử tri tại các cuộc tiếp xúc cử tri với những người ứng cử đại biểu Hội đồng nhân dân xã khóa XIII, nhiệm kỳ 2026-2031 của Ủy ban Mặt trận Tổ quốc Việt Nam xã",
        "Thông qua Nghị quyết về việc tổ chức các kỳ họp thường lệ năm 2026 và kế hoạch tổ chức kỳ họp thường lệ năm 2026",
        "Thảo luận và thông qua các dự thảo Nghị quyết",
      ]
    },
    {
      tenKyHop: "Kỳ họp thứ Hai",
      dsCongViec: [
        "Phê chuẩn quyết toán thu ngân sách nhà nước trên địa bàn và quyết toán thu, chi ngân sách xã Hòa Hội năm 2025",
      ]
    },
  ],
}

const mockDataPhuongBinhHungHoa = {
  status: EResponseStatus.SUCCESS,
  data: [
    {
      tenKyHop: "Kỳ họp thứ Nhất",
      dsCongViec: [
        "Thông qua kết quả bầu cử đại biểu HĐND phường khóa XIII, nhiệm kỳ 2026 - 2031; Báo cáo kết quả xác nhận tư cách đại biểu HĐND phường khóa XIII, nhiệm kỳ 2026-2031",
        "Thông qua các Thông báo, Tờ trình về công tác nhân sự",
        "Tiến hành bầu các chức danh thuộc thẩm quyền của Hội đồng nhân dân phường",
        "Xem xét, thảo luận Báo cáo tổng hợp những ý kiến, kiến nghị của cử tri tại các cuộc tiếp xúc cử tri với những người ứng cử đại biểu Hội đồng nhân dân phường khóa XIII, nhiệm kỳ 2026-2031 của Ủy ban Mặt trận Tổ quốc Việt Nam phường",
        "Thông qua Nghị quyết về việc tổ chức các kỳ họp thường lệ năm 2026 và kế hoạch tổ chức kỳ họp thường lệ năm 2026",
        "Thảo luận và thông qua các dự thảo Nghị quyết",
      ]
    },
    {
      tenKyHop: "Kỳ họp thứ Hai",
      dsCongViec: [
        "Phê chuẩn quyết toán thu ngân sách nhà nước trên địa bàn và quyết toán thu, chi ngân sách phường Bình Hưng Hòa năm 2025",
      ]
    },
  ],
}