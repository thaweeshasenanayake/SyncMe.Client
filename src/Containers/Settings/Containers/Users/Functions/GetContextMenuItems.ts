import { CONTEXT_MENU_EVENTS } from "Common/Constants";
import { GenerateContextMenuItems } from "Common/Functions";
import { IContextMenuItem } from "Common/Interfaces";

export const getContextMenuItems = (
  handleContextMenuItemClick: (event: CONTEXT_MENU_EVENTS) => void,
  disabledItSelf: boolean
): IContextMenuItem[] => {
  const menuItems = [{ event: CONTEXT_MENU_EVENTS.EDIT }, { event: CONTEXT_MENU_EVENTS.DELETE }];

  const authorizedItems = menuItems.map((item) => item.event);

  return GenerateContextMenuItems(authorizedItems).map((item) => ({
    ...item,
    onClick: () => handleContextMenuItemClick(item.event),
    disabled: disabledItSelf,
  }));
};
