import { stringAvatar } from "Common/Functions";
import {
  Avatar,
  Box,
  IconButton,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { CloseOutlined } from "@mui/icons-material";

interface IUserAvatarListItem {
  primaryValue?: string;
  secondaryValue?: string;
  onClearClick?: React.MouseEventHandler<HTMLButtonElement>;
  underlineOnHover?: boolean;
  additionalPrimaryValue?: string;
  boldName?: boolean;
}

export const UserAvatarListItem: React.FC<IUserAvatarListItem> = (props) => {
  const { primaryValue, secondaryValue, onClearClick, underlineOnHover, additionalPrimaryValue, boldName } = props;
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
            textTransform: "uppercase",
            background: theme.palette.primary.dark,
            fontWeight: "fontWeightSemiBold",
            color: theme.palette.primary.contrastText,
          }}
        />
      </ListItemAvatar>
      <Tooltip
        title={
          <Stack>
            <Typography component="span" variant="caption" color={theme.palette.grey[100]}>
              {primaryValue}
            </Typography>
            <Typography component="span" variant="caption" color={theme.palette.grey[200]}>
              {secondaryValue}
            </Typography>
          </Stack>
        }
        arrow
      >
        <ListItemText
          primary={
            <Box component="span" display="flex" gap={1}>
              <Typography component="span" noWrap fontWeight={boldName ? "fontWeightSemiBold" : "fontWeightRegular"}>
                {primaryValue}
              </Typography>
              {additionalPrimaryValue && (
                <Typography component="span" variant="body2" noWrap fontWeight={"fontWeightRegular"}>
                  {`- ${additionalPrimaryValue}`}
                </Typography>
              )}
            </Box>
          }
          secondary={secondaryValue ?? null}
          slotProps={{
            secondary: {
              component: "span",
            },
          }}
          sx={{
            flexGrow: 0,

            "& .MuiListItemText-primary": {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",

              ":hover": {
                textDecoration: underlineOnHover ? "underline" : "none",
              },
            },
            "& .MuiListItemText-secondary": {
              fontSize: theme.typography.body2.fontSize,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            },
          }}
        />
      </Tooltip>
    </ListItem>
  );
};
