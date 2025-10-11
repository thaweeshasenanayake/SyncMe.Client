import { CONTEXT_MENU_EVENTS, DIALOG_EVENT, DRAWER_TYPES, SNACKBAR_SEVERITY, UI_ELEMENTS } from "Common/Constants";
import { useAuthorization } from "Common/Hooks";
import { IDrawer, ISearchParam, IUIElementState, IUser } from "Common/Interfaces";
import { useState } from "react";
import { useDeleteUserMutation, useGetAllUsersQuery } from "Store/Services/Users";

export const useUsers = () => {
  // Authorization
  const { userId } = useAuthorization();

  // UI Element State
  const [uiElementState, setUIElementState] = useState<IUIElementState<IUser>>({
    anchorEl: null,
    activeElement: null,
    dataRow: null,
  });

  const handleCloseUIElement = () => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: null,
      activeElement: null,
    }));
  };

  // Drawer State
  const [drawer, setDrawer] = useState<IDrawer<IUser>>({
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
      title: "Add User",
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
  const handleContextMenuButtonClick = (event: React.MouseEvent<HTMLButtonElement>, row: IUser) => {
    setUIElementState((prevState) => ({
      ...prevState,
      anchorEl: event.currentTarget,
      activeElement: UI_ELEMENTS.CONTEXT_MENU,
      dataRow: row,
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
        title: "Edit User",
        dataRow: uiElementState.dataRow,
        type: DRAWER_TYPES.EDIT,
      });
      handleCloseUIElement();
    }
  };

  // Get Users
  const [getAllUsersQuery, setGetAllUsersQuery] = useState<ISearchParam>({
    offset: 0,
    limit: 10,
    search: "",
    sortBy: "1",
    orderBy: "firstName",
  });

  const { data: usersData, isLoading: isUsersLoading, isFetching: isFetchingUsers } = useGetAllUsersQuery(getAllUsersQuery);

  const { data: users, totalCount } = usersData ?? { data: [], totalCount: 0 };

  // Handle Search
  const handleSearch = (search: string) => {
    setGetAllUsersQuery((prevState) => ({
      ...prevState,
      offset: 0,
      search,
    }));
  };

  const handleClearSearch = () => {
    setGetAllUsersQuery((prevState) => ({
      ...prevState,
      offset: 0,
      search: "",
    }));
  };

  // Delete User
  const [deleteUser, { isLoading: isDeleteUserLoading }] = useDeleteUserMutation();
  const handleDeleteUser = () => {
    if (uiElementState.dataRow) {
      deleteUser(uiElementState.dataRow.id)
        .unwrap()
        .then(() => {
          handleOpenSnackbar("User deleted successfully", true);
        })
        .catch(() => {
          handleOpenSnackbar("Failed to delete user", false);
        });
    }
  };

  // Handle Confirmation Dialog Event
  const handleConfirmationDialogEvent = (event: DIALOG_EVENT) => {
    switch (event) {
      case DIALOG_EVENT.CONFIRM:
        if (uiElementState.activeElement === UI_ELEMENTS.DELETE_CONFIRMATION) {
          handleDeleteUser();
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
    isDeleteUserLoading,
    userId,
    getAllUsersQuery,
    users,
    totalCount,
    isUsersLoading,
    isFetchingUsers,

    // handlers
    handleCloseUIElement,
    handleAddButtonClick,
    handleOpenSnackbar,
    handleContextMenuButtonClick,
    handleCancelConfirmationDialogOpen,
    handleDeleteUser,
    handleConfirmationDialogEvent,
    handleContextMenuItemClick,
    handleCloseDrawer,
    handleSearch,
    handleClearSearch,
    setGetAllUsersQuery,
  };
};
