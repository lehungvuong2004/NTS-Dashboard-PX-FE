import { Icon } from "@iconify/react";
import { useAdminDanhMuc } from "./useHook";
import type { DanhMucItem } from "../../utils/danhMuc";

function renderCheckbox(
  item: DanhMucItem,
  onToggle: (id: string) => void,
) {
  if (item.ma === "tong_quan") {
    return (
      <input
        type="checkbox"
        checked
        disabled
        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
    );
  }

  return (
    <input
      type="checkbox"
      checked={item.isHienThi}
      onChange={() => onToggle(item.id)}
      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
    />
  );
}

export default function AdminDanhMuc() {
  const {
    data,
    keyword,
    setKeyword,
    expandedIds,
    toggleExpand,
    handleToggleHienThi,
  } = useAdminDanhMuc();

  return (
    <div className="p-4 h-full flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm danh mục..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 min-w-10 px-4 py-3 bg-white border border-gray-200 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
        <button
          type="button"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-base font-medium rounded-lg hover:bg-blue-700"
        >
          <Icon icon="mdi:magnify" width="1.25rem" height="1.25rem" />
          Tìm kiếm
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 pt-2 flex-1 min-h-0">
        <div
          className="overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 15rem)" }}
        >
          <table className="w-full text-base">
            <thead className="sticky top-0 z-10 bg-white text-base font-bold text-gray-600 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-center w-20">STT</th>
                <th className="px-4 py-3 text-left">Danh mục</th>
                <th className="px-4 py-3 text-center w-28">Hiển thị</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item) => {
                const isExpanded = expandedIds.has(item.id);

                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-gray-100 ${item.depth === 0 ? "bg-gray-50/50" : ""}`}
                  >
                    <td className="px-4 py-3 text-center text-gray-600">
                      {item.depth === 0 ? item.index : ""}
                    </td>
                    <td className="px-4 py-3 text-gray-900">
                      <div
                        className={`flex items-center gap-1 ${item.depth === 0 ? "font-semibold" : "font-normal"}`}
                        style={{
                          paddingLeft: `${(item.depth ?? 0) * 1.5}rem`,
                        }}
                      >
                        {item.hasChildren ? (
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            className="shrink-0 p-1 rounded hover:bg-gray-200 text-gray-600"
                            aria-label={isExpanded ? "Thu gọn" : "Mở rộng"}
                          >
                            <Icon
                              icon={
                                isExpanded
                                  ? "mdi:chevron-down"
                                  : "mdi:chevron-right"
                              }
                              width="1.25rem"
                              height="1.25rem"
                            />
                          </button>
                        ) : (
                          <span className="w-7 shrink-0" />
                        )}
                        <span>{item.ten}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {renderCheckbox(item, handleToggleHienThi)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {data.length === 0 && (
          <div className="py-12 text-center text-gray-500">Không có dữ liệu</div>
        )}
      </div>
    </div>
  );
}
