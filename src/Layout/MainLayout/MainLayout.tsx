import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router";
import { Header, Notifications, ProfileMenu } from "./Containers";
import React from "react";
import { useMainLayout } from "./Hooks";
import { UI_ELEMENTS } from "Common/Constants";
import { Snackbar } from "Common/Components";

function MainLayout() {
  const {
    uiElementState,
    handleCloseUIElement,
    handleOpenSnackbar,
    handleOpenProfileMenu,
    handleOpenNotifications,
    handleCloseMenu,
  } = useMainLayout();

  return (
    <React.Fragment>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Header
          handleOpenSnackbar={handleOpenSnackbar}
          handleProfileButtonClick={handleOpenProfileMenu}
          handleOpenNotifications={handleOpenNotifications}
        />
        <Toolbar />
        <Box
          component={"main"}
          sx={(theme) => ({
            width: "100%",
            height: `calc(100% - ${theme.mixins.toolbar.minHeight}px)`,
          })}
        >
          <Outlet />
        </Box>
      </Box>
      <Snackbar
        open={uiElementState.activeElement === UI_ELEMENTS.SNACKBAR}
        handleClose={handleCloseUIElement}
        message={uiElementState.snackbarMessage}
        severity={uiElementState.snackbarSeverity}
      />

      <ProfileMenu
        open={uiElementState.activeElement === UI_ELEMENTS.PROFILE_MENU}
        anchorEl={uiElementState.activeElement === UI_ELEMENTS.PROFILE_MENU ? uiElementState.anchorEl : null}
        onClose={handleCloseMenu}
      />

      <Notifications
        open={uiElementState.activeElement === UI_ELEMENTS.NOTIFICATIONS}
        anchorEl={uiElementState.activeElement === UI_ELEMENTS.NOTIFICATIONS ? uiElementState.anchorEl : null}
        onClose={handleCloseMenu}
      />
    </React.Fragment>
  );
}

export default MainLayout;
