import { useState } from "react";

export default function useAdminPhanQuyen() {
  const [selectedGroup, setSelectedGroup] = useState("Cấp 1");
  const [searchUnassigned, setSearchUnassigned] = useState("");
  const [searchAssigned, setSearchAssigned] = useState("");

  const [unassignedRoles, setUnassignedRoles] = useState(MOCK_UNASSIGNED);
  const [assignedRoles, setAssignedRoles] = useState(MOCK_ASSIGNED);

  const handleAssign = (role: RoleItem) => {
    setUnassignedRoles((prev) => prev.filter((r) => r.id !== role.id));
    setAssignedRoles((prev) => [...prev, role].sort((a, b) => a.id - b.id));
  };

  const handleUnassign = (role: RoleItem) => {
    setAssignedRoles((prev) => prev.filter((r) => r.id !== role.id));
    setUnassignedRoles((prev) => [...prev, role].sort((a, b) => a.id - b.id));
  };

  const filteredUnassigned = unassignedRoles.filter((r) => r.name.toLowerCase().includes(searchUnassigned.toLowerCase()));
  const filteredAssigned = assignedRoles.filter((r) => r.name.toLowerCase().includes(searchAssigned.toLowerCase()));

  return {
    selectedGroup,
    setSelectedGroup,
    searchUnassigned,
    setSearchUnassigned,
    searchAssigned,
    setSearchAssigned,
    unassignedRoles: filteredUnassigned,
    assignedRoles: filteredAssigned,
    handleAssign,
    handleUnassign,
  };
}

export interface RoleItem {
  id: number;
  name: string;
  isParent: boolean;
  level: number;
}

export interface RoleTableProps {
  title: string;
  data: RoleItem[];
  searchValue: string;
  onSearchChange: (val: string) => void;
  actionLabel: string;
  actionColorClass: string;
  onActionClick: (item: RoleItem) => void;
}

const MOCK_UNASSIGNED: RoleItem[] = [
  { id: 1, name: "Tên trang", isParent: true, level: 0 },
  { id: 2, name: "Nút của trang _ Thêm mới", isParent: false, level: 1 },
  { id: 3, name: "Nút của trang _ Xóa", isParent: false, level: 1 },
  { id: 4, name: "Nút của trang _ Cập nhật", isParent: false, level: 1 },
  { id: 5, name: "Nhóm người dùng", isParent: true, level: 0 },
  { id: 6, name: "Người dùng", isParent: true, level: 0 },
  { id: 7, name: "Phân quyền", isParent: true, level: 0 },
  { id: 8, name: "Thêm đơn vị", isParent: true, level: 0 },
  { id: 9, name: "Kho tài liệu riêng", isParent: true, level: 0 },
  { id: 10, name: "Mạng xã hội đăng bài", isParent: true, level: 0 },
  { id: 11, name: "Thông tin cá nhân", isParent: true, level: 0 },
];

const MOCK_ASSIGNED: RoleItem[] = [
  { id: 12, name: "Tên trang", isParent: true, level: 0 },
  { id: 13, name: "Cấu hình", isParent: true, level: 0 },
  { id: 14, name: "Nút chức năng", isParent: true, level: 0 },
  { id: 15, name: "Quản lý trang", isParent: true, level: 0 },
  { id: 16, name: "Nhóm người dùng", isParent: true, level: 0 },
  { id: 17, name: "Người dùng", isParent: true, level: 0 },
  { id: 18, name: "Phân quyền", isParent: true, level: 0 },
  { id: 19, name: "Thêm đơn vị", isParent: true, level: 0 },
  { id: 20, name: "Kho tài liệu riêng", isParent: true, level: 0 },
  { id: 21, name: "Mạng xã hội đăng bài", isParent: true, level: 0 },
  { id: 22, name: "Thông tin cá nhân", isParent: true, level: 0 },
];
