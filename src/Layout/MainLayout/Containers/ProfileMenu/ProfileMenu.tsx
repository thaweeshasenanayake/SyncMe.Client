import {
  Box,
  Divider,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { PopperWrapper, StyledUserAvatar } from "Common/Components";
import { stringAvatar } from "Common/Functions";
import { useAuthorization, useLogout } from "Common/Hooks";
import { LogOutOutlined } from "Icons/Icons";

interface IProfileMenu {
  open: boolean;
  anchorEl: HTMLButtonElement | HTMLElement | null;
  onClose: (event: Event | React.SyntheticEvent) => void;
}

export const ProfileMenu = (props: IProfileMenu) => {
  const { open, anchorEl, onClose } = props;

  const { handleLogout } = useLogout();

  const { authorizationsResponse } = useAuthorization();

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
            sm: 350,
          },
          maxWidth: 350,
        },
      }}
    >
      <Stack>
        <ListItem dense disablePadding alignItems="flex-start">
          <ListItemAvatar>
            <StyledUserAvatar
              {...stringAvatar(`${authorizationsResponse?.firstName ?? ""} ${authorizationsResponse?.lastName ?? ""}`)}
            ></StyledUserAvatar>
          </ListItemAvatar>

          <ListItemText
            primary={`${authorizationsResponse?.firstName ?? ""} ${authorizationsResponse?.lastName ?? ""}`}
            secondary={
              <Stack component={"span"} spacing={1}>
                <Typography component={"span"} variant="body2" color="text.secondary">
                  {authorizationsResponse?.email}
                </Typography>

                <Typography component={"span"} variant="body2" color="text.secondary">
                  {authorizationsResponse?.role?.title}
                </Typography>
              </Stack>
            }
            sx={(theme) => ({
              "& .MuiListItemText-primary": {
                fontWeight: theme.typography.fontWeightSemiBold,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              },
            })}
          />
        </ListItem>

        <Box pt={2}>
          <Divider />
          <ListItemButton
            onClick={handleLogout}
            sx={{
              mt: 1,
              "& .MuiListItemText-root": {
                marginLeft: "10px",
              },
            }}
          >
            <ListItemIcon>
              <LogOutOutlined />
            </ListItemIcon>
            <ListItemText primary={"Logout"} />
          </ListItemButton>
        </Box>
      </Stack>
    </PopperWrapper>
  );
};
