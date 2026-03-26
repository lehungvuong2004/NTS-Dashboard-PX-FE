import { useEffect, useState } from "react";
import { useLoadingActions } from "../../features/generral/generralHooks";
import { getDashboardQuocPhongAnNinh } from "../../api/dashboardApi";
import { EDashboardQuocPhongAnNinh, EResponseStatus } from "../../enums";
import { QUALITATIVE_PALETTE } from "../../constants/colors";
import { getRootFontSizePx } from "../../utils";

export const CHART_CONFIG = {
    BAR_HEIGHT: 45,
    BASE_PADDING: 40,
    MIN_HEIGHT: 200,
};

export const useQuocPhongAnNinh = () => {
	const { showLoading, hideLoading } = useLoadingActions();
	const [congAnData, setCongAnData] = useState<any>(null);
	const [soLieuCongAnOption, setSoLieuCongAnOption] = useState<any>(null);
	const [quanSuOption, setQuanSuOption] = useState<any>(null);
	useEffect(() => {
	(async () => {
		showLoading();
			try {
				const response = await getDashboardQuocPhongAnNinh();
					if (response.status === EResponseStatus.SUCCESS) {
						const soLieuCongAn: any[] = [];
							const quanSuDataTemp = {
									dangKyKhamNVQSChiTieu: 0,
									dangKyKhamNVQSThucHien: 0,
									xayDungDanQuanChiTieu: 0,
									xayDungDanQuanThucHien: 0,
								};
							response.data.forEach((item: any) => {
								if (item.linhVuc === EDashboardQuocPhongAnNinh.AN_NINH_CHINH_TRI) {
										soLieuCongAn.push({ loai: "An ninh chính trị", soLuong: item.soVu, });
								} else if (item.linhVuc ===  EDashboardQuocPhongAnNinh.TRAT_TU_AN_TOAN_GIAO_THONG
								) { soLieuCongAn.push({loai: "Tình hình trật tự an toàn giao thông",soLuong: item.soVu,});
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.CHAY_NO
								) { soLieuCongAn.push({loai: "Tình hình cháy nổ", soLuong: item.soVu, });
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_KINH_TE
								) { soLieuCongAn.push({loai: "Tội phạm về kinh tế", soLuong: item.soVu, });
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_MOI_TRUONG
								) {soLieuCongAn.push({loai: "Tội phạm về môi trường", soLuong: item.soVu,  });
								} else if (  item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_MA_TUY
								) {soLieuCongAn.push({  loai: "Tội phạm ma tuý", soLuong: item.soVu,});
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.TOI_PHAM_VE_TRAT_TU_XA_HOI
								) {soLieuCongAn.push({ loai: "Tội phạm về trật tự xã hội",soLuong: item.soVu, });
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.PHAM_PHAP_HINH_SU
								) {soLieuCongAn.push({loai: "Phạm pháp hình sự", soLuong: item.soVu, });
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_KHU_PHO_DAT_CHUAN_AN_TOAN_THONG_TIN
								) { soLieuCongAn.push({ loai: "Khu phố đạt chuẩn an toàn thông tin", soLuong: item.soVu, });
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_KHAM_NGHIA_VU_QUAN_SU
								) { quanSuDataTemp.dangKyKhamNVQSChiTieu = item.chiTieu; quanSuDataTemp.dangKyKhamNVQSThucHien = item.thucHien;
								} else if ( item.linhVuc === EDashboardQuocPhongAnNinh.CHI_TIEU_XAY_DUNG_DAN_QUAN
								) {quanSuDataTemp.xayDungDanQuanChiTieu = item.chiTieu; quanSuDataTemp.xayDungDanQuanThucHien = item.thucHien;
								}
					});
		const coloredCongAn = soLieuCongAn.map((item, index) => ({ ...item,color: QUALITATIVE_PALETTE[index % QUALITATIVE_PALETTE.length ], }));

		setSoLieuCongAnOption(createBarChartOption(coloredCongAn));
                    setCongAnData({
                        soLieu: coloredCongAn,
                        danhGiaChung: [
                            {
                                label: "Vụ án hình sự nghiêm trọng",
                                value: "0 (0%)",
                                icon: "mdi:shield-alert",
                                color: "#EF4444",
                                bgColor: "#FEF2F2",
                            },
                            {
                                label: "Tỷ lệ phá án",
                                value: "43/52 vụ (82.69%)",
                                icon: "mdi:flag-variant",
                                color: "#F59E0B",
                                bgColor: "#FFFBEB",
                            },
                            {
                                label: "Tỷ lệ phạm pháp thấp",
                                value: "0,287/1000 dân",
                                icon: "mdi:scale-balance",
                                color: "#8B5CF6",
                                bgColor: "#F5F3FF",
                            },
                            {
                                label: "Tin báo được tiếp nhận xử lý kịp thời",
                                value: "100%",
                                icon: "mdi:comment-check",
                                color: "#3B82F6",
                                bgColor: "#EFF6FF",
                            },
                            {
                                label: "Cháy nhỏ",
                                value: "5 vụ không thiệt hại người",
                                icon: "mdi:fire",
                                color: "#F97316",
                                bgColor: "#FFF7ED",
                            },
                        ],
                    });

                    setQuanSuOption(createQuanSuBarOption(quanSuDataTemp));
                }
            } catch (error) {
                console.error("Lỗi lấy dữ liệu:", error);
            } finally {
                hideLoading();
            }
        })();
    }, []);

    return { congAnData, soLieuCongAnOption, quanSuOption };
};

