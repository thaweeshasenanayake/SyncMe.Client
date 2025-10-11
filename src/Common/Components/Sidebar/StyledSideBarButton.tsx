import { ListItemButton, ListItemButtonProps, styled } from "@mui/material";
import { LinkProps } from "react-router";

type StyledSideBarButtonProps = ListItemButtonProps &
  LinkProps & {
    hasborder: string;
  };

export const StyledSideBarButton: React.ComponentType<StyledSideBarButtonProps> = styled(
  ListItemButton
)<StyledSideBarButtonProps>(({ theme, hasborder }) => ({
  paddingLeft: theme.spacing(2),
  position: "relative",
  borderTop: hasborder === "true" ? "1px solid" : "none",
  borderColor: theme.palette.divider,

  "& .MuiListItemText-root": {
    marginLeft: "10px",
    color: theme.palette.text.primary,
    marginTop: "0px",
    marginBottom: "0px",
  },
  "& .MuiListItemIcon-root": {
    color: theme.palette.text.secondary,
    svg: {
      width: "20px",
      height: "20px",
    },
  },
  ":hover": {
    background: theme.palette.grey[100],
  },
  "&.Mui-selected": {
    background: theme.palette.grey[100],
    ":before": {
      content: '""',
      left: "0",
      position: "absolute",
      width: "5px",
      height: "100%",
      backgroundColor: theme.palette.primary.dark,
    },
    ":hover": {
      background: theme.palette.grey[100],
    },
    "& .MuiListItemText-root": {
      "& .MuiListItemText-primary": {
        color: theme.palette.primary.dark,
      },
    },
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.dark,
    },
  },
}));
