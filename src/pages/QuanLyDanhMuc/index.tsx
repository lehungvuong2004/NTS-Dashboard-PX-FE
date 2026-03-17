import { Icon } from "@iconify/react";
import { useQuanLyDanhMuc } from "./useQuanLyDanhMuc";

export default function QuanLyDanhMuc() {
  const {
    data,
    paginatedData,
    filterOptions,
    setFilterOptions,
    handleSearch,
    handlePageChange,
    handleToggleHienThi,
  } = useQuanLyDanhMuc();

  return (
    <div className="p-4 h-full flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm danh mục..."
          value={filterOptions.keyword}
          onChange={(e) => setFilterOptions({ ...filterOptions, keyword: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 min-w-10 px-4 py-3 bg-white border border-gray-200 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <button
          type="button"
          onClick={() => handleSearch()}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-base font-medium rounded-lg hover:bg-blue-700"
        >
          <Icon icon="mdi:magnify" width="1.25rem" height="1.25rem" />
          Tìm kiếm
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 pt-2">
        <div className="overflow-y-auto max-h-[calc(100vh-15rem)]">
          <table className="w-full text-base">
            <thead className="sticky top-0 z-10 bg-white text-base font-bold text-gray-600 border-b border-gray-200 pb-2">
              <tr>
                <th className="px-4 py-3 text-center w-20">STT</th>
                <th className="px-4 py-3 text-left">Danh mục</th>
                <th className="px-4 py-3 text-center w-28">Hiển thị</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item: any) => (
                <tr key={item.id} className="hover:bg-gray-100">
                  <td className="px-4 py-3 text-center text-gray-600">{item.index}</td>
                  <td className="px-4 py-3 font-normal text-gray-900">{item.ten}</td>
                  <td className="px-4 py-3 text-center">
                    {item.ma === 'tong_quan'
                      ? <input
                        type="checkbox"
                        checked={true}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        disabled={true}
                      />
                      : <input
                        type="checkbox"
                        checked={item.isHienThi}
                        onChange={() => handleToggleHienThi(item.id)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {(!data || data.length === 0) && (
          <div className="py-12 text-center text-gray-500">Không có dữ liệu</div>
        )}

        {paginatedData.countPages > 0 && (
          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-base text-gray-600">
              {(paginatedData.pageNumber - 1) * 10 + 1} - {Math.min(paginatedData.pageNumber * 10, paginatedData.countItems)} / {paginatedData.countItems}
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => handlePageChange(paginatedData.pageNumber - 1)}
                disabled={paginatedData.pageNumber <= 1}
                className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                <Icon icon="mdi:chevron-left" width="1.25rem" height="1.25rem" />
              </button>
              {Array.from({ length: paginatedData.countPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`min-w-8 px-2 py-1 rounded-lg text-base ${
                    paginatedData.pageNumber === i + 1 ? "bg-blue-600 text-white" : "hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(paginatedData.pageNumber + 1)}
                disabled={paginatedData.pageNumber >= paginatedData.countPages}
                className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                <Icon icon="mdi:chevron-right" width="1.25rem" height="1.25rem" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}