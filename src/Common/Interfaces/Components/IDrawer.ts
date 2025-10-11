import { DRAWER_TYPES } from "Common/Constants";

export interface IDrawer<T = unknown> {
  open: boolean;
  type: DRAWER_TYPES | null;
  dataRow: T | null;
  title: string;
}
