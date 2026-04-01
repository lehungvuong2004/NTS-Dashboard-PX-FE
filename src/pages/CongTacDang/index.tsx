import React from "react";
import { Icon } from "@iconify/react";
import ReactECharts from "echarts-for-react";
import { useCongTacDang } from "./useHook";
import ProgressBarNumber from "../../components/ProgressBarNumber";
import { roundNumber } from "../../utils";

export default function CongTacDang() {
  const { data, coCauTuoiDangOption, coCauTuoiDangData, maxCoCauTuoiDangValue, nguonPhatTrienOption } = useCongTacDang();

  return (
    <div className="grid grid-cols-2 md:grid-cols-12 gap-4 mb-16 md:mb-0">
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">TỔNG ĐẢNG VIÊN</div>
          <div className="text-2xl font-bold text-gray-900">{data?.tongSoDangVien}</div>
        </div>
        <div className="flex justify-end items-center">
          <Icon icon="lucide:users" width="2.5rem" height="2.5rem" className="text-blue-600 p-2 bg-blue-200 rounded-xl" />
        </div>
      </div>
      <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
        <div>
          <div className="text-base text-gray-500">KẾT NẠP</div>
          <div className="text-2xl font-bold text-gray-900">
            {data?.soLuongDaKetNap}/{data?.chiTieuKetNap} {' '}
            <span className="text-sm text-green-600">+{roundNumber(data?.tyLeDaKetNap, 2)}%</span>
          </div>
        </div>
        <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
          <div>
            <div className="text-base text-gray-500">KẾT NẠP</div>
            <div className="text-2xl font-bold text-gray-900">
              {data?.soLuongDaKetNap}/{data?.chiTieuKetNap} {' '}
              <span className="text-sm text-green-600">+{data?.tyLeDaKetNap}%</span>
            </div>
          </div>
          <div className="flex justify-end items-center">
            <Icon icon="lucide:user-plus" width="2.5rem" height="2.5rem" className="text-green-600 p-2 bg-green-200 rounded-xl" />
          </div>
        </div>
        <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
          <div>
            <div className="text-base text-gray-500">NGUỒN BỒI DƯỠNG</div>
            <div className="text-2xl font-bold text-gray-900">{data?.nguonBoiDuong}</div>
          </div>
          <div className="flex justify-end items-center">
            <Icon icon="lucide:graduation-cap" width="2.5rem" height="2.5rem" className="text-orange-600 p-2 bg-orange-200 rounded-xl" />
          </div>
        </div>
        <div className="col-span-1 md:col-span-3 card p-4 flex justify-between items-center">
          <div>
            <div className="text-base text-gray-500">SỐ LƯỢNG CHI BỘ</div>
            <div className="text-2xl font-bold text-gray-900">{data?.tongSoChiBo}</div>
          </div>
          <div className="flex justify-end items-center">
            <Icon icon="material-symbols:apartment" width="2.5rem" height="2.5rem" className="text-purple-600 p-2 bg-purple-200 rounded-xl" />
          </div>
        </div>
        <div className="col-span-2 md:col-span-6 card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Icon icon="heroicons:arrow-trending-up-solid" width="1.5rem" height="1.5rem" className="text-green-600" />
            <span className="text-base font-bold text-gray-900">Biến động Đảng viên</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-base text-gray-900">
            <div className="rounded-lg bg-emerald-600 p-2.5 flex justify-between items-center">
              <span className="uppercase tracking-wide text-white">TỔNG TĂNG</span>
              <span className="font-bold text-white">+{data?.soLuongDaKetNap}</span>
            </div>
            <div className="rounded-lg bg-red-600/70 p-2.5 flex justify-between items-center">
              <span className="uppercase tracking-wide text-white">TỔNG GIẢM</span>
              <span className="font-bold text-white">-{data?.soLuongGiam}</span>
            </div>
            <div className="col-span-2 flex items-center justify-between p-2.5 bg-blue-50 rounded">
              <span>Đầu kỳ</span>
              <span className="font-bold">{data?.soLuongDauKy}</span>
            </div>
            <div className={`col-span-2 flex items-center justify-between p-2.5 rounded ${data?.soLuongKetNapMoi > 0 ? 'bg-green-50' : 'bg-gray-100'}`}>
              <span className="text-sm">Kết nạp mới</span>
              <span className={`font-bold ${data?.soLuongDaKetNap > 0 ? 'text-green-600' : 'text-gray-600'}`}>+{data?.soLuongDaKetNap}</span>
            </div>
            <div className={`col-span-2 flex items-center justify-between p-2.5 rounded ${data?.soLuongXinRa > 0 ? 'bg-red-50' : 'bg-gray-100'}`}>
              <span className="text-sm">Xin ra Đảng</span>
              <span className={`font-bold ${data?.soLuongXinRa > 0 ? 'text-red-600' : 'text-gray-600'}`}>-{data?.soLuongXinRa}</span>
            </div>
            <div className={`col-span-2 flex items-center justify-between p-2.5 rounded ${data?.soLuongXoaTen > 0 ? 'bg-red-50' : 'bg-gray-100'}`}>
              <span className="text-sm">Xóa tên</span>
              <span className={`font-bold ${data?.soLuongXoaTen > 0 ? 'text-red-600' : 'text-gray-600'}`}>-{data?.soLuongXoaTen}</span>
            </div>
            <div className={`col-span-2 flex items-center justify-between p-2.5 rounded ${data?.soLuongKhaiTru > 0 ? 'bg-red-50' : 'bg-gray-100'}`}>
              <span className="text-sm">Khai trừ</span>
              <span className={`font-bold ${data?.soLuongKhaiTru > 0 ? 'text-red-600' : 'text-gray-600'}`}>-{data?.soLuongKhaiTru}</span>
            </div>
            <div className={`col-span-2 flex items-center justify-between p-2.5 rounded ${data?.soLuongChuyenDen > 0 ? 'bg-green-50' : 'bg-gray-100'}`}>
              <span className="text-sm">Chuyển đến</span>
              <span className={`font-bold ${data?.soLuongChuyenDen > 0 ? 'text-green-600' : 'text-gray-600'}`}>+{data?.soLuongChuyenDen}</span>
            </div>
            <div className="col-span-2 flex items-center justify-between p-2.5 bg-red-50 rounded">
              <span className="text-sm">Chuyển đi</span>
              <span className={`font-bold ${data?.soLuongChuyenDi > 0 ? 'text-red-600' : 'text-gray-600'}`}>-{data?.soLuongChuyenDi}</span>
            </div>
            <div className="col-span-2 flex items-center justify-between p-2.5 bg-blue-50 rounded">
              <span>Cuối kỳ</span>
              <span className="font-bold">{data?.tongSoDangVien}</span>
            </div>
          </div>
        </div>
        <div className="col-span-2 md:col-span-6 card p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 mb-4">
            <Icon icon="solar:folder-with-files-outline" width="1.25rem" height="1.25rem" className="text-blue-600" />
            <h3 className="text-base font-bold text-gray-900">Nguồn phát triển Đảng viên</h3>
          </div>
          <div className="w-full h-120 self-center">
            {nguonPhatTrienOption && <ReactECharts
              option={nguonPhatTrienOption}
              style={{ height: "100%", width: "100%" }}
              opts={{ renderer: "canvas" }}
            />}
          </div>
        </div>
        <div className="col-span-2 md:col-span-8 card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Icon icon="solar:calendar-outline" width="1.5rem" height="1.5rem" className="text-blue-600" />
            <div className="text-base font-bold text-gray-900">Cơ cấu tuổi Đảng</div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center">
            <div className="w-100 h-60 self-center">
              {coCauTuoiDangOption !== null && <ReactECharts
                option={coCauTuoiDangOption}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />}
            </div>
            <div className="grid grid-cols-12 flex-1 items-center md:gap-4 gap-2">
              {
                 coCauTuoiDangData !== null && coCauTuoiDangData?.map((item: any, index: number) => <React.Fragment key={index}>
                 <div key={index + '_name'} className="col-span-3 md:col-span-2">{item.name}</div>
                 <div key={index + '_value'} className="col-span-9 md:col-span-10">
                   <ProgressBarNumber value={item.value} max={maxCoCauTuoiDangValue ?? 0} height={8} color={item.color} valueColor='#FFFFFF' />
                  </div>
                </React.Fragment>)
              }
            </div>
          </div>
        </div>
        <div className="col-span-2 md:col-span-4 card p-4 flex flex-col justify-center items-center gap-2">
          <Icon icon="stash:user-group-light" width="5rem" height="5rem" />
          <div className="text-sm font-bold text-gray-900">TỔNG SỐ ĐẢNG VIÊN</div>
          <div className="text-5xl font-bold text-blue-800">{data?.tongSoDangVien}</div>
          <div className="text-sm text-gray-500">{data?.tyLeTren20Nam}% Đảng viên có tuổi Đảng trên 20 năm</div>
          <div className="text-sm text-gray-500">{data?.tyLeTu10Den20Nam}% Đảng viên có tuổi Đảng từ 10 đến 20 năm</div>
          <div className="text-sm text-gray-500">{data?.tyLeDuoi10Nam}% Đảng viên có tuổi Đảng dưới 10 năm</div>
        </div>
      </div>
    </div>
  );
}