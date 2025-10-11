import { Box, Button } from "@mui/material";
import Grid from "@mui/material/Grid2";
import {
  ConfirmationDialog,
  ContextMenu,
  DataGridLoading,
  EnhancedTable,
  FilterSearchContainer,
  FormDrawer,
  MainContainer,
  MainTitle,
  SearchBox,
  Snackbar,
} from "Common/Components";
import { PlusOutlined } from "Icons/Icons";
import { useUsers } from "./Hooks";
import React from "react";
import { AddUser } from "./Containers";
import { IUser } from "Common/Interfaces";
import { APP_DEFAULTS, UI_ELEMENTS } from "Common/Constants";
import { getColumns, getConfirmationContent, getContextMenuItems } from "./Functions";
import { getOrderValueForSort, getSortByValueForQuery } from "Common/Functions";

function Users() {
  const {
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
    handleConfirmationDialogEvent,
    handleContextMenuItemClick,
    handleCloseDrawer,
    handleSearch,
    handleClearSearch,
    setGetAllUsersQuery,
  } = useUsers();
  return (
    <React.Fragment>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
        }}
      >
        <MainTitle title="Users" />
        <Grid container px={3} py={2} spacing={2}>
          <Grid
            size={{
              xs: 12,
              sm: 8,
              md: 6,
              lg: 5,
            }}
          >
            <FilterSearchContainer>
              <SearchBox handleSearch={handleSearch} handleClear={handleClearSearch} />
            </FilterSearchContainer>
          </Grid>

          <Grid
            size={{
              xs: 12,
              sm: 4,
              md: 6,
              lg: 7,
            }}
          >
            <Button
              id="add-user-button"
              variant="contained"
              color="primary"
              startIcon={<PlusOutlined />}
              onClick={handleAddButtonClick}
              sx={{
                float: "right",
              }}
            >
              Add User
            </Button>
          </Grid>
        </Grid>
        <MainContainer flexGrow={1}>
          <DataGridLoading isLoading={isUsersLoading}>
            <EnhancedTable<IUser>
              tableName={"users-list-table"}
              columns={getColumns({
                openedMenuId:
                  uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU ? uiElementState.dataRow?.id ?? 0 : 0,
                handleContextMenuButtonClick,
                userId: userId ?? 0,
              })}
              data={users ?? []}
              rowKey={(row) => row.id}
              columnKey={(column) => column.id}
              isLoading={isFetchingUsers}
              sort={{
                order: getOrderValueForSort(getAllUsersQuery.sortBy),
                orderBy: getAllUsersQuery.orderBy ?? "DisplayName",
                handleSortBy: (order, property) => {
                  setGetAllUsersQuery({
                    ...getAllUsersQuery,
                    offset: 0,
                    orderBy: property,
                    sortBy: getSortByValueForQuery(order),
                  });
                },
              }}
              pagination={{
                currentPage: getAllUsersQuery.offset / APP_DEFAULTS.DEFAULT_ROWS_PER_PAGE + 1,
                rowsPerPage: APP_DEFAULTS.DEFAULT_ROWS_PER_PAGE,
                totalCount: totalCount ?? 0,
                handlePageChange: (pageNumber) => {
                  setGetAllUsersQuery({
                    ...getAllUsersQuery,
                    offset: (pageNumber - 1) * APP_DEFAULTS.DEFAULT_ROWS_PER_PAGE,
                  });
                },
              }}
            />
          </DataGridLoading>
        </MainContainer>
      </Box>
      <FormDrawer open={drawer.open}>
        <AddUser
          open={drawer.open}
          title={drawer.title}
          type={drawer.type}
          userId={uiElementState.dataRow?.id ?? 0}
          handleClose={handleCloseDrawer}
          handleOpenSnackbar={handleOpenSnackbar}
          handleCancelConfirmationDialogOpen={handleCancelConfirmationDialogOpen}
        />
      </FormDrawer>

      <ContextMenu
        anchorEl={uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU ? uiElementState.anchorEl : null}
        open={Boolean(uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU)}
        handleClose={handleCloseUIElement}
        menuItems={getContextMenuItems(handleContextMenuItemClick, userId === uiElementState.dataRow?.id)}
      />

      <ConfirmationDialog
        open={
          uiElementState.activeElement === UI_ELEMENTS.DELETE_CONFIRMATION ||
          uiElementState.activeElement === UI_ELEMENTS.CANCEL_CONFIRMATION
        }
        dialogEvent={handleConfirmationDialogEvent}
        confirmationContent={getConfirmationContent({
          activeElement: uiElementState.activeElement,
          dataRow: uiElementState.dataRow,
          isLoadingDeleteUser: isDeleteUserLoading,
        })}
      />
      <Snackbar
        open={uiElementState.activeElement === UI_ELEMENTS.SNACKBAR}
        handleClose={handleCloseUIElement}
        message={uiElementState.snackbarMessage}
        severity={uiElementState.snackbarSeverity}
      />
    </React.Fragment>
  );
}

export default Users;
