import { SNACKBAR_SEVERITY, UI_ELEMENTS } from "Common/Constants";

export interface IUIElementState<T, E = unknown> {
  anchorEl: HTMLElement | HTMLButtonElement | null;
  activeElement: UI_ELEMENTS | null;
  dataRow: T | null;
  snackbarSeverity?: SNACKBAR_SEVERITY;
  snackbarMessage?: string;
  itemsHandler?: E;
}
