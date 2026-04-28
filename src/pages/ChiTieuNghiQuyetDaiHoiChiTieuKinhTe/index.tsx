import { Icon } from "@iconify/react";
import { formatNumberVI } from "../../utils";
import { useChiTieuNghiQuyetDaiHoiKinhTe } from "./useHook";
import ReactECharts from "echarts-for-react";
import { useState, useEffect } from "react";
import ProgressBarPercent from "../../components/ProgressBarPercent";
export default function ChiTieuNghiQuyetDaiHoiKinhTe() {
  const { kinhTeOverviewData, thuNganSachData, dauTuCongData } = useChiTieuNghiQuyetDaiHoiKinhTe();

  const [isShowMoreDauTuCong, setIsShowMoreDauTuCong] = useState(true);
  const [dauTuCongViewList, setDauTuCongViewList] = useState<any>([]);
  console.log(kinhTeOverviewData);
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
      <div className="flex flex-col gap-4 ">
        <div className="col-span-12 md:col-span-3 relative p-6 rounded-xl border bg-[#EBF0FE] border-[#9CB4D3]">
          <div className="text-gray-600 text-xl">Kế hoạch năm 2026</div>
          <div className="text-4xl font-extrabold text-blue-700">{formatValue(kinhTeOverviewData?.keHoach, kinhTeOverviewData?.keHoachDonViTinh)}</div>
        </div>

        <div className="col-span-12 md:col-span-2 relative p-6 rounded-xl border bg-[#F2FAF1] border-[#ACCE99]">
          <div className="text-gray-600 text-xl">Thực hiện</div>
          <div className="text-4xl font-extrabold text-green-600">{formatValue(kinhTeOverviewData?.thucHien, kinhTeOverviewData?.thucHienDonViTinh)}</div>
        </div>

        <div className="col-span-12 md:col-span-2 relative p-6 rounded-xl border bg-[#FCF1E5] border-[#E6C29D]">
          <div className="text-gray-600 text-xl">Tỷ lệ hoàn thành</div>
          <div className="text-4xl font-extrabold text-orange-500">{kinhTeOverviewData?.tyLe ?? "---"}%</div>
        </div>

        <div className="col-span-12 md:col-span-2 p-6 rounded-xl border  bg-cyan-400/20 border-cyan-900/20">
          <div className="text-gray-600 text-xl">Vận động Hộ kinh doanh chuyển đổi sang Doanh nghiệp</div>
          <div className="text-4xl font-extrabold text-cyan-500">
            {kinhTeOverviewData?.vanDongHoKinhDoanh ?? "---"} <span className="text-xl">doanh nghiệp</span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-3 p-6 rounded-xl border bg-yellow-200/20 border-amber-950/20">
          <div className="text-gray-600 text-xl">Tỷ lệ Giảm nghèo</div>
          <div className="text-4xl font-extrabold text-yellow-500">{kinhTeOverviewData?.tyLeGiamNgheo ?? "---"}%</div>
        </div>
      </div>
    );
  };

  const renderThuNganSach = () => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 h-full">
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-8 py-4 md:py-6 pb-48 md:pb-0 ">
      <div className="md:col-span-4">{renderKinhTeOverview()}</div>
      <div className="md:col-span-8">{renderThuNganSach()}</div>
      <div className="md:col-span-12">{renderDauTuCong()}</div>
    </div>
  );
}
