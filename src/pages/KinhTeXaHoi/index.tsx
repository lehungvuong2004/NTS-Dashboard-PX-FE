import { Icon } from "@iconify/react";
import { formatNumberVI } from "../../utils";
import { useKinhTeXaHoi } from "./useHook";
import ReactECharts from "echarts-for-react";
import { useState, useEffect } from "react";
import ProgressBarPercent from "../../components/ProgressBarPercent";
import { createBarOption } from "./useHook";
export default function KinhTeXaHoi() {
  const {
    kinhTeOverview,
    thuNganSach,
    dauTuCongList,
    cchcChuyenDoiSoData,
    tthccList,
    tthccOption,
    hoSoHanhChinhData,
    vanHoaXaHoiData,
    moiTruongData,
    khieuNaiData,
    phanAnhKienNghiData,
    moiTruongOption,
  } = useKinhTeXaHoi();
  const [isShowMoreDauTuCong, setIsShowMoreDauTuCong] = useState(true);
  const [dauTuCongViewList, setDauTuCongViewList] = useState<any>([]);
  useEffect(() => {
    if (isShowMoreDauTuCong) {
      setDauTuCongViewList(dauTuCongList.slice(0, 5));
    } else {
      setDauTuCongViewList(dauTuCongList);
    }
  }, [isShowMoreDauTuCong, dauTuCongList]);
  const renderOverview = () => {
    const formatValue = (value: any, unit: any) => {
      return value ? `${formatNumberVI(value)} ${unit || ""}` : "---";
    };
    return (
      <>
        <div className="flex flex-col gap-4 h-full">
          <div className="flex-1 border p-6 rounded-2xl flex flex-col gap-3 transition-all bg-[#EBF0FE] border-[#9CB4D3]">
            <div className="flex justify-between items-start">
              <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Kế hoạch năm 2026</span>
              <Icon icon="tabler:clipboard-list-filled" className="text-blue-600 text-4xl" />
            </div>
            <div className="text-4xl font-bold text-blue-700">{formatValue(kinhTeOverview?.keHoach, kinhTeOverview?.keHoachDonViTinh)}</div>
          </div>

          <div className="flex-1 border p-6 rounded-2xl flex flex-col gap-3 transition-all bg-[#F2FAF1] border-[#ACCE99]">
            <div className="flex justify-between items-start">
              <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Thực hiện</span>
              <Icon icon="mdi:clipboard-check" className="text-green-600 text-4xl" />
            </div>
            <div className="text-4xl font-bold text-green-600">{formatValue(kinhTeOverview?.thucHien, kinhTeOverview?.thucHienDonViTinh)}</div>
          </div>

          <div className="flex-1 border p-6 rounded-2xl flex flex-col gap-3 transition-all bg-[#FCF1E5] border-[#E6C29D]">
            <div className="flex justify-between items-start">
              <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Tỷ lệ hoàn thành</span>
              <Icon icon="solar:round-graph-bold" className="text-orange-500 text-4xl" />
            </div>
            <div className="text-4xl font-bold text-orange-600">{kinhTeOverview?.tyLe ?? "---"}%</div>
          </div>
        </div>
      </>
    );
  };
  const renderThuNganSach = () => (
    <div className="col-span-2 md:col-span-4 card p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:bill-list-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Chi tiết thu ngân sách (Phân tích theo khoản mục)</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
        <div className="min-h-[350px] w-full">{thuNganSach != null && <ReactECharts option={thuNganSach} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}</div>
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
      <div className="col-span-2 md:col-span-6 card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon icon="hugeicons:money-02" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
          <div className="text-lg font-bold text-gray-900">Đầu tư công 2026 - Danh mục dự án ({kinhTeOverview ? formatNumberVI(kinhTeOverview) : "---"})</div>
        </div>
        <div className="w-full overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="text-xs font-semibold text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-4 py-2 text-left w-200">THÔNG TIN DỰ ÁN</th>
                <th className="px-4 py-2 text-center">NGÂN SÁCH</th>
                <th className="px-4 py-2 text-left">TIẾN ĐỘ THI CÔNG</th>
              </tr>
            </thead>
            <tbody>
              {dauTuCongViewList.map((item: any, index: number) => (
                <tr key={item.tenDuAn} className={index !== 0 ? "border-t border-gray-100" : ""}>
                  <td className="flex flex-col gap-0.5 align-middle px-4 py-3">
                    <div className="font-semibold text-gray-900">{item.tenDuAn}</div>
                    <div className="text-xs text-gray-500">{item.linhVuc}</div>
                  </td>
                  <td className="px-4 py-3 text-center align-middle text-gray-900 font-medium whitespace-nowrap">
                    {formatNumberVI(item.nganSach)} {item.donViTinh}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <ProgressBarPercent value={item.tienDo} color={getProgressColor(item.tienDo)} height={10} />
                      </div>
                      <div className="w-12 text-right text-sm font-bold text-gray-700">{item.tienDo}%</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {dauTuCongList.length > 5 && (
            <div className="px-4 py-3 text-sm font-medium text-blue-700 text-center cursor-pointer hover:text-blue-800" onClick={() => setIsShowMoreDauTuCong(!isShowMoreDauTuCong)}>
              {isShowMoreDauTuCong ? "Xem tất cả dự án đầu tư công →" : "Ẩn bớt dự án đầu tư công ←"}
            </div>
          )}
        </div>
      </div>
    );
  };
  // hành chính công
  const renderTTHCC = () => (
    <div className="col-span-1 md:col-span-2 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Thủ tục hành chính</div>
      </div>
      <div className=" ">
        <div className="col-span-1 md:col-span-3  mb-6">
          {tthccOption != null && <ReactECharts option={tthccOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col">
          {tthccList.map((item: any, index: number) => {
            let statusTextClass = "";
            let statusBgClass = "";
            if (item.tyLe >= 80) {
              statusTextClass = "text-green-600";
              statusBgClass = "bg-green-50";
            } else if (item.tyLe >= 50) {
              statusTextClass = "text-amber-600";
              statusBgClass = "bg-amber-50";
            } else {
              statusTextClass = "text-red-600";
              statusBgClass = "bg-red-50";
            }
            return (
              <div key={item.loai} className={`flex justify-between items-center py-2 ${index !== 0 ? "border-t border-t-gray-200" : ""}`}>
                <div className="flex flex-col gap-1">
                  <div className="font-semibold text-gray-900">{item.loai}</div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <div className={`text-sm font-bold ${statusTextClass} ${statusBgClass}`}>{item.soLuong}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderHoSoHanhChinh = () => {
    const data = hoSoHanhChinhData;
    return (
      <div className="col-span-1 p-6 bg-white rounded-2xl shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Icon className="text-white" icon="solar:chart-square-bold" width="1.2rem" height="1.2rem" />
          </div>
          <span className="text-xl font-bold text-gray-800">Hồ sơ hành chính</span>
        </div>
        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            <ReactECharts option={createBarOption(data?.dangXuLy || 0, data?.daXuLy || 0, "#2E7AE0", "#56AAE5")} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-600"></span>
              <span className="text-sm">Đang giải quyết</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-blue-400"></span>
              <span className="text-sm">Đã giải quyết</span>
            </div>
          </div>
        </div>

        <div className="border border-gray-100 rounded-2xl p-4">
          <div className="h-12 w-full mb-3">
            <ReactECharts option={createBarOption(data?.dungHan || 0, data?.quaHan || 0, "#1BAD6C", "#EC6F49")} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-500 px-1">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
              <span className="text-sm">Đúng hạn</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-orange-500"></span>
              <span className="text-sm">Trễ hạn</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderChuyenDoiSo = () => (
    <div className="col-span-1 md:col-span-1 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Chuyển đổi số</div>
      </div>
      {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
            <div className="flex items-center gap-3">
              <Icon icon="solar:folder-with-files-outline" width="2rem" height="2rem" className="text-gray-500" />
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">TỔNG HỒ SƠ</div>
                <div className="text-3xl font-bold text-gray-900">{cchcChuyenDoiSoData?.tongSoHoSo ?? '---'}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeDungHan ?? '---'}% Đúng hạn</span>
              <span className="font-semibold text-red-600">{cchcChuyenDoiSoData?.tyLeQuaHan ?? '---'}% Quá hạn</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-800 uppercase tracking-wide">
                <Icon icon="mdi:earth" width="1rem" height="1rem" />
                XỬ LÝ ĐÚNG HẠN
              </div>
              <div className="text-2xl font-bold text-blue-700">{cchcChuyenDoiSoData?.tongSoXuLyDungHan ?? '---'}</div>
            </div>
            <div className="flex flex-col gap-1 bg-red-50 rounded-xl border border-red-200 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-red-600 uppercase tracking-wide">
                <Icon icon="mdi:office-building-outline" width="1rem" height="1rem" />
                XỬ LÝ QUÁ HẠN
              </div>
              <div className="text-2xl font-bold text-red-800">{cchcChuyenDoiSoData?.tongSoXuLyQuaHan ?? '---'}</div>
            </div>
          </div>
          <div className="text-base font-bold text-gray-900 mb-3">Chuyển đổi số</div> */}
      <div className="space-y-2 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-700">VNEID kích hoạt</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.vneidKichHoat ?? "---"}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Số hóa hồ sơ</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.soHoaHoSo ?? "---"} trang</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Dịch vụ mức 4</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.dichVuMuc4 ?? "---"} hồ sơ</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Tỷ lệ số hóa</span>
          <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeSoHoa ?? "---"}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">Phiên CDS cộng đồng</span>
          <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.phienCdsCongDong ?? "---"} phiên</span>
        </div>
      </div>
      {/* <div className="text-base font-bold text-gray-900 mb-3">Chỉ tiêu KTXH</div>
          {cchcChuyenDoiSoData?.chiTieuKTXH.map((item: any) => (
            <li key={item} className="flex items-start gap-2">
              <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))} */}
    </div>
  );
  // van hoa xa hoi
  const renderVanHoaXaHoi = () => (
    <div className="col-span-1 md:col-span-6 card p-4 space-y-2 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Văn hóa - Xã hội</div>
      </div>
      {vanHoaXaHoiData &&
        vanHoaXaHoiData.map((item: any) => (
          <div key={item.id} className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <span className="text-gray-600">
                {item.nhiem_vu}{" "}
                <b>
                  ({item.noi_dung_thuc_hien} / {item.chi_tieu_thuc_hien})
                </b>
              </span>
            </div>

            {item.danh_gia === "Chưa đạt" && <div className="text-red-700 bg-red-50 rounded-full border border-red-700 px-4">{item.danh_gia}</div>}
            {(item.danh_gia === "Đạt" || item.danh_gia === "Vượt") && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">{item.danh_gia}</div>}
            {item.danh_gia === "Chưa đánh giá" && <div className="text-yellow-700 bg-yellow-50 rounded-full border border-yellow-700 px-4">{item.danh_gia}</div>}
          </div>
        ))}
    </div>
  );
  const renderMoiTruongOverview = () => (
    <div className="col-span-2 flex flex-col gap-4 h-full">
      <div className="flex-1 relative p-5 rounded-2xl bg-[#EBF0FE] border border-[#9CB4D3] flex flex-col justify-center gap-1">
        <div className="text-gray-600 text-base">Hộ dân dùng nước sạch</div>
        <div className="flex items-baseline">
          <span className="text-5xl font-extrabold text-blue-700">{moiTruongData?.textHoDanDungNuocSach ?? "0/0"}</span>
          <span className="text-base ml-1 text-blue-500">/{moiTruongData?.tongHoDan ?? "0"} hộ dân</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-sm font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeHoDanDungNuocSach ?? 0}%</div>
        <Icon icon="solar:waterdrops-bold" className="absolute top-4 right-4 text-[#2663EB] w-10 h-10" />
      </div>
      <div className="flex-1 relative p-5 rounded-2xl bg-[#ECF5F4] border border-[#ADCBC8] flex flex-col justify-center gap-1">
        <div className="text-gray-600 text-base">Cơ sở kiểm tra môi trường</div>
        <div className="flex items-baseline">
          <span className="text-5xl font-extrabold text-emerald-700">{moiTruongData?.textCoSoKiemTraMoiTruong ?? "0/0"}</span>
          <span className="text-base ml-1 text-emerald-500">/{moiTruongData?.tongCoSo ?? "0"} cơ sở</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-sm font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeCoSoKiemTraMoiTruong ?? 0}%</div>
        <Icon icon="tdesign:building-filled" className="absolute top-4 right-4 text-[#0D887A] w-10 h-10" />
      </div>
      <div className="flex-1 relative p-5 rounded-2xl bg-[#F9F6D3] border border-[#EAD671] flex flex-col justify-center gap-1">
        <div className="text-gray-600 text-base">Thu gom rác thải sinh hoạt</div>
        <div className="flex items-baseline">
          <span className="text-5xl font-extrabold text-amber-700">{moiTruongData?.textRacThaiThuGom ?? "0/0"}</span>
          <span className="text-base ml-1 text-amber-500">/{moiTruongData?.tongRacThai ?? "0"} tấn</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-sm font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeRacThaiThuGom ?? 0}%</div>
        <Icon icon="maki:waste-basket" className="absolute top-4 right-4 text-[#DE971E] w-10 h-10" />
      </div>
    </div>
  );

  const renderMoiTruongChart = () => (
    <div className="col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:leaf-bold" width="1.5rem" height="1.5rem" className="text-blue-600" />
        <div className="text-lg font-bold text-gray-800">Chỉ tiêu môi trường</div>
      </div>
      <div className="h-100 w-full">{moiTruongOption != null && <ReactECharts option={moiTruongOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}</div>
    </div>
  );

  //   <div className="col-span-1 md:col-span-3 card p-4 h-78">
  //     <div className="flex items-center gap-2 mb-4">
  //       <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
  //       <div className="text-lg font-bold text-gray-900">Chuyển đổi số</div>
  //     </div>
  //     {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
  //         <div className="flex items-center gap-3">
  //           <Icon icon="solar:folder-with-files-outline" width="2rem" height="2rem" className="text-gray-500" />
  //           <div>
  //             <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">TỔNG HỒ SƠ</div>
  //             <div className="text-3xl font-bold text-gray-900">{cchcChuyenDoiSoData?.tongSoHoSo ?? '---'}</div>
  //           </div>
  //         </div>
  //         <div className="flex items-center gap-4 text-sm">
  //           <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeDungHan ?? '---'}% Đúng hạn</span>
  //           <span className="font-semibold text-red-600">{cchcChuyenDoiSoData?.tyLeQuaHan ?? '---'}% Quá hạn</span>
  //         </div>
  //       </div>
  //       <div className="grid grid-cols-2 gap-3 mb-6">
  //         <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
  //           <div className="flex items-center gap-2 text-xs font-medium text-blue-800 uppercase tracking-wide">
  //             <Icon icon="mdi:earth" width="1rem" height="1rem" />
  //             NỘP TRỰC TUYẾN
  //           </div>
  //           <div className="text-2xl font-bold text-blue-700">{cchcChuyenDoiSoData?.tongSoNopTrucTuyen ?? '---'}</div>
  //         </div>
  //         <div className="flex flex-col gap-1 bg-gray-50 rounded-xl border border-gray-200 p-4">
  //           <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
  //             <Icon icon="mdi:office-building-outline" width="1rem" height="1rem" />
  //             NỘP TRỰC TIẾP
  //           </div>
  //           <div className="text-2xl font-bold text-gray-800">{cchcChuyenDoiSoData?.tongSoNopTrucTiep ?? '---'}</div>
  //         </div>
  //       </div>
  //       <div className="text-base font-bold text-gray-900 mb-3">Chuyển đổi số</div> */}
  //     <div className="space-y-2 mb-6">
  //       <div className="flex justify-between items-center">
  //         <span className="text-gray-700">VNEID kích hoạt</span>
  //         <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.vneidKichHoat ?? "---"}</span>
  //       </div>
  //       <div className="flex justify-between items-center">
  //         <span className="text-gray-700">Số hóa hồ sơ</span>
  //         <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.soHoaHoSo ?? "---"} trang</span>
  //       </div>
  //       <div className="flex justify-between items-center">
  //         <span className="text-gray-700">Dịch vụ mức 4</span>
  //         <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.dichVuMuc4 ?? "---"} hồ sơ</span>
  //       </div>
  //       <div className="flex justify-between items-center">
  //         <span className="text-gray-700">Tỷ lệ số hóa</span>
  //         <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeSoHoa ?? "---"}%</span>
  //       </div>
  //       <div className="flex justify-between items-center">
  //         <span className="text-gray-700">Phiên CDS cộng đồng</span>
  //         <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.phienCdsCongDong ?? "---"} phiên</span>
  //       </div>
  //     </div>
  //   </div>
  // );
  // phản ánh khiếu nại
  const renderPhanAnhKienNghi = () => (
    <div className="col-span-1 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="ant-design:message-filled" width="2.4rem" height="2.4rem" className="text-blue-700" />
        <div className="text-2xl font-bold text-gray-800">Phản ánh kiến nghị</div>
      </div>

      <div className="flex items-center gap-4 mb-10">
        <div className="text-gray-500 font-medium text-lg whitespace-nowrap w-20 leading-tight">
          Phản ánh
          <br />
          đã xử lý
        </div>
        <div className="flex-1 h-10 bg-[#DDFEE9] rounded-sm overflow-hidden relative rounded-r-xl">
          <div className="h-full bg-[#1BAD6C] transition-all duration-500 rounded-r-xl" style={{ width: `${(phanAnhKienNghiData?.daGiaiQuyet / phanAnhKienNghiData?.tong) * 100}%` }} />
        </div>
        <div className="font-bold text-lg text-gray-800 whitespace-nowrap">
          {phanAnhKienNghiData?.daGiaiQuyet}/{phanAnhKienNghiData?.tong}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-7 h-72">
          {phanAnhKienNghiData?.phanLoaiPhanAnhOption && <ReactECharts option={phanAnhKienNghiData?.phanLoaiPhanAnhOption} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-5 space-y-5">
          {phanAnhKienNghiData?.phanLoaiPhanAnhList.map((item: any) => (
            <div key={item.phongBan} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600 text-lg">{item.phongBan}</span>
              </div>
              <span className="font-bold text-gray-900 text-lg">{item.tong}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderKhieuNai = () => {
    return (
      <div className="col-span-1 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full">
        <div className="flex items-center gap-2 mb-6">
          <Icon icon="mdi:note-edit" width="2.4rem" height="2.4rem" className="text-blue-800" />
          <div className="text-2xl font-bold text-gray-900">Đơn thư khiếu nại</div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-center">
            <div className="h-64 w-full">{khieuNaiData?.khieuNaiOption && <ReactECharts option={khieuNaiData?.khieuNaiOption} style={{ height: "100%", width: "100%" }} />}</div>
            <div className="mt-4 space-y-3 w-full px-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-700" />
                  <span className="text-gray-600 text-xl">Thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{khieuNaiData?.thuocThamQuyen}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-400" />
                  <span className="text-gray-600 text-xl">Không thuộc thẩm quyền</span>
                </div>
                <span className="font-bold text-gray-900">{khieuNaiData?.khongThuocThamQuyen}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 border border-gray-100 rounded-2xl ">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đang xử lý</div>
              <div className="h-12 mb-4">{khieuNaiData?.barDangXuLyOption && <ReactECharts option={khieuNaiData?.barDangXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#56AAE5]" />
                  <span className="text-lg text-gray-500 font-medium">Trong hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({khieuNaiData?.dangXuLyTrongHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-lg text-gray-500 font-medium">Trễ hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({khieuNaiData?.dangXuLyQuaHan})</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-gray-100 rounded-2xl">
              <div className="font-bold text-gray-800 mb-4 text-lg">Đã xử lý</div>
              <div className="h-12 mb-4">{khieuNaiData?.barDaXuLyOption && <ReactECharts option={khieuNaiData?.barDaXuLyOption} style={{ height: "100%", width: "100%" }} />}</div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#1FAF86]" />
                  <span className="text-lg text-gray-500 font-medium">Đúng hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({khieuNaiData?.daXuLyDungHan})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500" />
                  <span className="text-lg text-gray-500 font-medium">Quá hạn</span>
                  <span className="font-bold text-gray-800 text-lg">({khieuNaiData?.daXuLyQuaHan})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const TongQuanDanhGiaChung = () => {
    return (
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center justify-center w-8 h-8">
            <Icon className="text-blue-700" icon="streamline:star-badge-solid" width="3rem" height="3rem" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Đánh giá chung</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <Icon icon="solar:chat-square-arrow-bold" width="3rem" height="3rem" className="text-[#179341] bg-[#DDFEE9] rounded-full p-2.5" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#1a2b4b] text-lg font-bold">Hiệu quả xử lý phản ánh</span>
              <p className="text-gray-500 text-base leading-relaxed">
                Đạt <span className="font-bold text-green-600">96,5%</span>, vượt mức chỉ tiêu 0,61% so với cùng kỳ năm 2025.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <Icon icon="solar:chart-bold" width="3rem" height="3rem" className="text-[#EB6219] bg-[#FFF8ED] rounded-full p-2.5" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#1a2b4b] text-lg font-bold">Thách thức kinh tế</span>
              <p className="text-gray-500 text-base leading-relaxed">
                Thu ngân sách hiện đạt <span className="font-bold text-orange-600">15,2%</span>. Cần tập trung giải pháp tăng thu trong quý 2.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <Icon icon="solar:clipboard-check-bold" width="3rem" height="3rem" className="text-[#9333EA] bg-[#F3E8FF] rounded-full p-2.5" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#1a2b4b] text-lg font-bold">Cải cách hành chính</span>
              <p className="text-gray-500 text-base leading-relaxed">
                Tỷ lệ hồ sơ đúng hạn duy trì ở mức cao <span className="font-bold text-green-600">99,3%</span>, hồ sơ trực tuyến tăng mạnh.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <Icon icon="solar:buildings-bold" width="3rem" height="3rem" className="text-[#1677FF] bg-[#EEF6FF] rounded-full p-2.5" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#1a2b4b] text-lg font-bold">Hạ tầng đô thị</span>
              <p className="text-gray-500 text-base leading-relaxed">
                <span className="font-bold text-blue-600">10 dự án</span> trọng điểm đang trong giai đoạn đấu thầu và chuẩn bị khởi công.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4 h-full">{renderOverview()}</div>

      <div className="col-span-2 md:col-span-3">{renderThuNganSach()}</div>
      <div className="col-span-2 md:col-span-6">{renderDauTuCong()}</div>

      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderTTHCC()}
        {renderHoSoHanhChinh()}
        {renderChuyenDoiSo()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4 ">{renderVanHoaXaHoi()}</div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderPhanAnhKienNghi()}</div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderKhieuNai()}</div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderMoiTruongOverview()}</div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderMoiTruongChart()}</div>

      <div className="col-span-2 md:col-span-6">
        <TongQuanDanhGiaChung />
      </div>
    </div>
  );
}
