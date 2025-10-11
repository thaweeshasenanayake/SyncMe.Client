import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import {
  AuthComponent,
  ConfirmationDialog,
  ContextMenu,
  FormDrawer,
  MainTitle,
  Snackbar,
  StateMessage,
} from "Common/Components";
import { Activity, UpcomingActivity } from "Containers/Portal/Components";
import React from "react";
import { useDashboard } from "./Hooks";
import { ACTIVITY_PERMISSIONS, UI_ELEMENTS } from "Common/Constants";
import { PlusOutlined } from "Icons/Icons";
import { getConfirmationContent, getContextMenuItems, getTodayActivities, getUpcomingActivities } from "./Functions";
import { AddActivity } from "./Containers";
import { ActivitiesLoader } from "./Components";

function Dashboard() {
  const {
    // states
    uiElementState,
    drawer,
    activities,
    isGetActivitiesLoading,
    isFetchingActivities,
    isDeleteActivityLoading,

    // handlers
    handleCloseUIElement,
    handleAddButtonClick,
    handleOpenSnackbar,
    handleContextMenuButtonClick,
    handleCancelConfirmationDialogOpen,
    handleContextMenuItemClick,
    handleCloseDrawer,
    handleConfirmationDialogEvent,
  } = useDashboard();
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
        <Grid px={3} pt={2} container>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              noWrap
              sx={(theme) => ({
                fontSize: theme.typography.pxToRem(20),
                fontWeight: theme.typography.fontWeightSemiBold,
                color: theme.palette.primary.dark,
              })}
            >
              Today Activities
            </Typography>
          </Grid>
          <AuthComponent featurePermissions={[ACTIVITY_PERMISSIONS.ADD]}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent={"flex-end"}>
                <Button
                  id="add-activity"
                  variant="contained"
                  color="primary"
                  startIcon={<PlusOutlined />}
                  onClick={handleAddButtonClick}
                >
                  Add Activity
                </Button>
              </Stack>
            </Grid>
          </AuthComponent>
        </Grid>
        <Box px={3} py={2}>
          <ActivitiesLoader isLoading={isGetActivitiesLoading || isFetchingActivities}>
            <Box
              sx={{
                paddingBottom: 2,
                display: "flex",
                flexDirection: "row",
                gap: 2,
                width: "100%",
                overflowX: "auto",
              }}
            >
              {getTodayActivities(activities).length === 0 && <StateMessage message="No activities for today" smallSize />}
              {getTodayActivities(activities).map((activity) => (
                <Activity
                  key={activity.id}
                  activity={activity}
                  selected={
                    uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU && activity.id === uiElementState.dataRow?.id
                  }
                  handleContextMenuButtonClick={(event) => {
                    handleContextMenuButtonClick(event, activity, true);
                  }}
                />
              ))}
            </Box>
          </ActivitiesLoader>
        </Box>

        <Divider />

        <MainTitle title="Upcoming Activities" description="Don’t miss scheduled events" />

        <Box
          px={3}
          my={2}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            paddingBottom: 2,
            gap: 2,
            overflowY: "auto",
            height: "100%",
          }}
        >
          <ActivitiesLoader isLoading={isGetActivitiesLoading || isFetchingActivities}>
            {getUpcomingActivities(activities).length === 0 && <StateMessage message="No upcoming activities" smallSize />}
            {getUpcomingActivities(activities).map((activity) => (
              <UpcomingActivity
                key={activity.id}
                activity={activity}
                selected={
                  uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU && activity.id === uiElementState.dataRow?.id
                }
                handleContextMenuButtonClick={(event) => {
                  handleContextMenuButtonClick(event, activity);
                }}
              />
            ))}
          </ActivitiesLoader>
        </Box>
      </Box>
      <Snackbar
        open={uiElementState.activeElement === UI_ELEMENTS.SNACKBAR}
        handleClose={handleCloseUIElement}
        message={uiElementState.snackbarMessage}
        severity={uiElementState.snackbarSeverity}
      />
      <ContextMenu
        anchorEl={uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU ? uiElementState.anchorEl : null}
        open={Boolean(uiElementState.activeElement === UI_ELEMENTS.CONTEXT_MENU)}
        handleClose={handleCloseUIElement}
        menuItems={getContextMenuItems(handleContextMenuItemClick, uiElementState.itemsHandler)}
        rightOrigin
      />

      <FormDrawer open={drawer.open}>
        <AddActivity
          title={drawer.title}
          type={drawer.type}
          selectedActivity={drawer.dataRow}
          handleClose={handleCloseDrawer}
          handleCancelConfirmationDialogOpen={handleCancelConfirmationDialogOpen}
          handleOpenSnackbar={handleOpenSnackbar}
        />
      </FormDrawer>

      <ConfirmationDialog
        open={
          uiElementState.activeElement === UI_ELEMENTS.DELETE_CONFIRMATION ||
          uiElementState.activeElement === UI_ELEMENTS.CANCEL_CONFIRMATION
        }
        dialogEvent={handleConfirmationDialogEvent}
        confirmationContent={getConfirmationContent({
          activeElement: uiElementState.activeElement,
          dataRow: uiElementState.dataRow,
          isLoadingDeleteActivity: isDeleteActivityLoading,
        })}
      />
    </React.Fragment>
  );
}

export default Dashboard;
