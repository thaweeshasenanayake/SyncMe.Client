import { AppBar, Avatar, Box, Button, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { AuthComponent, RouterLinkBehavior } from "Common/Components";
import { MAIN_ROUTES, USER_MANAGEMENT_PERMISSIONS } from "Common/Constants";
import { stringAvatar, stringToColor } from "Common/Functions";
import { NotificationsOutlined, SettingsOutlined } from "Icons/Icons";
import { useHeader } from "./Hooks";

interface IHeader {
  handleOpenSnackbar: (message: string, isSuccess: boolean) => void;
  handleProfileButtonClick?: React.MouseEventHandler<HTMLButtonElement>;
  handleOpenNotifications?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Header = (props: IHeader) => {
  const { handleOpenSnackbar, handleProfileButtonClick, handleOpenNotifications } = props;
  const { handleAuthorizeGoogleCalendar, isGoogleAuthorizeLoading, isAuthorizedGoogleCalendar } = useHeader({
    handleOpenSnackbar,
  });
  return (
    <AppBar component={"nav"} position="fixed">
      <Toolbar>
        <Box flex={1}>
          <Stack direction="row" alignItems={"center"} spacing={2}>
            <Typography variant="h5" color="primary.dark" fontWeight={"fontWeightSemiBold"}>
              Sync Me
            </Typography>
          </Stack>
        </Box>
        <Stack direction="row" alignItems={"center"} spacing={2}>
          {!isAuthorizedGoogleCalendar && (
            <Button
              onClick={() => handleAuthorizeGoogleCalendar()}
              variant="outlined"
              size="small"
              loading={isGoogleAuthorizeLoading}
            >
              Authorize Google Calander
            </Button>
          )}

          <IconButton onClick={handleOpenNotifications}>
            <NotificationsOutlined fontSize="small" />
          </IconButton>
          <AuthComponent featurePermissions={[USER_MANAGEMENT_PERMISSIONS.USERS_CREATE]}>
            <IconButton component={RouterLinkBehavior} to={MAIN_ROUTES.SETTINGS}>
              <SettingsOutlined fontSize="small" />
            </IconButton>
          </AuthComponent>

          <Avatar
            sx={{
              bgcolor: stringToColor("Thaweesha Senanayake"),
              width: 30,
              height: 30,
              fontSize: 12,
              "&:hover": {
                bgcolor: stringToColor("Thaweesha Senanayake"),
                opacity: 0.8,
              },
            }}
            {...stringAvatar("Thaweesha Senanayake")}
            component={IconButton}
            onClick={handleProfileButtonClick}
          />
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
