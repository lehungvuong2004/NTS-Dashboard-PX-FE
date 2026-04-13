import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useSidebarSelector, useSidebarActions } from "../../features/generral/generralHooks";
import { MENU_ITEMS } from "../../constants";
import { getCurrentInfo } from "../../features/generral/generralHooks";
import { getLogoUrl } from "../../utils";

const isItemWithChildren = (item: any) => {
  return "children" in item;
}

export default function AdminSidebar() {
  const location = useLocation();
  const isSidebarExpand = useSidebarSelector();
  const { openSidebar, closeSidebar } = useSidebarActions();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  // Tự mở parent khi path trùng với child
  useEffect(() => {
    for (const item of MENU_ITEMS) {
      if (isItemWithChildren(item)) {
        const hasActiveChild = item.children?.some((c: any) => c.path === location.pathname);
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
            <img src={getLogoUrl()} alt="logo" className="h-12 w-12 shrink-0" />
            <div className="min-w-0 leading-none text-gray-700">
              <span className="text-sm">QUẢN TRỊ</span>
              <br />
              <span className="whitespace-nowrap text-xl font-bold">{getCurrentInfo().tenDonVi}</span>
            </div>
          </div>
        )}
        {isSidebarExpand
        ? <button type="button" onClick={() => closeSidebar()} className="rounded p-2 text-gray-500 cursor-pointer"><Icon icon="mdi:menu-open" width="2rem" height="2rem" /></button>
        : <button type="button" onClick={() => openSidebar()} className="rounded p-3 text-gray-500 cursor-pointer"><Icon icon="mdi:menu" width="2rem" height="2rem" /></button>}
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {MENU_ITEMS.map((item: any) => {
          if (isItemWithChildren(item)) {
            const isExpanded = expandedIds.has(item.id);
            return (
              <div key={item.id} className="px-2">
                <button
                  type="button"
                  onClick={() => (isSidebarExpand ? toggleExpand(item.id) : openSidebar())}
                  className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left font-bold text-gray-700 hover:bg-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <Icon icon={item.icon} width="1.5rem" height="1.5rem" className="text-gray-900 shrink-0" />
                    <span className={`min-w-0 truncate ${isSidebarExpand ? "" : "hidden"}`}>{item.name}</span>
                  </div>
                  {isSidebarExpand && <Icon icon={isExpanded ? "mdi:chevron-down" : "mdi:chevron-right"} width="1.25rem" height="1.25rem" className="text-gray-500" />}
                </button>
                {isSidebarExpand && isExpanded && (
                  <div className="ml-3 mt-1 space-y-0.5 border-l border-gray-200 pl-3">
                    {item.children?.map((child: any) => (
                      <NavLink
                        key={child.id}
                        to={child.path ?? ""}
                        className={({ isActive }) =>
                          `flex items-center gap-2 min-w-0 truncate rounded-lg px-3 py-2 ${
                            isActive
                              ? "bg-blue-50 font-medium text-blue-700"
                              : "text-gray-900 hover:bg-gray-50"
                          }`
                        }
                      >
                        <Icon icon={child.icon} width="1.5rem" height="1.5rem" className="shrink-0" />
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
                to={item.path ?? ""}
                className={({ isActive }) =>
                  `flex min-w-0 items-center rounded-lg px-3 py-2.5 ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  } ${!isSidebarExpand ? "justify-center" : ""}`
                }
              >
                {!isSidebarExpand ? (
                  <Icon icon={item.icon} width="1.5rem" height="1.5rem" className="text-gray-900 shrink-0" />
                ) : (
                  <div className="flex items-center gap-2">
                    <Icon icon={item.icon} width="1.5rem" height="1.5rem" className="text-gray-900 shrink-0" />
                    <span className="min-w-0 truncate">{item.name}</span>
                  </div>
                )}
              </NavLink>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
