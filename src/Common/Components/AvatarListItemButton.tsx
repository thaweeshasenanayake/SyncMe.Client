import {
  Avatar,
  Box,
  IconButton,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";
import { stringAvatar } from "Common/Functions";

interface IAvatarListItemButton {
  primaryValue?: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  onClearClick?: React.MouseEventHandler<HTMLButtonElement>;
  underlineOnHover?: boolean;
}

export const AvatarListItemButton: React.FC<IAvatarListItemButton> = (props) => {
  const { primaryValue, onClearClick, underlineOnHover, onClick } = props;
  const theme = useTheme();

  return (
    <ListItem
      component="span"
      dense
      disablePadding
      secondaryAction={
        onClearClick && (
          <IconButton size="small" onClick={onClearClick}>
            <CloseOutlined fontSize="small" color="secondary" />
          </IconButton>
        )
      }
    >
      <ListItemButton
        component="button"
        sx={{
          padding: 0,
          "&:hover": {
            background: "none",
          },
        }}
        onClick={onClick}
      >
        <ListItemAvatar
          sx={{
            minWidth: "46px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: 1.5,
            pr: 0,
          }}
        >
          <Avatar
            component="span"
            {...stringAvatar(primaryValue ?? "")}
            sx={{
              width: "34px",
              height: "34px",
              fontSize: "12px",
              fontWeight: "fontWeightSemiBold",
              background: theme.palette.secondary.light,
            }}
          />
        </ListItemAvatar>
        <Tooltip title={primaryValue}>
          <ListItemText
            primary={
              <Box component="span" display="flex" gap={1}>
                <Typography component="span" noWrap color="secondary">
                  {primaryValue}
                </Typography>
              </Box>
            }
            sx={{
              flexGrow: 0,
              "& .MuiListItemText-primary": {
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                ":hover": {
                  textDecoration: underlineOnHover ? "underline" : "none",
                  textDecorationColor: theme.palette.secondary.main,
                },
              },
            }}
          />
        </Tooltip>
      </ListItemButton>
    </ListItem>
  );
};
