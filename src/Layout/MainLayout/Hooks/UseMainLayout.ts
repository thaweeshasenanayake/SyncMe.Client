import { SNACKBAR_SEVERITY, UI_ELEMENTS } from "Common/Constants";
import { IAuthCodeResponse, IUIElementState } from "Common/Interfaces";
import { useState } from "react";

export const useMainLayout = () => {
  // UI Element State
  const [uiElementState, setUIElementState] = useState<IUIElementState<IUIElementState<IAuthCodeResponse>>>({
    anchorEl: null,
    activeElement: null,
    dataRow: null,
    itemsHandler: false,
  });

  const handleCloseUIElement = () => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: null,
      activeElement: null,
    }));
  };

  // Handle Open Snackbar
  const handleOpenSnackbar = (message: string, isSuccess: boolean) => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: null,
      activeElement: UI_ELEMENTS.SNACKBAR,
      snackbarMessage: message,
      snackbarSeverity: isSuccess ? SNACKBAR_SEVERITY.SUCCESS : SNACKBAR_SEVERITY.ERROR,
    }));
  };

  //  Handle Open Profile Menu
  const handleOpenProfileMenu = (event: React.MouseEvent<HTMLElement>) => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: event.currentTarget,
      activeElement: UI_ELEMENTS.PROFILE_MENU,
    }));
  };

  // Handle Open Notifications
  const handleOpenNotifications = (event: React.MouseEvent<HTMLElement>) => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: event.currentTarget,
      activeElement: UI_ELEMENTS.NOTIFICATIONS,
    }));
  };

  // Close Menu
  const handleCloseMenu = (event: Event | React.SyntheticEvent) => {
    if (uiElementState.anchorEl?.contains(event.target as HTMLElement)) {
      return;
    }
    setUIElementState({
      ...uiElementState,
      activeElement: null,
      anchorEl: null,
    });
  };

  return {
    uiElementState,
    handleCloseUIElement,
    handleOpenSnackbar,
    handleOpenProfileMenu,
    handleOpenNotifications,
    handleCloseMenu,
  };
};
