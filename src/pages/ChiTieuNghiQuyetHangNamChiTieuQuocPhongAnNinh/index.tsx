import ProgressPercentCycle from "../../components/ProgressPercentCycle";
import { useChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh } from "./useHook";

export default function ChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh() {
  const { data } = useChiTieuNghiQuyetHangNamChiTieuQuocPhongAnNinh();
  const currentYear = new Date().getFullYear();
  const renderChiTieu = () => (
    <div className="px-4 md:px-8 py-6">
      <div className="mb-4">
        <p className="text-gray-600 text-2xl mt-0.5 font-medium">Năm {currentYear}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.map((item: any) => {
          const isOnlyNumber = typeof item.totalText === "number";

          return (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center">
              <div className="flex justify-between gap-4 items-center w-svw">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">{item.title}</h3>

                  {isOnlyNumber ? (
                    <div className="font-medium text-gray-700 text-lg">
                      {item.totalText} {/* <span className="text-2xl text-gray-600">mô hình</span> */}
                    </div>
                  ) : (
                    <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                  )}
                </div>

                {!isOnlyNumber && Number.parseFloat(String(item.totalText).replace("%", "")) > 0 && (
                  <div className="shrink-0 w-52 h-52 flex items-center justify-center">
                    <ProgressPercentCycle
                      data={[
                        { value: item.value, name: "Mục tiêu" },
                        { value: item.remain, name: "Còn lại" },
                      ]}
                      colors={[item.color, "#f3f4f6"]}
                      totalText={item.totalText}
                      height={150}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  //   <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
  //     <div className="flex items-center gap-3 mb-6">
  //       <Icon icon="mdi:police-badge" className="text-blue-600" width="2rem" />
  //       <h3 className="font-bold text-slate-900 text-xl">{getCurrentInfo().maDonVi === "xahoahoi" ? "An ninh trật tự" : "Lĩnh vực công an"}</h3>
  //     </div>
  //     <div style={{ height: `${getDynamicHeight(congAnData?.soLieu?.length || 0)}rem` }} className="mb-6">
  //       {soLieuCongAnOption && <ReactECharts option={soLieuCongAnOption} style={{ height: "100%" }} notMerge={true} />}
  //     </div>
  //     {/* Đánh giá chung */}
  //     {/* <div className="border-t border-dashed border-t-gray-300 pt-6">
  //       <h4 className="font-bold text-slate-800 mb-4 text-xl">Đánh giá chung</h4>
  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //         {(congAnData?.danhGiaChung ?? []).map((item: any, index: number) => (
  //           <div key={index} className="flex items-center gap-3 rounded-xl hover:bg-slate-50 transition-colors">
  //             <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: item.bgColor }}>
  //               <Icon icon={item.icon} width="2rem" height="2rem" style={{ color: item.color }} />
  //             </div>
  //             <div className="flex flex-col gap-y-1 ">
  //               <span className=" font-bold text-slate-900 text-xl">{item.label}</span>
  //               <span className=" text-slate-500 text-base">{item.value}</span>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div> */}
  //   </div>
  // );

  // const renderQuanSu = () => (
  //   <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
  //     <div className="flex items-center gap-3 mb-6">
  //       <Icon icon="mdi:shield-check" className="text-emerald-600" width="2rem" />
  //       <h3 className="font-bold text-slate-900 text-xl">{getCurrentInfo().maDonVi === "xahoahoi" ? "Quân sự địa phương" : "Lĩnh vực Quốc phòng"}</h3>
  //     </div>
  //     <div style={{ height: `${getDynamicHeight(2)}rem` }}>{quanSuOption && <ReactECharts option={quanSuOption} style={{ height: "100%" }} notMerge={true} />}</div>
  //     {/* <div className="border-t border-dashed pt-6 border-gray-300 -mt-14">
  //       <h4 className="font-bold text-slate-800 mb-4 text-xl">Đánh giá chung</h4>
  //       <div className="space-y-4">
  //         <div className="flex items-center gap-4 ">
  //           <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: "#ECFDF5" }}>
  //             <Icon icon="ri:heart-pulse-fill" width="2rem" height="2rem" style={{ color: "#10B981" }} />
  //           </div>
  //           <div className="flex flex-col gap-y-1">
  //             <span className=" font-bold text-slate-900 text-xl">Khám sức khỏe NVQS</span>
  //             <span className=" text-slate-600 text-base">
  //               99% trên tổng số <span className="font-bold">904</span>
  //               công dân
  //             </span>
  //           </div>
  //         </div>
  //         <div className="flex items-center gap-4 rounded-2xl text-xl">
  //           <div className="flex items-center justify-center rounded-full shrink-0 p-3" style={{ backgroundColor: "#EFF6FF" }}>
  //             <Icon icon="mdi:account-group" width="2rem" height="2rem" style={{ color: "#3B82F6" }} />
  //           </div>
  //           <div className="flex flex-col gap-y-1">
  //             <span className=" font-bold text-slate-900 text-xl">Tỷ lệ hoàn thành chỉ tiêu xây dựng lực lượng dân quân</span>
  //             <span className=" text-slate-600 text-base">100%</span>
  //           </div>
  //         </div>
  //       </div>
  //     </div> */}
  //   </div>
  // );

  return <>{renderChiTieu()}</>;
}
