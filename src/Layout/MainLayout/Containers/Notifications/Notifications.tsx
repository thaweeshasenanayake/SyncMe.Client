import { Box, Button, Divider, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography } from "@mui/material";
import { DataGridLoading, PopperWrapper } from "Common/Components";
import { useNotifications } from "./Hooks";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

interface IProfileMenu {
  open: boolean;
  anchorEl: HTMLButtonElement | HTMLElement | null;
  onClose: (event: Event | React.SyntheticEvent) => void;
}

export const Notifications = (props: IProfileMenu) => {
  const { open, anchorEl, onClose } = props;

  const { notifications, isLoadingNotificationsList } = useNotifications();

  return (
    <PopperWrapper
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      popperProps={{
        open: open,
        sx: {
          minWidth: {
            xs: "100%",
            sm: 450,
          },
          maxWidth: 450,
        },
      }}
    >
      <Stack>
        <Typography color="grey.800" fontWeight={"fontWeightMedium"}>
          Notifications
        </Typography>

        <Stack flex={1} spacing={2} sx={(theme) => ({ marginTop: 2, borderTop: `1px solid ${theme.palette.divider}` })}>
          <DataGridLoading isLoading={isLoadingNotificationsList}>
            {notifications?.length === 0 && (
              <Typography pt={2} color="grey.500" variant="body2">
                No notifications yet.
              </Typography>
            )}

            <List>
              {notifications?.map((notification, index) => (
                <ListItemButton
                  key={notification.id}
                  onClick={() => {}}
                  alignItems="flex-start"
                  sx={(theme) => ({
                    ...(index !== notifications.length - 1 && {
                      borderBottom: `1px solid ${theme.palette.grey[200]}`,
                    }),
                  })}
                >
                  {!notification.hasRead && (
                    <ListItemIcon>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          marginTop: 0.5,
                          borderRadius: "50%",
                          backgroundColor: "primary.main",
                        }}
                      />
                    </ListItemIcon>
                  )}
                  <ListItemText
                    primary={notification.message}
                    secondary={dayjs.utc(notification.date).local().format("YYYY-MM-DD | HH:mm:ss")}
                    slotProps={{
                      primary: {
                        sx: {
                          paddingBottom: 1,
                          ...(!notification.hasRead && {
                            fontWeight: "fontWeightMedium",
                          }),
                        },
                      },
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </DataGridLoading>
        </Stack>
        <Divider />
        <Stack pt={2} direction="row" justifyContent="center" alignItems="center">
          <Button variant="text" color="primary" onClick={onClose}>
            Mark all as read
          </Button>
        </Stack>
      </Stack>
    </PopperWrapper>
  );
};
