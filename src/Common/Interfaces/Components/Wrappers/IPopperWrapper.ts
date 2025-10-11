import { PaperOwnProps, PopperProps } from "@mui/material";

export interface IPopperWrapper {
  open: boolean;
  anchorEl: HTMLButtonElement | HTMLElement | null;
  onClose: (event: Event | React.SyntheticEvent) => void;
  children: React.ReactElement;
  paperProps?: PaperOwnProps;
  popperProps?: PopperProps;
  zIndex?: number;
  placement?:
    | "bottom-start"
    | "bottom"
    | "bottom-end"
    | "left-start"
    | "left"
    | "left-end"
    | "right-start"
    | "right"
    | "right-end"
    | "top-start"
    | "top"
    | "top-end";
}
