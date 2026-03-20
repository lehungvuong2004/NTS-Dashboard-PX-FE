import { Icon } from "@iconify/react";
import { useAdminDanhMuc } from "./useAdminDanhMuc";
import AdminPaginatedTable from "../../components/AdminPaginatedTable";

export default function AdminDanhMuc() {
  const {
    data,
    paginatedData,
    filterOptions,
    setFilterOptions,
    handleSearch,
    handlePageChange,
    handleToggleHienThi,
  } = useAdminDanhMuc();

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
        <AdminPaginatedTable
          list={data}
          pagination={paginatedData}
          onPageChange={handlePageChange}
          maxHeight="10rem"
          headerElement={
            <tr>
              <th className="px-4 py-3 text-center w-20">STT</th>
              <th className="px-4 py-3 text-left">Danh mục</th>
              <th className="px-4 py-3 text-center w-28">Hiển thị</th>
            </tr>
          }
          bodyElement={(item) => (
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
          )}
        />
      </div>
    </div>
  );
}