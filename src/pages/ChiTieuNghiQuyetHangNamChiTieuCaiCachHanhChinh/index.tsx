import ProgressPercentCycle from "../../components/ProgressPercentCycle";
import { formatNumberVI } from "../../utils";
import { useChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh } from "./useHook";

export default function ChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh() {
  const { data } = useChiTieuNghiQuyetHangNamChiTieuCaiCachHanhChinh();
  const currentYear = new Date().getFullYear();
  const renderChiTieuNamMoi = () => (
    <div className="px-4 md:px-8 py-6">
      <div className="mb-4">
        <p className="text-gray-600 text-2xl mt-0.5 font-medium">Năm {currentYear}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.map((item: any) => {
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center">
              <div className="flex justify-between gap-4 items-center w-svw">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">{item.title}</h3>

                  <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                  {item.value && item.max && item.unit && (
                    <div className="italic text-gray-600 mt-4">
                      {formatNumberVI(item.value)}/{formatNumberVI(item.max)} {item.unit}
                    </div>
                  )}

                  {item.value && !item.max && (
                    <div className="mt-4">
                      <span className="text-6xl font-bold" style={{ color: item.color }}>
                        {formatNumberVI(item.value)}
                      </span>
                      <span className="text-lg text-gray-600 font-normal ml-2">{item.unit}</span>
                    </div>
                  )}
                </div>

                {item.value && item.max && (
                  <div className="shrink-0 w-52 h-52 flex items-center justify-center">
                    <ProgressPercentCycle max={item.max} value={item.value} color={item.color} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
  const renderChiTieuNamCu = () => (
    <div className="px-4 md:px-8 py-6">
      <div className="mb-4">
        <p className="text-gray-600 text-2xl mt-0.5 font-medium">Năm {currentYear - 1}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.map((item: any) => {
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center">
              <div className="flex justify-between gap-4 items-center w-svw">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">{item.title}</h3>

                  <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                  {item.value && item.max && item.unit && (
                    <div className="italic text-gray-600 mt-4">
                      {formatNumberVI(item.value)}/{formatNumberVI(item.max)} {item.unit}
                    </div>
                  )}

                  {item.value && !item.max && (
                    <div className="mt-4">
                      <span className="text-6xl font-bold" style={{ color: item.color }}>
                        {formatNumberVI(item.value)}
                      </span>
                      <span className="text-lg text-gray-600 font-normal ml-2">{item.unit}</span>
                    </div>
                  )}
                </div>

                {item.value && item.max && (
                  <div className="shrink-0 w-52 h-52 flex items-center justify-center">
                    <ProgressPercentCycle max={item.max} value={item.value} color={item.color} />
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
      {renderChiTieuNamMoi()}
      {renderChiTieuNamCu()}
    </div>
  );
}