const createBarChartOption = (data: any[]) => {
    const rem = getRootFontSizePx();
    return {
        grid: {
            left: 6.25 * rem,
            right: "10%",
            bottom: 0.3125 * rem,
            top: 0.3125 * rem,
            containLabel: false,
        },
        xAxis: { type: "value", show: false },
        yAxis: {
            type: "category",
            data: data.map((item) => item.loai),
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
                fontSize: 0.9375 * rem,
                fontFamily: "Arial",
                color: "#6B7280",
                align: "left",
                width: 11.25 * rem,
                lineHeight: 1 * rem,
                margin: 11.25 * rem,
                overflow: "break",
            },
        },
        series: [
            {
                type: "bar",
                data: data.map((item) => ({
                    value: item.soLuong,
                    itemStyle: {
                        color: item.color,
                        borderRadius: [0, 0.3125 * rem, 0.3125 * rem, 0],
                    },
                })),
                barWidth: 2.375 * rem,
                label: {
                    show: true,
                    position: "right",
                    formatter: "{c}",
                    color: "#111827",
                    fontWeight: "bold",
                    padding: [0, 0, 0, 0.625 * rem],
                },
            },
        ],
    };
};

const createQuanSuBarOption = (data: any) => {
    const rem = getRootFontSizePx();
    const categories = [
        "Số lượng đăng ký\nkhám sức khoẻ NVQS",
        "Chi tiêu xây dựng\ndân quân",
    ];
    const thucHien = [data.dangKyKhamNVQSThucHien, data.xayDungDanQuanThucHien];
    const chiTieu = [data.dangKyKhamNVQSChiTieu, data.xayDungDanQuanChiTieu];

    return {
        grid: {
            left: 10 * rem,
            right: "15%",
            top: 0.03125 * rem,
            containLabel: false,
        },
        xAxis: { type: "value", max: 100, show: false },
        yAxis: {
            type: "category",
            data: categories,
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
                fontSize: 0.9375 * rem,
                color: "#6B7280",
                align: "left",
                fontFamily: "Arial",
                margin: 10 * rem,
                lineHeight: 1.125 * rem,
            },
        },
        series: [
            {
                type: "bar",
                data: [100, 100],
                barWidth: 2.625 * rem,
                z: 0,
                itemStyle: {
                    borderRadius: [0, 0.75 * rem, 0.75 * rem, 0],
                    color: (p: any) =>
                        p.dataIndex === 0 ? "#C0D9F3" : "#BFECE3",
                },
                label: {
                    show: true,
                    position: "right",
                    formatter: (p: any) =>
                        `{val|${thucHien[p.dataIndex]}/${chiTieu[p.dataIndex]}}`,
                    rich: {
                        val: {
                            color: "#111827",
                            fontWeight: "bold",
                            fontSize: 0.9375 * rem,
                            padding: [0, 0, 0, 0.625 * rem],
                        },
                    },
                },
            },
            {
                type: "bar",
                data: thucHien.map((val, idx) => ({
                    value: chiTieu[idx] > 0 ? (val / chiTieu[idx]) * 100 : 0,
                    itemStyle: {
                        color: idx === 0 ? "#176DD0" : "#4BC1AA",
                        borderRadius: [0, 0.75 * rem, 0.75 * rem, 0],
                    },
                })),
                barWidth: 2.625 * rem,
                barGap: "-100%",
                z: 1,
            },
        ],
    };
};
