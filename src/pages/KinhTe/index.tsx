import { formatNumberVI } from "../../utils";
import { useKinhTe } from "./useHook";
import ProgressBarPercent from "../../components/ProgressBarPercent";
import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useEffect, useState } from "react";
export default function KinhTe() {
  const { overviewData, thuNganSachOption, tongDauTuCong, dauTuCongList } = useKinhTe();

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
        <div className="col-span-1 md:col-span-2 border p-6 rounded-2xl flex flex-col gap-2 transition-all bg-[#EBF0FE] border-[#9CB4D3]">
          <div className="flex justify-between items-start">
            <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Kế hoạch năm 2026</span>
            <Icon icon="tabler:clipboard-list-filled" className="text-blue-600 text-4xl" />
          </div>
          <div className="text-5xl font-extrabold text-blue-700">{formatValue(overviewData?.keHoach, overviewData?.keHoachDonViTinh)}</div>
        </div>

        <div className="col-span-1 md:col-span-2 border p-6 rounded-2xl flex flex-col gap-2 transition-all bg-[#F2FAF1] border-[#ACCE99]">
          <div className="flex justify-between items-start">
            <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Thực hiện</span>
            <Icon icon="mdi:clipboard-check" className="text-green-600 text-4xl" />
          </div>
          <div className="text-5xl font-extrabold text-green-600">{formatValue(overviewData?.thucHien, overviewData?.thucHienDonViTinh)}</div>
        </div>

        <div className="col-span-2 md:col-span-2 border p-6 rounded-2xl flex flex-col gap-2 transition-all bg-[#FCF1E5] border-[#E6C29D]">
          <div className="flex justify-between items-start">
            <span className="text-gray-600 font-medium text-sm uppercase tracking-wide">Tỷ lệ hoàn thành</span>
            <Icon icon="solar:round-graph-bold" className="text-orange-500 text-4xl" />
          </div>
          <div className="text-5xl font-extrabold text-orange-600">{overviewData?.tyLe ?? "---"}%</div>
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
        <div className="min-h-[350px] w-full">{thuNganSachOption != null && <ReactECharts option={thuNganSachOption} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}</div>
      </div>
    </div>
  );

  const renderMoiTruongOverview = () => {
    const getStatusConfig = (percent) => {
      if (percent < 30) {
        return {
          className: "bg-red-400 text-red-600 border-red-200",
        };
      }
      if (percent < 50) {
        return {
          className: "bg-orange-300 text-orange-600 border-orange-200",
        };
      }
      if (percent < 80) {
        return {
          className: "bg-yellow-200 text-yellow-600 border-yellow-200",
        };
      }
      return {
        className: "bg-green-200 text-green-600 border-green-200",
      };
    };
    const renderBadge = (percent: any) => {
      const config = getStatusConfig(percent);
      return (
        <div className={`self-start px-2 py-0.5 rounded-full text-lg font-bold border ${config.className}`}>
          {percent}% {config.label}
        </div>
      );
    };

    return (
      <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
        {/* Thẻ 1 */}
        <div className="flex-1 relative p-5 rounded-2xl bg-[#EBF0FE] border border-[#9CB4D3] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Hộ dân dùng nước sạch</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-blue-700">1354</span>
            <span className="text-base ml-1 text-blue-500">/1736 hộ dân</span>
          </div>
          {renderBadge(78)}
          <Icon icon="solar:waterdrops-bold" className="absolute top-4 right-4 text-[#2663EB] w-10 h-10" />
        </div>

        <div className="flex-1 relative p-5 rounded-2xl bg-[#ECF5F4] border border-[#ADCBC8] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Cơ sở kiểm tra môi trường</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-emerald-700">48</span>
            <span className="text-base ml-1 text-emerald-500">/48 cơ sở</span>
          </div>
          {renderBadge(100)}
          <Icon icon="tdesign:building-filled" className="absolute top-4 right-4 text-[#0D887A] w-10 h-10" />
        </div>

        {/* Thẻ 3 */}
        <div className="flex-1 relative p-5 rounded-2xl bg-[#F9F6D3] border border-[#EAD671] flex flex-col justify-center gap-1">
          <div className="text-gray-600 text-base">Thu gom rác thải sinh hoạt</div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-amber-700">375</span>
            <span className="text-base ml-1 text-amber-500">/546 tấn</span>
          </div>
          {renderBadge(25)}
          <Icon icon="maki:waste-basket" className="absolute top-4 right-4 text-[#DE971E] w-10 h-10" />
        </div>
      </div>
    );
  };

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
          <div className="text-lg font-bold text-gray-900">Đầu tư công 2026 - Danh mục dự án ({tongDauTuCong ? formatNumberVI(tongDauTuCong) : "---"})</div>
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

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
      {renderOverview()}
      {renderThuNganSach()}
      {renderMoiTruongOverview()}
      {renderDauTuCong()}
    </div>
  );
}
