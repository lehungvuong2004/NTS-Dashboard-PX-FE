export interface DanhMucItem {
  id: string;
  ma: string;
  ten: string;
  isHienThi: boolean;
  cauHinh: string | null;
  maDonVi?: string;
  stt?: number;
  maCha: string | null;
  index?: number;
  children?: DanhMucItem[];
  depth?: number;
  hasChildren?: boolean;
}

export function collectParentIdsWithChildren(items: DanhMucItem[]): string[] {
  const ids: string[] = [];
  for (const item of items) {
    if (item.children?.length) {
      ids.push(item.id);
      ids.push(...collectParentIdsWithChildren(item.children));
    }
  }
  return ids;
}

export function assignDanhMucIndex(items: DanhMucItem[]): DanhMucItem[] {
  return items.map((item, index) => ({
    ...item,
    index: index + 1,
    children: item.children ?? [],
  }));
}

export function filterDanhMucTree(
  items: DanhMucItem[],
  keyword: string,
): DanhMucItem[] {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return items;

  const result: DanhMucItem[] = [];

  for (const item of items) {
    const filteredChildren = filterDanhMucTree(item.children ?? [], keyword);
    const selfMatch = item.ten.toLowerCase().includes(kw);
    if (selfMatch || filteredChildren.length > 0) {
      result.push({ ...item, children: filteredChildren });
    }
  }

  return result;
}

export function flattenDanhMucTree(
  tree: DanhMucItem[],
  expandedIds: Set<string>,
  depth = 0,
): DanhMucItem[] {
  return tree.flatMap((item) => {
    const hasChildren = (item.children?.length ?? 0) > 0;
    const row: DanhMucItem = { ...item, depth, hasChildren };

    if (!hasChildren || !expandedIds.has(item.id)) {
      return [row];
    }

    return [
      row,
      ...flattenDanhMucTree(item.children ?? [], expandedIds, depth + 1),
    ];
  });
}

export function findDanhMucById(
  items: DanhMucItem[],
  id: string,
): DanhMucItem | undefined {
  for (const item of items) {
    if (item.id === id) return item;
    const found = findDanhMucById(item.children ?? [], id);
    if (found) return found;
  }
}
