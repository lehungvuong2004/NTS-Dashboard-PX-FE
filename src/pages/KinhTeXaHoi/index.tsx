import { Icon } from "@iconify/react";  
import ReactECharts from "echarts-for-react";
import { useKinhTeXaHoi } from "./useKinhTeXaHoi";
import { formatToTy } from "../../utils"
import ProgressBarPercent from "../../components/ProgressBarPercent";

export default function KinhTeXaHoi() {
  const {
    overviewData,
    thuNganSachOption,
    chiTietThuList,
    tongDauTuCong,
    dauTuCongList,
    cchcChuyenDoiSoData,
    phanAnhKienNghiData,
    khieuNaiData,
    vanHoaXaHoiData,
    moiTruongData,
    moiTruongOption,
  } = useKinhTeXaHoi();

  const renderOverview = () => (
    <>
      <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
        <div className="text-gray-600">Kế hoạch năm 2026</div>
        <div className="text-4xl font-bold text-gray-900">
          {overviewData?.keHoach ? formatToTy(overviewData?.keHoach) : '---'}
          {' '}
          {overviewData?.keHoachTyLe
            && <span className={`text-sm text-${overviewData?.keHoachTyLe > 0 ? 'green' : 'red'}-600`}>
              {overviewData?.keHoachTyLe > 0 && '+'}{overviewData?.keHoachTyLe}%
            </span>}
        </div>
      </div>
      <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
        <div className="text-gray-600">Thực hiện</div>
        <div className="text-4xl font-bold text-blue-800/85">{overviewData?.thucHien ? formatToTy(overviewData?.thucHien) : '---'}</div>
      </div>
      <div className="col-span-2 md:col-span-2 card p-6 flex justify-between items-end bg-blue-50/50!">
        <div className="flex flex-col gap-2">
          <div className="text-gray-600">TỶ LỆ HOÀN THÀNH</div>
          <div className="text-4xl font-bold text-blue-800/85">{overviewData?.tyLe ?? '---'}%</div>
        </div>
        <div>
          <Icon icon="heroicons:arrow-trending-up-solid" width="3rem" height="3rem"
            className="text-blue-800/85 bg-white rounded-full p-2" />
        </div>
      </div>
    </>
  )

  const renderThuNganSach = () => (
    <div className="col-span-2 md:col-span-6 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Chi tiết thu ngân sách (Phân tích theo khoản mục)</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="col-span-1 md:col-span-3 min-h-[280px]">
          {thuNganSachOption != null && <ReactECharts option={thuNganSachOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col">
          {chiTietThuList.map((item: any, index: number) => {
            let statusTextClass = '';
            let statusBgClass = '';
            if (item.status === 'TỐT') {
              statusTextClass = 'text-green-600';
              statusBgClass = 'bg-green-50';
            } else if (item.status === 'CHẬM') {
              statusTextClass = 'text-red-600';
              statusBgClass = 'bg-red-50';
            } else if (item.status === 'THEO DÕI') {
              statusTextClass = 'text-amber-600';
              statusBgClass = 'bg-amber-50';
            }
            return (
              <div key={item.label} className={`flex justify-between items-center py-2 ${index !== 0 ? 'border-t border-t-gray-200' : '' }`}>
                <div className="flex flex-col gap-1">
                  <div className="font-semibold text-gray-900">{item.label}</div>
                  <div className="text-sm text-gray-500">{formatToTy(item.thucHien)} / {formatToTy(item.keHoach)}</div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <div className={`text-sm font-bold ${statusTextClass}`}>{item.tyLe}%</div>
                  <div className={`inline-flex w-fit text-xs font-semibold px-2 py-1 rounded-full ${statusTextClass} ${statusBgClass}`}>{item.status}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  )

  const renderDauTuCong = () => (
    <div className="col-span-2 md:col-span-6 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="hugeicons:money-02" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">
          Đầu tư công 2026 - Danh mục dự án ({tongDauTuCong ? formatToTy(tongDauTuCong) : '---'})
        </div>
      </div>

      <div className="w-full overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="text-xs font-semibold text-gray-500 border-b border-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">THÔNG TIN DỰ ÁN</th>
              <th className="px-4 py-2 text-center">NGÂN SÁCH</th>
              <th className="px-4 py-2 text-left">TIẾN ĐỘ THI CÔNG</th>
              <th className="px-4 py-2 text-right min-w-35">TRẠNG THÁI</th>
            </tr>
          </thead>
          <tbody>
            {dauTuCongList.map((item: any, index: number) => {
              let badgeTextClass = '';
              let badgeBgClass = '';
              if (item.trangThai === 'Đang thực hiện') {
                badgeTextClass = 'text-blue-700';
                badgeBgClass = 'bg-blue-50';
              } else if (item.trangThai === 'Hoàn thành') {
                badgeTextClass = 'text-emerald-700';
                badgeBgClass = 'bg-emerald-50';
              } else if (item.trangThai === 'Chuẩn bị') {
                badgeTextClass = 'text-amber-700';
                badgeBgClass = 'bg-amber-50';
              }
              return (
                <tr key={item.tenDuAn} className={index !== 0 ? 'border-t border-gray-100' : ''}>
                  <td className="flex flex-col gap-0.5 align-middle px-4 py-3">
                    <div className="font-semibold text-gray-900">{item.tenDuAn}</div>
                    <div className="text-xs text-gray-500">{item.linhVuc}</div>
                  </td>
                  <td className="px-4 py-3 text-center align-middles text-gray-900 font-medium whitespace-nowrap">
                    {formatToTy(item.nganSach)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <ProgressBarPercent value={item.tienDo} color="#2563eb" height={4} />
                      </div>
                      <div className="w-10 text-right text-sm text-gray-700">{item.tienDo}%</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right align-middle">
                    <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${badgeTextClass} ${badgeBgClass}`}>
                      {item.trangThai}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="px-4 py-3 text-sm font-medium text-blue-700 text-center cursor-pointer hover:text-blue-800">
          Xem tất cả 10 dự án đầu tư công →
        </div>
      </div>
    </div>
  )

  const renderChuyenDoiSo = () => (
    <div className="card p-4">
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
      {/* <div className="text-base font-bold text-gray-900 mb-3">Chỉ tiêu KTXH</div>
      {cchcChuyenDoiSoData?.chiTieuKTXH.map((item: any) => (
        <li key={item} className="flex items-start gap-2">
          <Icon icon="prime:check-circle" width="1.25rem" height="1.25rem" className="text-emerald-500 shrink-0 mt-0.5" />
          <span>{item}</span>
        </li>
      ))} */}
    </div>
  )

  const renderHocTap = () => (
    <div className="card p-4 space-y-2">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Văn hóa - Xã hội</div>
      </div>
      {vanHoaXaHoiData && vanHoaXaHoiData.map((item: any) => <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-gray-600">{item.tieuChi} <b>({item.thucTe} / {item.keHoach})</b></span>
        </div>
        {item.tyLe < 50 && <div className="text-red-700 bg-red-50 rounded-full border border-red-700 px-4">Đạt {item.tyLe}%</div>}
        {item.tyLe >= 50 && item.tyLe < 80 && <div className="text-orange-700 bg-orange-50 rounded-full border border-orange-700 px-4">Đạt {item.tyLe}%</div>}
        {item.tyLe >= 80 && item.tyLe <= 100 && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Đạt {item.tyLe}%</div>}
        {item.tyLe > 100 && <div className="text-green-700 bg-green-50 rounded-full border border-green-700 px-4">Vượt {item.tyLe - 100}%</div>}
      </div>)}
    </div>
  )

  const renderPhanAnhKienNghi = () => (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="line-md:chat-bubble" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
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
    </div>
  )

  const renderKhieuNai = () => (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="hugeicons:complaint" width="2rem" height="2rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Đơn thư khiếu nại</div>
      </div>
      <div className="text-base text-gray-500 mb-4">
        <span className="text-7xl font-bold text-gray-900 mr-3">{khieuNaiData?.tong ?? '---'}</span>
        Tổng số đơn thư khiếu nại
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 mb-4">
          <Icon icon="material-symbols:file-copy-outline-rounded" width="2rem" height="2rem" className="text-gray-500" />
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">ĐƠN THƯ KHIẾU NẠI THUỘC THẨM QUYỀN</div>
            <div className="text-3xl font-bold text-gray-900">{khieuNaiData?.thuocThamQuyen ?? '---'}</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl border border-red-200 mb-4">
          <Icon icon="material-symbols:file-copy-off-outline-rounded" width="2rem" height="2rem" className="text-red-500" />
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">ĐƠN THƯ KHIẾU NẠI KHÔNG THUỘC THẨM QUYỀN</div>
            <div className="text-3xl font-bold text-gray-900">{khieuNaiData?.khongThuocThamQuyen ?? '---'}</div>
          </div>
        </div>
      </div>
      <div className="text-base text-gray-900 mb-2">Đang xử lý: <span className="text-2xl font-bold ml-2">{khieuNaiData?.dangXuLy ?? '---'}</span></div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 mb-4">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-md uppercase text-gray-700">Trong hạn</div>
          <div className="text-xl font-bold text-yellow-600">{khieuNaiData?.dangXuLyTrongHan ?? '---'}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-md uppercase text-gray-700">Trễ hạn</div>
          <div className="text-xl font-bold text-red-600">{khieuNaiData?.dangXuLyQuaHan ?? '---'}</div>
        </div>
      </div>
      <div className="text-base text-gray-900 mb-2">Đã xử lý: <span className="text-2xl font-bold ml-2">{khieuNaiData?.daXuLy ?? '---'}</span></div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 mb-3">
        <div className="flex-1 text-center border-r border-gray-200">
          <div className="text-md uppercase text-gray-700">Đúng hạn</div>
          <div className="text-xl font-bold text-green-600">{khieuNaiData?.daXuLyDungHan ?? '---'}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-md uppercase text-gray-700">Quá hạn</div>
          <div className="text-xl font-bold text-red-600">{khieuNaiData?.daXuLyQuaHan ?? '---'}</div>
        </div>
      </div>
    </div>
  )

  const renderMoiTruongOverview = () => (
    <>
      <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
        <div className="text-gray-600">Hộ dân dùng nước sạch</div>
        <div className="text-4xl text-blue-800 font-bold">
          {moiTruongData?.textHoDanDungNuocSach}
          <span className="text-xl ml-2 text-blue-900">hộ dân</span>
        </div>
        <div className="text-base">
          chỉ tiêu đạt {moiTruongData?.tyLeHoDanDungNuocSach}%
        </div>
      </div>
      <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
        <div className="text-gray-600">Thu gom chất thải y tế</div>
        <div className="text-4xl text-blue-800 font-bold">
          {moiTruongData?.textCoSoKiemTraMoiTruong}
          <span className="text-xl ml-2 text-blue-900"></span>
        </div>
        <div className="text-base">
          chỉ tiêu đạt {moiTruongData?.tyLeCoSoKiemTraMoiTruong}%
        </div>
      </div>
      <div className="col-span-1 md:col-span-2 card p-6 flex flex-col gap-2">
        <div className="text-gray-600">Thu gom chất thải rắn</div>
        <div className="text-4xl text-blue-800 font-bold">
          {moiTruongData?.textRacThaiThuGom}
          <span className="text-xl ml-2 text-blue-900"></span>
        </div>
        <div className="text-base">
          chỉ tiêu đạt {moiTruongData?.tyLeRacThaiThuGom}%
        </div>
      </div>
    </>
  )

  const renderMoiTruongChart = () => (
    <div className="col-span-2 md:col-span-6 card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="solar:chart-2-bold" width="1.5rem" height="1.5rem" className="text-blue-800/85" />
        <div className="text-lg font-bold text-gray-900">Chỉ tiêu môi trường</div>
      </div>
      <div className="col-span-1 md:col-span-3 h-100">
        {moiTruongOption != null && <ReactECharts option={moiTruongOption ?? { series: [] }} opts={{ renderer: "canvas" }} style={{ height: "100%", width: "100%" }} />}
      </div>
    </div>
  )

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-16 md:mb-0">
      {renderOverview()}
      {renderThuNganSach()}
      {renderDauTuCong()}
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderPhanAnhKienNghi()}
        {renderChuyenDoiSo()}
      </div>
      <div className="col-span-2 md:col-span-3 flex flex-col gap-4">
        {renderKhieuNai()}
        {renderHocTap()}
      </div>
      {renderMoiTruongOverview()}
      {renderMoiTruongChart()}
    </div>
  );
}