import {
  APP_DEFAULTS,
  CONTEXT_MENU_EVENTS,
  DIALOG_EVENT,
  DRAWER_TYPES,
  SNACKBAR_SEVERITY,
  UI_ELEMENTS,
} from "Common/Constants";
import { useAuthorization } from "Common/Hooks";
import { IActivity, IDrawer, IGetActivitiesQuery, IUIElementState } from "Common/Interfaces";
import { useState } from "react";
import { useDeleteActivityMutation, useGetActivitiesQuery } from "Store/Services/Activities";

const DEFAULT_QUERY: IGetActivitiesQuery = {
  offset: 0,
  limit: APP_DEFAULTS.DEFAULT_ROWS_PER_PAGE * 20,
  search: "",
  sortBy: "0",
  orderBy: "StartDate",
  modules: "",
  activityTypes: "",
};

export const useDashboard = () => {
  // Authorization
  const { userId } = useAuthorization();

  // UI Element State
  const [uiElementState, setUIElementState] = useState<IUIElementState<IActivity, boolean>>({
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

  // Drawer State
  const [drawer, setDrawer] = useState<IDrawer<IActivity>>({
    open: false,
    title: "",
    dataRow: null,
    type: null,
  });

  // Handle Close Drawer
  const handleCloseDrawer = () => {
    setDrawer((prevState) => ({
      ...prevState,
      open: false,
    }));
  };

  const handleAddButtonClick = () => {
    setDrawer({
      open: true,
      title: "Add Activity",
      dataRow: null,
      type: DRAWER_TYPES.ADD,
    });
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

  // Handle Context Menu Button Click
  const handleContextMenuButtonClick = (event: React.MouseEvent<HTMLButtonElement>, row: IActivity, isToday?: boolean) => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: event.currentTarget,
      activeElement: UI_ELEMENTS.CONTEXT_MENU,
      dataRow: row,
      itemsHandler: isToday,
    }));
  };

  // Handle Cancel Confirmation Dialog Open
  const handleCancelConfirmationDialogOpen = () => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: null,
      activeElement: UI_ELEMENTS.CANCEL_CONFIRMATION,
    }));
  };

  // Handle Context Menu Item Click
  const handleContextMenuItemClick = (event: CONTEXT_MENU_EVENTS) => {
    if (event === CONTEXT_MENU_EVENTS.DELETE) {
      setUIElementState((prevState) => ({
        ...prevState,
        anchorEl: null,
        activeElement: UI_ELEMENTS.DELETE_CONFIRMATION,
      }));
    }
    if (event === CONTEXT_MENU_EVENTS.EDIT) {
      setDrawer({
        open: true,
        title: "Edit Activity",
        dataRow: uiElementState.dataRow,
        type: DRAWER_TYPES.EDIT,
      });
      setUIElementState((prevState) => ({
        ...prevState,
        anchorEl: null,
        activeElement: null,
      }));
    }
  };

  // Fetch Activities

  const {
    data: activitiesData,
    isLoading: isGetActivitiesLoading,
    isFetching: isFetchingActivities,
  } = useGetActivitiesQuery(DEFAULT_QUERY);

  const { data: activities } = activitiesData ?? {};

  // Delete User
  const [deleteActivity, { isLoading: isDeleteActivityLoading }] = useDeleteActivityMutation();
  const handleDeletActivity = () => {
    if (uiElementState.dataRow) {
      deleteActivity(uiElementState.dataRow.id)
        .unwrap()
        .then(() => {
          handleOpenSnackbar("Activity deleted successfully", true);
        })
        .catch(() => {
          handleOpenSnackbar("Failed to delete activity", false);
        });
    }
  };

  // Handle Confirmation Dialog Event
  const handleConfirmationDialogEvent = (event: DIALOG_EVENT) => {
    switch (event) {
      case DIALOG_EVENT.CONFIRM:
        if (uiElementState.activeElement === UI_ELEMENTS.DELETE_CONFIRMATION) {
          handleDeletActivity();
        }
        if (uiElementState.activeElement === UI_ELEMENTS.CANCEL_CONFIRMATION) {
          handleCloseDrawer();
          handleCloseUIElement();
        }
        break;
      case DIALOG_EVENT.CANCEL:
        handleCloseUIElement();
        break;
      default:
        break;
    }
  };

  return {
    // states
    uiElementState,
    drawer,
    userId,
    isDeleteActivityLoading,
    isGetActivitiesLoading,
    isFetchingActivities,
    activities,

    // handlers
    handleCloseUIElement,
    handleAddButtonClick,
    handleOpenSnackbar,
    handleContextMenuButtonClick,
    handleCancelConfirmationDialogOpen,
    handleContextMenuItemClick,
    handleCloseDrawer,
    handleConfirmationDialogEvent,
  };
};
