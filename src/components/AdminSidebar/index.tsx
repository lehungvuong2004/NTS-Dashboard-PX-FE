import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useSidebar } from "../../features/generral/generralHooks";

type MenuItemLeaf = {
  id: string;
  name: string;
  path: string;
};

type MenuItemWithChildren = {
  id: string;
  name: string;
  children: MenuItemLeaf[];
};

type MenuItem = MenuItemLeaf | MenuItemWithChildren;

function isItemWithChildren(item: MenuItem): item is MenuItemWithChildren {
  return "children" in item;
}

const menuItems: MenuItem[] = [
  { id: "0", name: "Quản lý dữ liệu Công tác Đảng", path: "/admin/quan-ly-du-lieu-cong-tac-dang" },
  { id: "1", name: "Quản lý dữ liệu Kinh tế xã hội", path: "/admin/quan-ly-du-lieu-kinh-te-xa-hoi" },
  { id: "2", name: "Quản lý dữ liệu Công tác chính quyền", path: "/admin/quan-ly-du-lieu-cong-tac-chinh-quyen" },
  {
    id: "3",
    name: "Hệ thống",
    children: [
      { id: "3_0", name: "Quản lý tài khoản", path: "/admin/quan-ly-tai-khoan" },
      { id: "3_1", name: "Phân quyền", path: "/admin/phan-quyen" },
    ],
  },
];

export default function AdminSidebar() {
  const location = useLocation();
  const { isSidebarExpand, openSidebar, closeSidebar } = useSidebar();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  // Tự mở parent khi path trùng với child
  useEffect(() => {
    for (const item of menuItems) {
      if (isItemWithChildren(item)) {
        const hasActiveChild = item.children.some((c) => c.path === location.pathname);
        if (hasActiveChild) {
          setExpandedIds((prev) => new Set(prev).add(item.id));
        }
      }
    }
  }, [location.pathname]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <aside className={`flex h-screen shrink-0 flex-col border-r border-gray-200 bg-white ${isSidebarExpand ? "w-fit" : "w-16"}`}>
      <div className={`flex items-center ${isSidebarExpand ? "justify-between pl-4 pr-2 gap-16 py-4" : "justify-center py-2.5"}`}>
        {isSidebarExpand && (
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <img src="/logo.png" alt="logo" className="h-12 w-12 shrink-0" />
            <div className="min-w-0 leading-none text-gray-700">
              <span className="text-sm">ỦY BAN NHÂN DÂN</span>
              <br />
              <span className="whitespace-nowrap text-xl font-bold">Phường Bình Hưng Hòa</span>
              {/* <span className="whitespace-nowrap text-xl font-bold">Phường Văn Miếu - Quốc Tử Giám</span> */}
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => (isSidebarExpand ? closeSidebar() : openSidebar())}
          className="rounded p-2 text-gray-500 hover:bg-gray-100"
        >
          {isSidebarExpand
          ? <Icon icon="mdi:menu-open" width="2rem" height="2rem" />
          : <Icon icon="mdi:menu" width="1.5rem" height="1.5rem" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {menuItems.map((item) => {
          if (isItemWithChildren(item)) {
            const isExpanded = expandedIds.has(item.id);
            return (
              <div key={item.id} className="px-2">
                <button
                  type="button"
                  onClick={() => (isSidebarExpand ? toggleExpand(item.id) : openSidebar())}
                  className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left font-medium text-gray-700 hover:bg-gray-100"
                >
                  <span className={`min-w-0 truncate ${isSidebarExpand ? "" : "hidden"}`}>{item.name}</span>
                  {isSidebarExpand
                  ? <Icon icon={isExpanded ? "mdi:chevron-up" : "mdi:chevron-down"} width="1.25rem" height="1.25rem" className="text-gray-500" />
                  : <Icon icon="mdi:folder-outline" width="1.25rem" height="1.25rem" className="text-gray-500 shrink-0" />}
                </button>
                {isSidebarExpand && isExpanded && (
                  <div className="ml-3 mt-1 space-y-0.5 border-l border-gray-200 pl-3">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.id}
                        to={child.path}
                className={({ isActive }) =>
                  `block min-w-0 truncate rounded px-3 py-2 ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`
                }
                      >
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div key={item.id} className="px-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex min-w-0 items-center rounded-lg px-3 py-2.5 ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  } ${!isSidebarExpand ? "justify-center" : ""}`
                }
              >
                {!isSidebarExpand ? (
                  <Icon icon="mdi:file-document-outline" width="1.25rem" height="1.25rem" className="shrink-0" />
                ) : (
                  <span className="min-w-0 truncate">{item.name}</span>
                )}
              </NavLink>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
