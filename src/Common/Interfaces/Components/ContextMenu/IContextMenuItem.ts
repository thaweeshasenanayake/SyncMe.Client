import { CONTEXT_MENU_EVENTS } from "Common/Constants";

export interface IContextMenuItem {
  event: CONTEXT_MENU_EVENTS;
  icon?: React.ReactNode;
  hasDivider?: boolean;
  disabled?: boolean;
  errorColor?: boolean;
  successColor?: boolean;
  onClick?: () => void;
}
