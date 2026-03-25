import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useQuocPhongAnNinh, CHART_CONFIG } from "./useQuocPhongAnNinh";

export default function QuocPhongAnNinh() {
    const { congAnData, soLieuCongAnOption, quanSuOption } =
        useQuocPhongAnNinh();

    const getDynamicHeight = (dataLength: number) => {
        const calculated =
            dataLength * CHART_CONFIG.BAR_HEIGHT + CHART_CONFIG.BASE_PADDING;
        return Math.max(calculated, CHART_CONFIG.MIN_HEIGHT);
    };

    const renderIconBox = (icon: string, color: string, bgColor: string) => (
        <div
            className="flex items-center justify-center rounded-full shrink-0"
            style={{ width: "40px", height: "40px", backgroundColor: bgColor }}
        >
            <Icon icon={icon} style={{ color: color }} width="20" height="20" />
        </div>
    );

    return (
        <div className="  bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col mb-8 gap-y-1">
                <h2 className="text-2xl font-bold text-slate-800">
                    Quốc phòng - An ninh
                </h2>
                <span className="text-slate-500 text-sm">
                    Thứ Hai, 23/03/2026
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* CARD CÔNG AN */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <Icon
                            icon="mdi:police-badge"
                            className="text-blue-600"
                            width="24"
                        />
                        <h3 className="text-lg font-bold text-slate-900 text-xl">
                            Lĩnh vực Công an
                        </h3>
                    </div>

                
                    <div
                        style={{
                            height: `${getDynamicHeight(congAnData?.soLieu?.length || 0)}px`,
                        }}
                        className="mb-6"
                    >
                        {soLieuCongAnOption && (
                            <ReactECharts
                                option={soLieuCongAnOption}
                                style={{ height: "100%" }}
                                notMerge={true}
                            />
                        )}
                    </div>

                    {/* Đánh giá chung */}
                    <div className="border-t border-dashed pt-6">
                        <h4 className="font-bold text-slate-800 mb-4 text-base text-xl">
                            Đánh giá chung
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {(congAnData?.danhGiaChung ?? []).map(
                                (item: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-3 rounded-xl hover:bg-slate-50 transition-colors"
                                    >
                                        {renderIconBox(
                                            item.icon,
                                            item.color,
                                            item.bgColor,
                                        )}
                                        <div className="flex flex-col gap-y-2">
                                            <span className="text-sm font-bold text-slate-900 text-xl">
                                                {item.label}
                                            </span>
                                            <span className="text-xs text-slate-500 text-sm">
                                                {item.value}
                                            </span>
                                        </div>
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                </div>

                {/* CARD QUÂN SỰ */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <Icon
                            icon="mdi:shield-check"
                            className="text-emerald-600"
                            width="24"
                        />
                        <h3 className="text-lg font-bold text-slate-900 text-xl">
                            Lĩnh vực Quốc phòng - An ninh
                        </h3>
                    </div>
                    <div
                        style={{ height: `${getDynamicHeight(2)}px` }}
                        className="mb-6"
                    >
                        {quanSuOption && (
                            <ReactECharts
                                option={quanSuOption}
                                style={{ height: "100%" }}
                                notMerge={true}
                            />
                        )}
                    </div>

                    <div className="border-t border-dashed pt-6">
                        <h4 className="font-bold text-slate-800 mb-4 text-base text-xl">
                            Đánh giá chung
                        </h4>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 ">
                                {renderIconBox(
                                    "ri:heart-pulse-fill",
                                    "#10B981",
                                    "#ECFDF5",
                                )}
                                <div className="flex flex-col gap-2">
                                    <span className="text-sm font-bold text-slate-900 text-xl">
                                        Khám sức khỏe NVQS
                                    </span>
                                    <span className="text-xs text-slate-600 text-sm">
                                        99% trên tổng số{" "}
                                        <span className="font-bold">904 </span>
                                        công dân
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 rounded-2xl text-xl">
                                {renderIconBox(
                                    "mdi:account-group",
                                    "#3B82F6",
                                    "#EFF6FF",
                                )}
                                <div className="flex flex-col gap-2">
                                    <span className="text-sm font-bold text-slate-900 text-xl">
                                        Tỷ lệ hoàn thành chỉ tiêu xây dựng lực
                                        lượng dân quân
                                    </span>
                                    <span className="text-xs text-slate-600 text-sm">
                                        100%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
