export interface Template {
  template: string;
  layout: LayoutNode[];
}

export type LayoutNode = | LayoutGrid | LayoutComponent | LayoutMap;

interface LayoutBase {
  id: string;
  type: "grid" | "component" | "google-map";
  span?: number;
}

export interface LayoutGrid extends LayoutBase {
  type: "grid";
  cols: number;
  children: LayoutNode[];
}

export interface LayoutComponent extends LayoutBase {
  type: "component";
  component_id: string;
}

export interface LayoutMap extends LayoutBase {
  type: "google-map";
  map_id: string;
}