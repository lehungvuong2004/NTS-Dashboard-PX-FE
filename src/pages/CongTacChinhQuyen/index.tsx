import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useCongTacChinhQuyen } from "./useCongTacChinhQuyen";

export default function CongTacChinhQuyen() {

  const { phanAnhKienNghiData, anNinhTratTuData, cchcChuyenDoiSoData } = useCongTacChinhQuyen();

  const renderPhanAnhKienNghi = () => <div className="card p-4 pt-8">
    <div className="flex items-center gap-2 mb-4">
      <Icon icon="line-md:chat-bubble" width="1.5rem" height="1.5rem" className="text-blue-700" />
      <div className="text-lg font-bold text-gray-900">Phản ánh kiến nghị</div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="col-span-1 flex flex-col gap-2 bg-blue-50 rounded-lg border border-blue-100 p-4">
        <div className="text-sm text-gray-600">TỔNG SỐ PHẢN ÁNH</div>
        <div className="text-5xl font-bold text-blue-600">{phanAnhKienNghiData?.tongSoPhanAnh ?? '---'}</div>
      </div>
      <div className="col-span-1 flex flex-col gap-2 bg-green-50 rounded-lg border border-green-100 p-4">
        <div className="text-sm text-gray-600">ĐÃ XỬ LÝ</div>
        <div className="text-5xl font-bold text-green-600">
          {phanAnhKienNghiData?.daXuLy ?? '---'}
          {' '}
          <span className="text-base">{phanAnhKienNghiData?.tyLe ?? '---'}%</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-8 mb-4">
      <Icon icon="tabler:layout-2" width="1.5rem" height="1.5rem" className="text-blue-700" />
      <div className="text-lg font-bold text-gray-900">Phân loại phản ánh</div>
    </div>
    <div className="grid grid-cols-2 gap-4 items-center">
      <div className="h-52">
        {phanAnhKienNghiData?.phanLoaiPhanAnhOption != null && (
          <ReactECharts
            option={phanAnhKienNghiData.phanLoaiPhanAnhOption ?? { series: [] }}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        )}
      </div>
      <div className="space-y-2 text-sm">
        {(phanAnhKienNghiData?.phanLoaiPhanAnhList ?? []).map((item: any) => (
          <div key={item.loai} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-gray-700">{item.loai}</span>
            </div>
            <span className="font-semibold text-gray-900">{item.soLuong}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="flex items-center gap-2 mt-8 mb-4">
      <Icon icon="charm:menu-hamburger" width="1.5rem" height="1.5rem" className="text-blue-700" />
      <div className="text-lg font-bold text-gray-900">Công tác tuyên truyền</div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className="flex flex-col items-center justify-center gap-1 bg-blue-50 rounded-xl border border-blue-100 py-4">
        <div className="text-3xl font-bold text-blue-600">
          {phanAnhKienNghiData?.buoiTuyenTruyen ?? "---"}
        </div>
        <div className="text-sm font-medium text-blue-700 uppercase tracking-wide">
          BUỔI TUYÊN TRUYỀN
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 bg-green-50 rounded-xl border border-green-100 py-4">
        <div className="text-3xl font-bold text-green-600">
          {phanAnhKienNghiData?.baiVietTuyenTruyen ?? "---"}
        </div>
        <div className="text-sm font-medium text-green-700 uppercase tracking-wide">
          BÀI VIẾT TUYÊN TRUYỀN
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-8 mb-4">
      <Icon icon="solar:star-outline" width="1.5rem" height="1.5rem" className="text-blue-700" />
      <div className="text-lg font-bold text-gray-900">Đánh giá chung</div>
    </div>
    <div className="flex items-start gap-2 text-sm text-gray-700">
      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500" />
      <span>{phanAnhKienNghiData?.danhGiaChung}</span>
    </div>
  </div>;

  const renderAnNinhTratTu = () => (
    <div className="card p-4 pt-8">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="uil:shield" width="1.5rem" height="1.5rem" className="text-red-600" />
        <div className="text-lg font-bold text-gray-900">An ninh - Trật tự</div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4">
          <div className="text-sm text-gray-600">Vụ hình sự</div>
          <div className="text-3xl font-bold text-blue-600">{anNinhTratTuData?.tongSoVuHinhSu ?? '---'}</div>
          <div className="text-sm text-gray-500">Ổn định</div>
        </div>
        <div className="flex flex-col gap-1 bg-blue-50 rounded-xl border border-blue-100 p-4 ring-1 ring-violet-200/60">
          <div className="text-sm text-gray-600">Tin báo xử lý</div>
          <div className="text-3xl font-bold text-blue-600">{anNinhTratTuData?.tongSoTinBao ?? '---'}/{anNinhTratTuData?.tongSoTinBaoDaXuLy ?? '---'}</div>
          <div className="text-sm text-gray-500">{anNinhTratTuData?.tyLe ?? '---'}% hoàn thành</div>
        </div>
        <div className="flex flex-col gap-1 bg-white rounded-xl border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Va chạm GT</div>
          <div className="text-2xl font-bold text-gray-900">{anNinhTratTuData?.tongSoVaChamGT ?? '---'}</div>
        </div>
        <div className="flex flex-col gap-1 bg-white rounded-xl border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Cháy nhỏ</div>
          <div className="text-2xl font-bold text-gray-900">{anNinhTratTuData?.tongSoChayNho ?? '---'}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-8 mb-4">
        <Icon icon="solar:star-outline" width="1.5rem" height="1.5rem" className="text-blue-700" />
        <div className="text-lg font-bold text-gray-900">Đánh giá chung</div>
      </div>
      <ul className="space-y-2 text-sm text-gray-700">
        {anNinhTratTuData?.danhGiaChung.map((item: any) => (
          <li key={item} className="flex items-start gap-2">
            <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderCCHCChuyenDoiSo = () => <div className="card p-4 pt-8">
    <div className="flex items-center gap-2 mb-4">
      <Icon icon="fe:laptop" width="1.5rem" height="1.5rem" className="text-blue-600" />
      <div className="text-lg font-bold text-gray-900">CCHC & Chuyển đổi số</div>
    </div>
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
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
    <div className="text-base font-bold text-gray-900 mb-3">Chuyển đổi số</div>
    <div className="space-y-2 text-sm mb-6">
      <div className="flex justify-between items-center">
        <span className="text-gray-700">VNEID kích hoạt</span>
        <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.vneidKichHoat ?? '---'}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-700">Số hóa hồ sơ</span>
        <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.soHoaHoSo ?? '---'} trang</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-700">Dịch vụ mức 4</span>
        <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.dichVuMuc4 ?? '---'} hồ sơ</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-700">Tỷ lệ số hóa</span>
        <span className="font-semibold text-emerald-600">{cchcChuyenDoiSoData?.tyLeSoHoa ?? '---'}%</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-700">Phiên CDS cộng đồng</span>
        <span className="font-semibold text-blue-600">{cchcChuyenDoiSoData?.phienCdsCongDong ?? '---'} phiên</span>
      </div>
    </div>
    <div className="text-base font-bold text-gray-900 mb-3">Chỉ tiêu KTXH</div>
    {cchcChuyenDoiSoData?.chiTieuKTXH.map((item: any) => (
      <li key={item} className="flex items-start gap-2">
        <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
        <span>{item}</span>
      </li>
    ))}
  </div>;

  return <div className="grid grid-cols-3 gap-4">
    {renderPhanAnhKienNghi()}
    {renderAnNinhTratTu()}
    {renderCCHCChuyenDoiSo()}
  </div>;
}