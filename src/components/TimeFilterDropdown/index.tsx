import { Icon } from "@iconify/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EDashboardKyDuLieu } from "../../enums";

export type TimeFilterValue = {
  periodType: EDashboardKyDuLieu;
  year: number;
  quarter: number;
  month: number;
};

type TimeFilterDropdownProps = {
  initialValue?: Partial<TimeFilterValue>;
  onChange?: (value: TimeFilterValue) => void;
};

const getDefaultFilter = (): TimeFilterValue => ({
  periodType: EDashboardKyDuLieu.NAM,
  year: new Date().getFullYear(),
  quarter: 1,
  month: 1,
});

export default function TimeFilterDropdown({ initialValue, onChange }: TimeFilterDropdownProps) {
  const initialFilter = useMemo<TimeFilterValue>(
    () => ({ ...getDefaultFilter(), ...initialValue }),
    [initialValue],
  );
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [appliedFilter, setAppliedFilter] = useState<TimeFilterValue>(initialFilter);
  const [draftFilter, setDraftFilter] = useState<TimeFilterValue>(initialFilter);
  const filterRef = useRef<HTMLDivElement | null>(null);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 8 }, (_, index) => currentYear - 4 + index);
  }, []);

  const filterLabel = useMemo(() => {
    if (appliedFilter.periodType === EDashboardKyDuLieu.QUY) {
      return `Quý ${appliedFilter.quarter}/${appliedFilter.year}`;
    }
    if (appliedFilter.periodType === EDashboardKyDuLieu.THANG) {
      return `Tháng ${appliedFilter.month}/${appliedFilter.year}`;
    }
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
  }, []);

  useEffect(() => {
    setAppliedFilter(initialFilter);
    setDraftFilter(initialFilter);
  }, [initialFilter]);

  return (
    <span ref={filterRef} className="inline-flex items-center gap-1 relative w-fit">
      <button
        type="button"
        className="inline-flex items-center gap-1 hover:underline cursor-pointer text-lg"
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
        <div className="absolute top-full left-0 mt-2 w-72 z-50 rounded-xl border border-slate-200 bg-white shadow-lg p-4 space-y-3">
          <div>
            <label className="block text-base text-slate-600 mb-1">Loại thời gian</label>
            <select
              value={draftFilter.periodType}
              onChange={(event) => {
                const next = Number(event.target.value) as EDashboardKyDuLieu;
                setDraftFilter((prev) => ({ ...prev, periodType: next }));
              }}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-base"
            >
              <option value={EDashboardKyDuLieu.NAM}>Năm</option>
              <option value={EDashboardKyDuLieu.QUY}>Quý</option>
              <option value={EDashboardKyDuLieu.THANG}>Tháng</option>
            </select>
          </div>
          <div>
            <label className="block text-base text-slate-600 mb-1">Năm</label>
            <select
              value={draftFilter.year}
              onChange={(event) => {
                const next = Number(event.target.value);
                setDraftFilter((prev) => ({ ...prev, year: next }));
              }}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-base"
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
              <label className="block text-base text-slate-600 mb-1">Quý</label>
              <select
                value={draftFilter.quarter}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setDraftFilter((prev) => ({ ...prev, quarter: next }));
                }}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-base"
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
              <label className="block text-base text-slate-600 mb-1">Tháng</label>
              <select
                value={draftFilter.month}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setDraftFilter((prev) => ({ ...prev, month: next }));
                }}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-base"
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map((monthOption) => (
                  <option key={monthOption} value={monthOption}>
                    Tháng {monthOption}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-base transition-colors"
              onClick={() => {
                setAppliedFilter(draftFilter);
                onChange?.(draftFilter);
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
