import { BinOutlined, EditOutlined, UsersOutlined } from "Icons/Icons";
import { CONTEXT_MENU_EVENTS } from "./ContextMenuEvents";
import { IContextMenuItem } from "Common/Interfaces";

export const CONTEXT_MENU_ITEMS: IContextMenuItem[] = [
  {
    event: CONTEXT_MENU_EVENTS.VIEW,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.EDIT,
    icon: <EditOutlined />,
  },
  {
    event: CONTEXT_MENU_EVENTS.DELETE,
    icon: <BinOutlined />,
    hasDivider: true,
    errorColor: true,
  },
  {
    event: CONTEXT_MENU_EVENTS.RESET,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.COPY,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.COPY_URL,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.DOWNLOAD,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.DEACTIVATE,
    icon: null,
    hasDivider: true,
    errorColor: true,
  },
  {
    event: CONTEXT_MENU_EVENTS.ACTIVATE,
    icon: null,
    hasDivider: true,
    successColor: true,
  },
  {
    event: CONTEXT_MENU_EVENTS.DETAILS,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.MANAGE_USERS,
    icon: <UsersOutlined />,
  },
  {
    event: CONTEXT_MENU_EVENTS.VIEW_USERS,
    icon: <UsersOutlined />,
  },
  {
    event: CONTEXT_MENU_EVENTS.REVIEW,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.APPROVE,
    icon: null,
    successColor: true,
  },
  {
    event: CONTEXT_MENU_EVENTS.REJECT,
    icon: null,
    errorColor: true,
  },
  {
    event: CONTEXT_MENU_EVENTS.PROCESS,
    icon: null,
  },
  {
    event: CONTEXT_MENU_EVENTS.AUDIT_HISTORY,
    icon: null,
  },
];
