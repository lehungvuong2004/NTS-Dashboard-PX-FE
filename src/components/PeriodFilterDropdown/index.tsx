import { Icon } from "@iconify/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EDashboardKyDuLieu } from "../../enums";
import { useDataPeriodAction, useDataPeriodSelector } from "../../features/generral/generralHooks";

export type TimeFilterValue = {
  periodType: EDashboardKyDuLieu;
  year: number;
  quarter: number;
  month: number;
};

const getDefaultFilter = (): TimeFilterValue => ({
  periodType: EDashboardKyDuLieu.NAM,
  year: new Date().getFullYear(),
  quarter: 1,
  month: 1,
});

const parseDataPeriodToFilter = (dataPeriod: { type: number; time: string }): TimeFilterValue => {
  const defaultFilter = getDefaultFilter();

  if (!dataPeriod?.time) return defaultFilter;

  switch (dataPeriod.type) {
    case EDashboardKyDuLieu.NAM: {
      const year = Number(dataPeriod.time);
      return {
        periodType: EDashboardKyDuLieu.NAM,
        year: Number.isNaN(year) ? defaultFilter.year : year,
        quarter: 1,
        month: 1,
      };
    }

    case EDashboardKyDuLieu.QUY: {
      // format: "02/2025" hoặc "2/2025"
      const [quarterStr, yearStr] = dataPeriod.time.split("/");
      const quarter = Number(quarterStr);
      const year = Number(yearStr);

      return {
        periodType: EDashboardKyDuLieu.QUY,
        year: Number.isNaN(year) ? defaultFilter.year : year,
        quarter: Number.isNaN(quarter) ? 1 : quarter,
        month: 1,
      };
    }

    case EDashboardKyDuLieu.THANG: {
      // format: "01/2024" hoặc "1/2024"
      const [monthStr, yearStr] = dataPeriod.time.split("/");
      const month = Number(monthStr);
      const year = Number(yearStr);

      return {
        periodType: EDashboardKyDuLieu.THANG,
        year: Number.isNaN(year) ? defaultFilter.year : year,
        quarter: 1,
        month: Number.isNaN(month) ? 1 : month,
      };
    }

    default:
      return defaultFilter;
  }
};

const buildDataPeriodFromFilter = (filter: TimeFilterValue): { type: number; time: string } => {
  switch (filter.periodType) {
    case EDashboardKyDuLieu.NAM: return { type: EDashboardKyDuLieu.NAM, time: `${filter.year}` };
    case EDashboardKyDuLieu.QUY: return { type: EDashboardKyDuLieu.QUY, time: `${String(filter.quarter).padStart(2, "0")}/${filter.year}` };
    case EDashboardKyDuLieu.THANG: return { type: EDashboardKyDuLieu.THANG, time: `${String(filter.month).padStart(2, "0")}/${filter.year}` };
    default: return { type: EDashboardKyDuLieu.NAM, time: `${filter.year}` };
  }
};

export default function PeriodFilterDropdown() {
  const dataPeriod = useDataPeriodSelector();
  const { setDataPeriod } = useDataPeriodAction();

  const appliedFilter = useMemo<TimeFilterValue>(() => {
    return parseDataPeriodToFilter(dataPeriod);
  }, [dataPeriod]);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftFilter, setDraftFilter] = useState<TimeFilterValue>(appliedFilter);
  const filterRef = useRef<HTMLSpanElement | null>(null);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 8 }, (_, index) => currentYear - 4 + index);
  }, []);

  const filterLabel = useMemo(() => {
    if (appliedFilter.periodType === EDashboardKyDuLieu.QUY) return `Quý ${appliedFilter.quarter}/${appliedFilter.year}`;
    if (appliedFilter.periodType === EDashboardKyDuLieu.THANG) return `Tháng ${appliedFilter.month}/${appliedFilter.year}`;
    return `Năm ${appliedFilter.year}`;
  }, [appliedFilter]);

  const openFilter = () => {
    setDraftFilter(appliedFilter);
    setIsFilterOpen(true);
  };

  const closeFilter = () => {
    setDraftFilter(appliedFilter);
    setIsFilterOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!filterRef.current) return;
      if (!filterRef.current.contains(event.target as Node)) {
        closeFilter();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [appliedFilter]);

  useEffect(() => {
    setDraftFilter(appliedFilter);
  }, [appliedFilter]);

  return (
    <span ref={filterRef} className="relative inline-flex items-center gap-1 w-fit">
      <button
        type="button"
        className="inline-flex items-center gap-1 text-lg cursor-pointer hover:underline"
        onClick={() => {
          if (isFilterOpen) {
            closeFilter();
            return;
          }
          openFilter();
        }}
      >
        {filterLabel}
        <Icon icon="mdi:chevron-down" width="1.5rem" />
      </button>

      {isFilterOpen && (
        <div className="absolute top-full left-0 z-50 p-4 mt-2 space-y-3 bg-white border border-slate-200 shadow-lg w-72 rounded-xl">
          <div>
            <label className="block mb-1 text-base text-slate-600">Loại thời gian</label>
            <select
              value={draftFilter.periodType}
              onChange={(event) => {
                const next = Number(event.target.value) as EDashboardKyDuLieu;
                setDraftFilter((prev) => ({ ...prev, periodType: next }));
              }}
              className="w-full px-3 py-2 text-base border rounded-lg border-slate-300"
            >
              <option value={EDashboardKyDuLieu.NAM}>Năm</option>
              <option value={EDashboardKyDuLieu.QUY}>Quý</option>
              <option value={EDashboardKyDuLieu.THANG}>Tháng</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-base text-slate-600">Năm</label>
            <select
              value={draftFilter.year}
              onChange={(event) => {
                const next = Number(event.target.value);
                setDraftFilter((prev) => ({ ...prev, year: next }));
              }}
              className="w-full px-3 py-2 text-base border rounded-lg border-slate-300"
            >
              {years.map((yearOption) => (
                <option key={yearOption} value={yearOption}>
                  {yearOption}
                </option>
              ))}
            </select>
          </div>

          {draftFilter.periodType === EDashboardKyDuLieu.QUY && (
            <div>
              <label className="block mb-1 text-base text-slate-600">Quý</label>
              <select
                value={draftFilter.quarter}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setDraftFilter((prev) => ({ ...prev, quarter: next }));
                }}
                className="w-full px-3 py-2 text-base border rounded-lg border-slate-300"
              >
                {[1, 2, 3, 4].map((quarterOption) => (
                  <option key={quarterOption} value={quarterOption}>
                    Quý {quarterOption}
                  </option>
                ))}
              </select>
            </div>
          )}

          {draftFilter.periodType === EDashboardKyDuLieu.THANG && (
            <div>
              <label className="block mb-1 text-base text-slate-600">Tháng</label>
              <select
                value={draftFilter.month}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setDraftFilter((prev) => ({ ...prev, month: next }));
                }}
                className="w-full px-3 py-2 text-base border rounded-lg border-slate-300"
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map((monthOption) => (
                  <option key={monthOption} value={monthOption}>
                    Tháng {monthOption}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              className="px-3 py-1.5 text-base text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
              onClick={() => {
                setDataPeriod(buildDataPeriodFromFilter(draftFilter));
                setIsFilterOpen(false);
              }}
            >
              Áp dụng
            </button>
          </div>
        </div>
      )}
    </span>
  );
}