import { EDashboardDonViTinh, EDashboardDonViTinhLabel } from "../../enums/EDashboard";
import useVanHoaXaHoiV2 from "./useHook";
import { Icon } from "@iconify/react";
const VanHoaXaHoiV2 = () => {
  const { vanHoaXaHoiData } = useVanHoaXaHoiV2();
  const renderVanHoaXaHoi = () => {
    const groupedData = vanHoaXaHoiData?.reduce((acc: any, item: any) => {
      const key = item.chi_tieu || "Khác";
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});

    const getGroupTitle = (key: string) => {
      switch (key) {
        case "1":
          return "Thông tin Dân số";
        case "2":
          return "Giáo dục & Đào tạo";
        case "3":
          return "Y tế & Sức khỏe";
        default:
          return `Nhóm chỉ tiêu ${key}`;
      }
    };

    return (
      <div className="h-full flex flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4 overflow-auto">
        <div className="flex items-center gap-2">
          <Icon icon="solar:book-bookmark-bold" width="2rem" height="2rem" className="text-blue-800/85" />
          <div className="text-xl font-bold text-gray-900">Văn hóa - Xã hội</div>
        </div>

        {groupedData &&
          Object.keys(groupedData)
            .sort()
            .map((key) => (
              <div key={key} className="flex flex-col gap-2 ">
                <h3 className="text-lg font-bold text-blue-900 border-l-4 border-blue-600 pl-2 bg-blue-100/50 rounded-r-md">{getGroupTitle(key)}</h3>
                <div className="flex flex-col gap-2 mt-2">
                  {groupedData[key].map((item: any) => (
                    <div key={item.id} className="flex flex-col gap-1 sm:gap-4 min-[769px]:grid min-[769px]:grid-cols-12 min-[769px]:items-start">
                      <div className="col-span-8 text-gray-700 text-base  leading-snug">{item.nhiem_vu}</div>
                      <div className="flex items-center justify-between min-[769px]:contents">
                        <div className="col-span-2 min-[769px]:text-right">
                          <span className="text-base text-gray-600 font-semibold">
                            {(() => {
                              if (item.noi_dung_thuc_hien && !item.chi_tieu_thuc_hien) return item.noi_dung_thuc_hien;
                              if (!item.noi_dung_thuc_hien && item.chi_tieu_thuc_hien) return item.chi_tieu_thuc_hien;
                              if (item.noi_dung_thuc_hien && item.chi_tieu_thuc_hien) return `(${item.noi_dung_thuc_hien} / ${item.chi_tieu_thuc_hien})`;
                              return "";
                            })()} {EDashboardDonViTinhLabel[item.don_vi_tinh as EDashboardDonViTinh]}
                          </span>
                        </div>
                        <div className="col-span-2 flex justify-end">
                          {item.danh_gia === "Chưa đạt" && (
                            <div className="px-3 py-0.5 min-[769px]:w-full min-[769px]:max-w-[9.17rem] text-center text-red-700 bg-red-50 rounded-full border border-red-700 text-base font-medium">
                              {item.danh_gia}
                            </div>
                          )}
                          {(item.danh_gia === "Đạt" || item.danh_gia === "Vượt") && (
                            <div className="px-3 py-0.5 min-[769px]:w-full min-[769px]:max-w-[9.17rem] text-center text-green-700 bg-green-50 rounded-full border border-green-700 text-base font-medium">
                              {item.danh_gia}
                            </div>
                          )}
                          {item.danh_gia === "Chưa đánh giá" && (
                            <div className="px-3 py-0.5 min-[769px]:w-full min-[769px]:max-w-[9.17rem] text-center text-yellow-700 bg-yellow-50 rounded-full border border-yellow-700 text-base font-medium whitespace-nowrap">
                              {item.danh_gia}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
      </div>
    );
  };
  return (
    <>
      <div className="px-4 md:px-8 py-4 md:py-6">{renderVanHoaXaHoi()}</div>
    </>
  );
};

export default VanHoaXaHoiV2;
