export interface Column<T = unknown> {
  key: keyof T | string;
  title: string;
  renderCell?: (value: any, row: T, index: number) => React.ReactNode;
  width?: string | number;
  hidden?: boolean;
  responsive?: boolean;
  sortable?: boolean;
}

export interface TabItem {
  id: string;
  title: string;
  icon?: React.ReactNode;
  count?: number;
}

export interface ExpandableTableProps<T = unknown> {
  data: T[];
  columns: Column<T>[];
  expandable?: boolean;
  expandableContent?: (row: T, index: number) => React.ReactNode;
  expandableColumnTitle?: string;
  tabs?: TabItem[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
  tableClassName?: string;
  headerClassName?: string;
  rowClassName?: string;
  cellClassName?: string;
  expandableRowClassName?: string;
  expandableCellClassName?: string;
  loading?: boolean;
  emptyMessage?: string;
  stickyHeader?: boolean;
  maxHeight?: string;
  onRowClick?: (row: T, index: number) => void;
  rowKey?: keyof T | ((row: T, index: number) => string | number);
  responsiveBreakpoint?: "sm" | "md" | "lg";
  expandIcon?: React.ReactNode;
  collapseIcon?: React.ReactNode;
  dir?: "ltr" | "rtl";
}

export interface RebarRow {
  values: string[];
  price: string;
  priceWithCommission: string;
  priceVolatility: number;
  chart: string;
  lastUpdate: string;
  rowId: string;
}

export interface RebarTable {
  tableId: string;
  title: string;
  avatar: string;
  lastUpdate: string;
  frontEndUrl: string;
  cols: string[];
  rows: RebarRow[];
}
