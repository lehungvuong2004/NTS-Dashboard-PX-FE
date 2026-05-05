import { Icon } from "@iconify/react";
import { formatNumberVI } from "../../utils";
import { useKinhTeXaHoi } from "./useHook";
import ReactECharts from "echarts-for-react";
import { useState, useEffect } from "react";
import ProgressBarPercent from "../../components/ProgressBarPercent";
import { EDashboardDonViTinh, EDashboardDonViTinhLabel } from "../../enums";
export default function KinhTeXaHoi() {
  const {
    kinhTeOverviewData,
    thuNganSachData,
    dauTuCongData,
    chuyenDoiSoData,
    tthccData,
    hoSoHanhChinhData,
    vanHoaXaHoiData,
    moiTruongOverviewData,
    donThukhieuNaiData,
    phanAnhKienNghiData,
    moiTruongChartData,
  } = useKinhTeXaHoi();

  const [isShowMoreDauTuCong, setIsShowMoreDauTuCong] = useState(true);
  const [dauTuCongViewList, setDauTuCongViewList] = useState<any>([]);

  useEffect(() => {
    if (isShowMoreDauTuCong) {
      setDauTuCongViewList((dauTuCongData?.list ?? []).slice(0, 5));
    } else {
      setDauTuCongViewList(dauTuCongData?.list ?? []);
    }
  }, [isShowMoreDauTuCong, dauTuCongData?.list]);

  const renderKinhTeOverview = () => {
    const formatValue = (value: any, unit: any) => {
      return value ? `${formatNumberVI(value)} ${unit || ""}` : "---";
    };
    return (
      <div className="flex flex-col md:flex-row  items-center gap-4">
        <div className="flex-1 relative p-6 rounded-xl border bg-[#EBF0FE] border-[#9CB4D3] flex flex-col justify-center gap-1 w-full">
          <div className="text-gray-600 text-xl">Kế hoạch năm 2026</div>
          <div className="text-4xl font-extrabold text-blue-700">{formatValue(kinhTeOverviewData?.keHoach, kinhTeOverviewData?.keHoachDonViTinh)}</div>
          <Icon icon="tabler:clipboard-list-filled" className="absolute top-4 right-4 text-[#2663EB]" width="2rem" height="2rem" />
        </div>
        <div className="flex-1 relative p-6 rounded-xl border bg-[#F2FAF1] border-[#ACCE99] flex flex-col justify-center gap-1 w-full">
          <div className="text-gray-600 text-xl">Thực hiện</div>
          <div className="text-4xl font-extrabold text-green-600">{formatValue(kinhTeOverviewData?.thucHien, kinhTeOverviewData?.thucHienDonViTinh)}</div>
          <Icon icon="mdi:clipboard-check" className="absolute top-4 right-4 text-green-600" width="2rem" height="2rem" />
        </div>
        <div className="flex-1 relative p-6 rounded-xl border bg-[#FCF1E5] border-[#E6C29D] flex flex-col justify-center gap-1 w-full">
          <div className="text-gray-600 text-xl">Tỷ lệ hoàn thành</div>
          <div className="text-4xl font-extrabold text-orange-500">{kinhTeOverviewData?.tyLe ?? "---"}%</div>
          <Icon icon="solar:round-graph-bold" className="absolute top-4 right-4 text-orange-500" width="2rem" height="2rem" />
        </div>
      </div>
    );
  };

  const renderThuNganSach = () => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:bill-list-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-900">Chi tiết thu ngân sách (Phân tích theo khoản mục)</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
        <div className="h-120 w-full">{thuNganSachData != null && <ReactECharts option={thuNganSachData} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}</div>
      </div>
    </div>
  );

  const renderDauTuCong = () => {
    const getProgressColor = (value: number) => {
      if (value >= 80) return "#14B0A3";
      if (value >= 50) return "#268FEA";
      if (value >= 20) return "#FFC146";
      return "#e80d0d";
    };
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="hugeicons:money-02" width="2rem" height="2rem" className="text-blue-800/85" />
          <div className="text-xl font-bold text-gray-900">Đầu tư công 2026 - Danh mục dự án ({formatNumberVI(dauTuCongData?.total) ?? "---"})</div>
        </div>
        <div className="w-full overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-lg">THÔNG TIN DỰ ÁN</th>
                <th className="px-4 py-2 text-center text-lg w-40">NGÂN SÁCH</th>
                <th className="px-4 hidden py-2 sm:block text-left text-lg w-120">TIẾN ĐỘ THI CÔNG</th>
                <th className="px-4 sm:hidden py-2 block text-center text-lg w-30">TIẾN ĐỘ</th>
              </tr>
            </thead>
            <tbody>
              {dauTuCongViewList.map((item: any, index: number) => (
                <tr key={item.tenDuAn} className={index !== 0 ? "border-t border-gray-100" : ""}>
                  <td className="flex flex-col gap-0.5 align-middle px-4 py-3">
                    <div className="font-semibold text-gray-900 text-base">{item.tenDuAn}</div>
                    <div className="text-sm text-gray-500">{item.linhVuc}</div>
                  </td>
                  <td className="px-4 py-3 text-center align-middle text-gray-900 font-medium text-base whitespace-nowrap">
                    {formatNumberVI(item.nganSach)} {item.donViTinh}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-4 justify-center">
                      <div className="flex-1 hidden sm:block ">
                        <ProgressBarPercent value={item.tienDo} color={getProgressColor(item.tienDo)} height={10} />
                      </div>
                      <div className="w-12 text-center text-base font-bold" style={{ color: getProgressColor(item.tienDo) }}>
                        {item.tienDo}%
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(dauTuCongData?.list?.length ?? 0) > 5 && (
            <div className="px-4 py-3 text-base font-medium text-blue-700 text-center cursor-pointer hover:text-blue-800" onClick={() => setIsShowMoreDauTuCong(!isShowMoreDauTuCong)}>
              {isShowMoreDauTuCong ? "Xem tất cả dự án đầu tư công →" : "Ẩn bớt dự án đầu tư công ←"}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderTTHCC = () => (
    <div className="flex flex-1 flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-900">Thủ tục hành chính</div>
      </div>
      <div className="col-span-1 md:col-span-3 h-60">
        {tthccData?.option != null && <ReactECharts option={tthccData.option ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
      </div>
      <div className="col-span-1 md:col-span-2 flex flex-col">
        {tthccData?.list.map((item: any, index: number) => (
          <div key={item.loai} className={`flex justify-between items-center py-2 ${index !== 0 ? "border-t border-t-gray-200" : ""}`}>
            <div className="flex flex-col gap-1">
              <div className="font-semibold text-gray-900 text-base">{item.loai}</div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <div className={`text-base font-bold text-blue-800 `}>{item.soLuong}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHoSoHanhChinh = () => {
    const data = hoSoHanhChinhData;
    return (
      <div className="flex flex-1 flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-2">
          <Icon icon="solar:document-add-bold" width="2rem" height="2rem" className="text-blue-800/85" />

          <span className="text-xl font-bold text-gray-800">Hồ sơ hành chính</span>
        </div>
        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            {data?.daDangXuLyOption != null && <ReactECharts option={data.daDangXuLyOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-600"></span>
              <span className="text-base">Đang giải quyết</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-400"></span>
              <span className="text-base">Đã giải quyết</span>
            </div>
          </div>
        </div>

        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            {data?.dungQuaHanOption != null && <ReactECharts option={data.dungQuaHanOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
              <span className="text-base">Đúng hạn</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-orange-500"></span>
              <span className="text-base">Trễ hạn</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderChuyenDoiSo = () => (
    <div className=" bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:server-square-update-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-900">Chuyển đổi số</div>
      </div>
      <div className="space-y-2 mb-6 text-base">
        <div className="flex justify-between items-center">
          <span className="text-gray-700 text-base">VNEID kích hoạt</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.vneidKichHoat ?? "---"}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Số hóa hồ sơ</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.soHoaHoSo ?? "---"} trang</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Dịch vụ mức 4</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.dichVuMuc4 ?? "---"} hồ sơ</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Tỷ lệ số hóa</span>
          <span className="font-semibold text-emerald-600 text-base">{chuyenDoiSoData?.tyLeSoHoa ?? "---"}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Phiên CDS cộng đồng</span>
          <span className="font-semibold text-blue-600 text-base">{chuyenDoiSoData?.phienCdsCongDong ?? "---"} phiên</span>
        </div>
      </div>
    </div>
  );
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

  const renderMoiTruongOverview = () => {
    const getStatusConfig = (percent: number) => {
      if (percent < 30) {
        return {
          className: "bg-red-50 text-red-700 border-red-400",
        };
      }
      if (percent < 50) {
        return {
          className: "bg-orange-50 text-orange-700 border-orange-400",
        };
      }
      if (percent < 80) {
        return {
          className: "bg-yellow-50 text-yellow-700 border-yellow-400",
        };
      }
      return {
        className: "bg-green-50 text-green-700 border-green-400",
      };
    };
    const renderBadge = (percent: any) => {
      const config = getStatusConfig(percent);
      return <div className={`self-start px-4 py-1 rounded-full text-sm font-bold ${config.className}`}>{percent}%</div>;
    };

    return (
      <div className="flex flex-col gap-4 h-full">
        <div className="flex-1 relative p-5 rounded-2xl bg-[#EBF0FE] border border-[#9CB4D3] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Hộ dân dùng nước sạch</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-blue-700">{moiTruongOverviewData?.textHoDanDungNuocSach ?? "0/0"}</span>
            <span className="text-base ml-1 text-blue-700"> hộ dân</span>
          </div>
          {renderBadge(78)}
          <Icon icon="mdi:water" className="absolute top-4 right-4 text-[#2663EB]" width="2.5rem" height="2.5rem" />
        </div>
        <div className="flex-1 relative p-5 rounded-2xl bg-[#ECF5F4] border border-[#ADCBC8] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Cơ sở kiểm tra môi trường</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-emerald-700">{moiTruongOverviewData?.textCoSoKiemTraMoiTruong ?? "0/0"}</span>
            <span className="text-base ml-1 text-emerald-700"> cơ sở</span>
          </div>
          {renderBadge(100)}
          <Icon icon="tdesign:building-filled" className="absolute top-4 right-4 text-[#0D887A]" width="2.5rem" height="2.5rem" />
        </div>
        <div className="flex-1 relative p-5 rounded-2xl bg-[#F9F6D3] border border-[#EAD671] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Thu gom rác thải sinh hoạt</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-amber-700">{moiTruongOverviewData?.textRacThaiThuGom ?? "0/0"}</span>
            <span className="text-base ml-1 text-amber-700"> tấn</span>
          </div>
          {renderBadge(25)}
          <Icon icon="maki:waste-basket" className="absolute top-4 right-4 text-[#DE971E]" width="2.5rem" height="2.5rem" />
        </div>
      </div>
    );
  };

  const renderMoiTruongChart = () => (
    <div className="h-full bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:leaf-bold" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-800">Chỉ tiêu môi trường</div>
      </div>
      <div className="h-100 w-full">{moiTruongChartData != null && <ReactECharts option={moiTruongChartData} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}</div>
    </div>
  );

  const renderPhanAnhKienNghi = () => (
    <div className="flex flex-col gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="ant-design:message-filled" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-xl font-bold text-gray-800">Phản ánh kiến nghị</div>
      </div>
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-7 h-72">
          {phanAnhKienNghiData?.phanLoaiPhanAnhOption && <ReactECharts option={phanAnhKienNghiData?.phanLoaiPhanAnhOption} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-5 space-y-5">
          {phanAnhKienNghiData?.phanLoaiPhanAnhList.map((item: any) => (
            <div key={item.maphongBan} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600 text-base">{item.tenPhongBan}</span>
              </div>
              <span className="font-bold text-gray-900 text-base">{item.tong}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-gray-500 font-medium text-base whitespace-nowrap leading-tight">Phản ánh đã xử lý</div>
        <div className="flex-1 h-10 bg-[#DDFEE9] rounded-sm overflow-hidden relative rounded-r-xl">
          <div className="h-full bg-[#1BAD6C] transition-all duration-500 rounded-r-xl" style={{ width: `${(phanAnhKienNghiData?.daGiaiQuyet / phanAnhKienNghiData?.tong) * 100}%` }} />
        </div>
        <div className="font-bold text-lg text-gray-800 whitespace-nowrap">
          {phanAnhKienNghiData?.daGiaiQuyet}/{phanAnhKienNghiData?.tong}
        </div>
      </div>
    </div>
  );

  const renderDonThuKhieuNai = () => {
    return (
      <div className="h-full bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-6">
          <Icon icon="mdi:note-edit" width="2rem" height="2rem" className="text-blue-800/85" />
          <div className="text-xl font-bold text-gray-900">Đơn thư khiếu nại</div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center">
            <div className="h-64 w-full">{donThukhieuNaiData?.khieuNaiOption && <ReactECharts option={donThukhieuNaiData?.khieuNaiOption} style={{ height: "100%", width: "100%" }} />}</div>
            <div className="mt-4 space-y-3 w-full px-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-700" />
                  <span className="text-gray-600 text-base">Thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{donThukhieuNaiData?.thuocThamQuyen}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-400" />
                  <span className="text-gray-600 text-base">Không thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{donThukhieuNaiData?.khongThuocThamQuyen}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 border border-gray-100 rounded-2xl ">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đang xử lý</div>
              <div className="h-12 mb-4">{donThukhieuNaiData?.barDangXuLyOption && <ReactECharts option={donThukhieuNaiData?.barDangXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#56AAE5]" />
                  <span className="text-base text-gray-500 font-medium">Trong hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.dangXuLyTrongHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-base text-gray-500 font-medium">Trễ hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.dangXuLyQuaHan})</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-gray-100 rounded-2xl">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đã xử lý</div>
              <div className="h-12 mb-4">{donThukhieuNaiData?.barDaXuLyOption && <ReactECharts option={donThukhieuNaiData?.barDaXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#1FAF86]" />
                  <span className="text-base text-gray-500 font-medium">Đúng hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.daXuLyDungHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-base text-gray-500 font-medium">Quá hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({donThukhieuNaiData?.daXuLyQuaHan})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // const renderDanhGiaChung = () => {
  //   return (
  //     <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
  //       {/* Header */}
  //       <div className="flex items-center gap-3 mb-8">
  //         <div className="flex items-center justify-center w-8 h-8">
  //           <Icon className="text-blue-800/85" icon="streamline:star-badge-solid" width="2rem" height="2rem" />
  //         </div>
  //         <h2 className="text-xl font-bold text-gray-800">Đánh giá chung</h2>
  //       </div>

  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
  //         <div className="flex gap-4 items-start">
  //           <div className="shrink-0">
  //             <Icon icon="solar:chat-square-arrow-bold" width="3rem" height="3rem" className="text-[#179341] bg-[#DDFEE9] rounded-full p-2.5" />
  //           </div>
  //           <div className="flex flex-col gap-1">
  //             <span className="text-[#1a2b4b] text-base font-bold">Hiệu quả xử lý phản ánh</span>
  //             <p className="text-gray-500 text-sm leading-relaxed">
  //               Đạt <span className="font-bold  text-green-600">96,5%</span>, vượt mức chỉ tiêu 0,61% so với cùng kỳ năm 2025.
  //             </p>
  //           </div>
  //         </div>

  //         <div className="flex gap-4 items-start">
  //           <div className="shrink-0">
  //             <Icon icon="solar:chart-bold" width="3rem" height="3rem" className="text-[#EB6219] bg-[#FFF8ED] rounded-full p-2.5" />
  //           </div>
  //           <div className="flex flex-col gap-1">
  //             <span className="text-[#1a2b4b] text-base font-bold">Thách thức kinh tế</span>
  //             <p className="text-gray-500 text-sm leading-relaxed">
  //               Thu ngân sách hiện đạt <span className="font-bold text-orange-600">15,2%</span>. Cần tập trung giải pháp tăng thu trong quý 2.
  //             </p>
  //           </div>
  //         </div>

  //         <div className="flex gap-4 items-start">
  //           <div className="shrink-0">
  //             <Icon icon="solar:clipboard-check-bold" width="3rem" height="3rem" className="text-[#9333EA] bg-[#F3E8FF] rounded-full p-2.5" />
  //           </div>
  //           <div className="flex flex-col gap-1">
  //             <span className="text-[#1a2b4b] text-base font-bold">Cải cách hành chính</span>
  //             <p className="text-gray-500 text-sm leading-relaxed">
  //               Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao <span className="font-bold text-green-600">99,3%</span>, hồ sơ trực tuyến tăng mạnh.
  //             </p>
  //           </div>
  //         </div>

  //         <div className="flex gap-4 items-start">
  //           <div className="shrink-0">
  //             <Icon icon="solar:buildings-bold" width="3rem" height="3rem" className="text-[#1677FF] bg-[#EEF6FF] rounded-full p-2.5" />
  //           </div>
  //           <div className="flex flex-col gap-1">
  //             <span className="text-[#1a2b4b] text-base font-bold">Hạ tầng đô thị</span>
  //             <p className="text-gray-500 text-sm leading-relaxed">
  //               <span className="font-bold text-blue-600">10 dự án</span> trọng điểm đang trong giai đoạn đấu thầu và chuẩn bị khởi công.
  //             </p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };

  return (
    <div className="px-4 md:px-8 py-4 md:py-6 grid grid-cols-1 md:grid-cols-6 gap-4">
      <div className="col-span-1 md:col-span-6">{renderKinhTeOverview()}</div>
      <div className="col-span-1 md:col-span-6">{renderThuNganSach()}</div>
      <div className="col-span-1 md:col-span-6">{renderDauTuCong()}</div>
      <div className="col-span-1 md:col-span-3 flex flex-col gap-4 h-full">
        {renderTTHCC()}
        {renderHoSoHanhChinh()}
        {renderChuyenDoiSo()}
      </div>
      <div className="col-span-1 md:col-span-3">{renderVanHoaXaHoi()}</div>
      <div className="col-span-1 md:col-span-3">{renderPhanAnhKienNghi()}</div>
      <div className="col-span-1 md:col-span-3">{renderDonThuKhieuNai()}</div>
      <div className="col-span-1 md:col-span-2">{renderMoiTruongOverview()}</div>
      <div className="col-span-1 md:col-span-4">{renderMoiTruongChart()}</div>
      {/* <div className="col-span-1 md:col-span-6">{renderDanhGiaChung()}</div> */}
    </div>
  );
}
