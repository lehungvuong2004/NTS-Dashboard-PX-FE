import ReactECharts from "echarts-for-react";
import { Icon } from "@iconify/react";
import { useVanHoaXaHoi } from "./useHook";

const BAR_H = "2.5rem";
export default function VanHoaXaHoi() {
  const { danSoData, yTeData, giaoDucData } = useVanHoaXaHoi();

  const renderDanSo = () => (
    <div className="bg-white rounded-xl border border-gray-100 p-6 h-full shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Icon icon="solar:users-group-rounded-bold" className="text-blue-600" width="2rem" height="2rem" />
        <span className="font-bold text-xl text-slate-800">Dân số, lao động</span>
      </div>

      <h3 className="text-lg font-bold text-slate-700 mb-4">Dân số</h3>

      {/* Dòng: Dân số trên địa bàn */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48 leading-tight">Dân số trên địa bàn</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {danSoData?.danSoTrenDiaBan?.option && <ReactECharts option={danSoData.danSoTrenDiaBan.option} style={{ height: "100%" }} opts={{ renderer: "svg" }} />}
          </div>
          <div className=" flex text-sm font-bold text-slate-700 w-24 text-right">
            {" "}
            {danSoData?.danSoTrenDiaBan?.hienTai} / {danSoData?.danSoTrenDiaBan?.dinhMuc}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48 leading-tight">Tỷ lệ tăng dân số tự nhiên</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {danSoData?.tyLeTangDanSoTuNhien?.option && <ReactECharts option={danSoData.tyLeTangDanSoTuNhien.option} style={{ height: "100%" }} opts={{ renderer: "svg" }} />}
          </div>
          <div className="text-sm font-bold text-slate-700 w-24 text-right">
            {danSoData?.tyLeTangDanSoTuNhien?.hienTai} / {danSoData?.tyLeTangDanSoTuNhien?.dinhMuc}
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-300 my-6" />

      <h3 className="text-xl font-bold text-slate-700 mb-4">Lao động</h3>

      {[
        { label: "Tỷ lệ lao động đã qua đào tạo", key: "tyLeLaoDongDaQuaDaoTao", val: "100/100" },
        { label: "Tỷ lệ người lao động tham gia BHXH so với lực lượng lao động trong độ tuổi lao động  ", key: "tyLeThamGiaBHXH", val: "23,23/35,98" },
        { label: "Tỷ lệ người lao động tham gia BHTN so với lực lượng lao động trong độ tuổi lao động", key: "tyLeThamGiaBHTN", val: "22,30/34,27" },
      ].map((item) => (
        <div key={item.key} className="flex items-center gap-4 mb-4 w-full">
          <div className="text-base font-medium text-slate-500 w-32 md:w-48 leading-tight">{item.label}</div>
          <div className="flex-1 flex items-center gap-3">
            <div className="flex-1" style={{ height: BAR_H }}>
              {danSoData?.[item.key]?.option && <ReactECharts option={danSoData[item.key].option} style={{ height: "100%" }} opts={{ renderer: "svg" }} />}
            </div>
            <div className="text-sm font-bold text-slate-700 w-24 text-right">{item.val}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderYte = () => (
    <div className="bg-white rounded-xl  shadow-sm border border-gray-100 p-6  h-full ">
      <div className="flex items-center gap-3 mb-6">
        <Icon icon="solar:heart-pulse-bold" className="text-blue-600" width="2rem" height="2rem" />
        <span className="font-bold text-xl text-slate-800">Y tế</span>
      </div>
      <h3 className="text-lg font-bold text-slate-700 mb-4">Tỷ lệ trẻ dưới 5 tuổi suy dinh dưỡng</h3>

      {/* Cân nặng */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Cân nặng theo tuổi</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.canNangTheoTuoi?.option && <ReactECharts option={yTeData.canNangTheoTuoi.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.canNangTheoTuoi?.hienTai}/{yTeData?.canNangTheoTuoi?.dinhMuc}
          </div>
        </div>
      </div>

      {/* Chiều cao */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Chiều cao theo tuổi</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.chieuCaoTheoTuoi?.option && <ReactECharts option={yTeData.chieuCaoTheoTuoi.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.chieuCaoTheoTuoi?.hienTai}/{yTeData?.chieuCaoTheoTuoi?.dinhMuc}
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-gray-300 my-6" />

      {/* Tiêu chí quốc gia */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Tỷ lệ xã đạt tiêu chí quốc gia về y tế</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.tietchiQuocGiaYTe?.option && <ReactECharts option={yTeData.tietchiQuocGiaYTe.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.tietchiQuocGiaYTe?.hienTai}/{yTeData?.tietchiQuocGiaYTe?.dinhMuc}
          </div>
        </div>
      </div>

      {/* BHYT */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Tỷ lệ người dân tham gia BHYT</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.thamGiaBHYT?.option && <ReactECharts option={yTeData.thamGiaBHYT.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.thamGiaBHYT?.hienTai}/{yTeData?.thamGiaBHYT?.dinhMuc}
          </div>
        </div>
      </div>

      {/* Hồ sơ sức khỏe */}
      <div className="flex items-center gap-4 mb-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Tỷ lệ dân số được quản lý bằng hồ sơ sức khỏe điện tử</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.hoSoSucKhoe?.option && <ReactECharts option={yTeData.hoSoSucKhoe.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.hoSoSucKhoe?.hienTai}/{yTeData?.hoSoSucKhoe?.dinhMuc}
          </div>
        </div>
      </div>

      {/* Hiến máu */}
      <div className="flex items-center gap-4 w-full">
        <div className="text-base font-medium text-slate-500 w-32 md:w-48">Huy động hiến máu nhân đạo</div>
        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1" style={{ height: BAR_H }}>
            {yTeData?.hienMau?.option && <ReactECharts option={yTeData.hienMau.option} style={{ height: "100%" }} />}
          </div>
          <div className="text-sm font-bold w-24 text-right">
            {yTeData?.hienMau?.hienTai}/{yTeData?.hienMau?.dinhMuc}
          </div>
        </div>
      </div>
    </div>
  );
  const renderGiaoDuc = () => (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <Icon icon="solar:notebook-bold" className="text-blue-600" width="2rem" height="2rem" />
        <span className="font-bold text-lg text-slate-800">Giáo dục đào tạo</span>
      </div>
      <div className="w-full aspect-[16/7] min-h-[25rem]">
        {giaoDucData?.option && <ReactECharts option={giaoDucData.option} style={{ height: "100%", width: "100%" }} opts={{ renderer: "svg" }} notMerge={true} />}
      </div>
    </div>
  );

  return (
    
    <div className="gap-4 flex flex-col ">
       <div>
        <h1 className="text-3xl font-bold text-slate-800">Văn hóa -xã hội</h1>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">Thứ Hai, 23/03/2026</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">{renderDanSo()}</div>
        <div className="md:col-span-6">{renderYte()}</div>
      </div>
      {renderGiaoDuc()}
    </div>
  );
}
