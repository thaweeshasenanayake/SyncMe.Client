export interface IColumn<T> {
  id: keyof T | string;
  orderBy: keyof T | string;
  render: (row: T, colIndex: number, rowIndex?: number) => React.ReactNode;
  label: string | React.ReactNode;
  align: "center" | "inherit" | "justify" | "left" | "right" | undefined;
  padding: "checkbox" | "none" | "normal";
  width?: string;
  disableSort?: boolean;
  tooltip?: string;
  className?: string;
}
