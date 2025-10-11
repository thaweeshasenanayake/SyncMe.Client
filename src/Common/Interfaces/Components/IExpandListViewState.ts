export interface IExpandedListViewState<T> {
  open: boolean;
  anchorEl: HTMLButtonElement | HTMLElement | null;
  list: T[];
}
