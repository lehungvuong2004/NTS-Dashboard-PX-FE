import { useHoiDongNhanDan } from "./useHook";
import { Icon } from "@iconify/react";

export default function HoiDongNhanDan() {
  const { data } = useHoiDongNhanDan();

  return (
    <div className="px-4 md:px-8 py-4 md:py-6 mb-16 md:mb-0 grid grid-cols-12 gap-4">
      <div className="col-span-12">
        <h2 className="text-3xl font-bold text-slate-800">Hội đồng nhân dân</h2>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span>Nhiệm kỳ 2026-2031</span>
          <span className="text-slate-300">-</span>
          <span>Đã tổ chức {data.length} kỳ họp</span>
        </div>
      </div>

      {data.map((session) => (
        <div key={session.name} className="col-span-12 lg:col-span-6 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="px-8 py-4 text-white font-bold text-2xl" style={{ backgroundColor: session.color }}>
            {session.name}
          </div>
          <div className="flex flex-col px-4 py-4">
            {session.list.map((item: { icon: string; value: string }, index: number) => (
              <div key={item.value} className="flex items-start gap-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex shrink-0 flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: `color-mix(in srgb, ${session.color} 10%, white)` }}>
                    <Icon icon={item.icon} width="1.25rem" height="1.25rem" style={{ color: `color-mix(in srgb, ${session.color} 80%, white)` }} />
                  </div>
                  {index < session.list.length - 1 && <div className="h-8 w-[2px]" style={{ backgroundColor: `color-mix(in srgb, ${session.color} 10%, white)` }}/>}
                </div>
                <span className="pt-3 text-base text-slate-700 leading-relaxed">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}