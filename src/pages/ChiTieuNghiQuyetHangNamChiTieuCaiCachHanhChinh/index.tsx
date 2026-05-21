import ProgressPercentCycle from "../../components/ProgressPercentCycle";
import { useChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh } from "./useHook";

export default function ChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh() {
  const { data } = useChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh();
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
              <div className="flex justify-between gap-4 items-center w-full">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">{item.title}</h3>

                  {isOnlyNumber ? (
                    <div className="font-bold text-6xl text-amber-800">
                      {item.totalText}<span className="text-lg text-gray-600 font-normal">mô hình</span>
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

  return (
    <div>
      {renderChiTieu()}
    </div>
  );
}
