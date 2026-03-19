import React, { useEffect, useState } from "react";
import type { Pagination } from "../../types/tableData";
import { Icon } from "@iconify/react";

export default function AdminPaginatedTable({ list, pagination, onPageChange, maxHeight, headerElement: headerElement, bodyElement }: {
  list: any[],
  pagination: Pagination,
  onPageChange: (page: number) => void,
  maxHeight: string,
  headerElement: React.ReactNode,
  bodyElement: (item: any) => React.ReactNode,
}) {

  const [maxHeightClass, setMaxHeightClass] = useState("max-h-[calc(100vh-15rem)]");
  
  useEffect(() => {
    setMaxHeightClass(maxHeight ? `max-h-[${maxHeight}]` : "max-h-[calc(100vh-46rem)]");
  }, [maxHeight])
  
  const handlePageChange = (page: number) => onPageChange(page);

  return (
    <>
      <div className={`overflow-y-auto ${maxHeightClass}`}>
        <table className="w-full text-base">
          <thead className="sticky top-0 z-10 bg-white text-base font-bold text-gray-600 border-b border-gray-200 pb-2">
            {headerElement}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {list.map((item) => bodyElement(item))}
          </tbody>
        </table>
      </div>

      {(!list || list.length === 0) && (
        <div className="py-12 text-center text-gray-500">Không có dữ liệu</div>
      )}

      {pagination.countPages > 1 && (
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-base text-gray-600">
            {(pagination.pageNumber - 1) * 10 + 1} - {Math.min(pagination.pageNumber * 10, pagination.countItems)} / {pagination.countItems}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => handlePageChange(pagination.pageNumber - 1)}
              disabled={pagination.pageNumber <= 1}
              className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              <Icon icon="mdi:chevron-left" width="1.25rem" height="1.25rem" />
            </button>
            {Array.from({ length: pagination.countPages }, (_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`min-w-8 px-4 py-2 rounded-xl text-base ${
                  pagination.pageNumber === i + 1 ? "bg-blue-600 text-white" : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(pagination.pageNumber + 1)}
              disabled={pagination.pageNumber >= pagination.countPages}
              className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              <Icon icon="mdi:chevron-right" width="1.25rem" height="1.25rem" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
