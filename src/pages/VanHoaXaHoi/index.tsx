import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useVanHoaXaHoi } from "./useHook";
export default function VanHoaXaHoi() {
  const { vanHoaXaHoiData, moiTruongData, moiTruongOption, cchcChuyenDoiSoData } = useVanHoaXaHoi();

  const renderVanHoaXaHoi = () => (
    <div className="card p-4 space-y-2">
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
                  ({item.danh_gia} / {item.chi_tieu})
                </b>
              </span>
            </div>
            {item.noi_dung_thuc_hien < 50 && <div className="text-red-700 bg-red-50 rounded-full border border-red-700 px-4">Đạt {item.noi_dung_thuc_hien}%</div>}
            {item.noi_dung_thuc_hien >= 50 && item.noi_dung_thuc_hien < 80 && (
              <div className="text-orange-700 bg-orange-50 rounded-full border border-orange-700 px-4">Đạt {item.noi_dung_thuc_hien}%</div>
            )}
            {item.noi_dung_thuc_hien >= 80 && item.noi_dung_thuc_hien <= 100 && (
              <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Đạt {item.noi_dung_thuc_hien}%</div>
            )}
            {item.noi_dung_thuc_hien > 100 && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Vượt {item.noi_dung_thuc_hien - 100}%</div>}
          </div>
        ))}
    </div>
  );

  const renderMoiTruongOverview = () => (
    <div className="col-span-2 flex flex-col gap-4">
      <div className="flex-1 relative p-5 rounded-2xl bg-[#EBF0FE] border border-[#9CB4D3] flex flex-col justify-center gap-1">
        <div className="text-gray-600 font-medium text-sm">Hộ dân dùng nước sạch</div>
        <div className="flex items-baseline">
          <span className="text-3xl font-extrabold text-blue-700">{moiTruongData?.textHoDanDungNuocSach ?? "0/0"}</span>
          <span className="text-sm ml-1 text-blue-500">/{moiTruongData?.tongHoDan ?? "0"} hộ dân</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-[10px] font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeHoDanDungNuocSach ?? 0}%</div>
        <Icon icon="solar:waterdrops-bold" className="absolute top-4 right-4 text-[#2663EB] w-8 h-8 " />
      </div>
      <div className="flex-1 relative p-5 rounded-2xl bg-[#ECF5F4] border border-[#ADCBC8] flex flex-col justify-center gap-1">
        <div className="text-gray-600 font-medium text-sm">Cơ sở kiểm tra môi trường</div>
        <div className="flex items-baseline">
          <span className="text-3xl font-extrabold text-emerald-700">{moiTruongData?.textCoSoKiemTraMoiTruong ?? "0/0"}</span>
          <span className="text-sm ml-1 text-emerald-500">/{moiTruongData?.tongCoSo ?? "0"} cơ sở</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-[10px] font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeCoSoKiemTraMoiTruong ?? 0}%</div>
        <Icon icon="tdesign:building-filled" className="absolute top-4 right-4 text-[#0D887A] w-8 h-8" />
      </div>

      <div className="flex-1 relative p-5 rounded-2xl bg-[#F9F6D3] border border-[#EAD671] flex flex-col justify-center gap-1">
        <div className="text-gray-600 font-medium text-sm">Thu gom rác thải sinh hoạt</div>
        <div className="flex items-baseline">
          <span className="text-3xl font-extrabold text-amber-700">{moiTruongData?.textRacThaiThuGom ?? "0/0"}</span>
          <span className="text-sm ml-1 text-amber-500">/{moiTruongData?.tongRacThai ?? "0"} tấn</span>
        </div>
        <div className="bg-white self-start px-2 py-0.5 rounded-full text-[10px] font-bold text-green-600 border border-green-100">{moiTruongData?.tyLeRacThaiThuGom ?? 0}%</div>
        <Icon icon="maki:waste-basket" className="absolute top-4 right-4 text-[#DE971E] w-8 h-8" />
      </div>
    </div>
  );

  const renderMoiTruongChart = () => (
    <div className="col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="solar:leaf-bold" width="1.5rem" height="1.5rem" className="text-blue-600" />
        <div className="text-lg font-bold text-gray-800">Chỉ tiêu môi trường</div>
      </div>
      <div className="h-[400px] w-full">{moiTruongOption != null && <ReactECharts option={moiTruongOption} style={{ height: "100%", width: "100%" }} opts={{ renderer: "canvas" }} />}</div>
    </div>
  );

  const renderChuyenDoiSo = () => (
    <div className="card p-4 h-78">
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
            NỘP TRỰC TUYẾN
          </div>
          <div className="text-2xl font-bold text-blue-700">{cchcChuyenDoiSoData?.tongSoNopTrucTuyen ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-gray-50 rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
            <Icon icon="mdi:office-building-outline" width="1rem" height="1rem" />
            NỘP TRỰC TIẾP
          </div>
          <div className="text-2xl font-bold text-gray-800">{cchcChuyenDoiSoData?.tongSoNopTrucTiep ?? '---'}</div>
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
    </div>
  );

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0 p-4">
        <div className="col-span-2 md:col-span-6 flex flex-col mb-4">
          <h2 className="text-3xl font-bold text-slate-800">Văn hóa - Xã hội</h2>
          <span className="text-lg text-gray-500">Quý 1/2026</span>
        </div>

        <div className="col-span-2 md:col-span-6 grid grid-cols-2 md:grid-cols-6 gap-6 mb-4">
          {renderMoiTruongOverview()}
          {renderMoiTruongChart()}
        </div>

        <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderChuyenDoiSo()}</div>
        <div className="col-span-2 md:col-span-3 flex flex-col gap-4">{renderVanHoaXaHoi()}</div>
      </div>
    </>
  );
}
