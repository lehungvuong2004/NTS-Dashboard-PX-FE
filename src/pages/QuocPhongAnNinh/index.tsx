import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import TimeFilterDropdown from "../../components/TimeFilterDropdown";
import { useQuocPhongAnNinh } from "./useHook";
import { EDashboardKyDuLieu } from "../../enums";

const CHART_CONFIG = {
  BAR_HEIGHT: 3,
  BASE_PADDING: 3,
  MIN_HEIGHT: 13,
};

export default function QuocPhongAnNinh() {
  const { congAnData, soLieuCongAnOption, quanSuOption, kyDuLieu, setKyDuLieu } = useQuocPhongAnNinh();

  const getDynamicHeight = (dataLength: number) => {
    const calculated = dataLength * CHART_CONFIG.BAR_HEIGHT + CHART_CONFIG.BASE_PADDING;
    return Math.max(calculated, CHART_CONFIG.MIN_HEIGHT);
  };

  const renderCongAn = () => (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon icon="mdi:police-badge" className="text-blue-600" width="2rem" />
        <h3 className="font-bold text-slate-900 text-xl">Lĩnh vực Công an</h3>
      </div>
      <div style={{ height: `${getDynamicHeight(congAnData?.soLieu?.length || 0)}rem` }} className="mb-6">
        {soLieuCongAnOption && <ReactECharts
          option={soLieuCongAnOption}
          style={{ height: "100%" }}
          notMerge={true}
        />}
      </div>

      {/* Đánh giá chung */}
      <div className="border-t border-dashed border-t-gray-300 pt-6">
        <h4 className="font-bold text-slate-800 mb-4 text-xl">Đánh giá chung</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(congAnData?.danhGiaChung ?? []).map((item: any, index: number) => (
            <div key={index} className="flex items-center gap-3 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: item.bgColor }}>
                <Icon icon={item.icon} width="2rem" height="2rem" style={{ color: item.color }} />
              </div>
              <div className="flex flex-col gap-y-1 ">
                <span className=" font-bold text-slate-900 text-xl">
                  {item.label}
                </span>
                <span className=" text-slate-500 text-base">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderQuanSu = () => (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon icon="mdi:shield-check" className="text-emerald-600" width="2rem" />
        <h3 className="font-bold text-slate-900 text-xl">Lĩnh vực Quốc phòng - An ninh</h3>
      </div>
      <div style={{ height: `${getDynamicHeight(2)}rem` }}>
        {quanSuOption && (
          <ReactECharts
            option={quanSuOption}
            style={{ height: "100%" }}
            notMerge={true}
          />
        )}
      </div>

      <div className="border-t border-dashed pt-6 border-gray-300 mt-[-40px]">
        <h4 className="font-bold text-slate-800 mb-4 text-xl">
          Đánh giá chung
        </h4>
        <div className="space-y-4">
          <div className="flex items-center gap-4 ">
            <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: "#ECFDF5" }}>
              <Icon icon="ri:heart-pulse-fill" width="2rem" height="2rem" style={{ color: "#10B981" }} />
            </div>
            <div className="flex flex-col gap-y-1">
              <span className=" font-bold text-slate-900 text-xl">
                Khám sức khỏe NVQS
              </span>
              <span className=" text-slate-600 text-base">
                99% trên tổng số{" "}
                <span className="font-bold">904</span>
                công dân
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl text-xl">
            <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: "#EFF6FF" }}>
              <Icon icon="mdi:account-group" width="2rem" height="2rem" style={{ color: "#3B82F6" }} />
            </div>
            <div className="flex flex-col gap-y-1">
              <span className=" font-bold text-slate-900 text-xl">
                Tỷ lệ hoàn thành chỉ tiêu xây dựng lực
                lượng dân quân
              </span>
              <span className=" text-slate-600 text-base">
                100%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-slate-800">Quốc phòng - An ninh</h2>
        <TimeFilterDropdown
          onChange={value => {
            let thoiGianThongKe = '';
            if (value.periodType === EDashboardKyDuLieu.NAM) {
              thoiGianThongKe = value.year.toString();
            } else if (value.periodType === EDashboardKyDuLieu.QUY) {
              thoiGianThongKe = `0${value.quarter}/${value.year}`;
            } else if (value.periodType === EDashboardKyDuLieu.THANG && value.month < 10) {
              thoiGianThongKe = `0${value.month}/${value.year}`;
            } else if (value.periodType === EDashboardKyDuLieu.THANG && value.month >= 10) {
              thoiGianThongKe = `${value.month}/${value.year}`;
            }
            setKyDuLieu({ kyDuLieu: value.periodType, thoiGianThongKe })
        }} initialValue={{
          periodType: EDashboardKyDuLieu.QUY,
          year: 2026,
          quarter: 1,
          month: 1,
        }} />
      </div>
      {renderCongAn()}
      {renderQuanSu()}
    </div>
  );
}
