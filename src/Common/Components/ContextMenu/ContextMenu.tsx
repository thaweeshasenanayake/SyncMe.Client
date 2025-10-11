import { ListItemIcon, ListItemText, Menu, MenuItem, MenuProps, useTheme } from "@mui/material";
import { grey } from "@mui/material/colors";
import { IContextMenuItem } from "Common/Interfaces";

interface IContextMenu extends MenuProps {
  rightOrigin?: boolean;
  handleClose: (reason?: "escapeKeyDown" | "backdropClick" | "tabKeyDown") => void;
  menuItems: IContextMenuItem[];
}

export const ContextMenu = (props: IContextMenu) => {
  const { anchorEl, open, handleClose, rightOrigin, menuItems } = props;

  const theme = useTheme();

  const getMenuItemIconColor = (item: IContextMenuItem) => {
    if (item.errorColor) {
      return theme.palette.error.main;
    }
    if (item.successColor) {
      return theme.palette.success.dark;
    }

    return grey[800];
  };

  const getMenuItemTextColor = (item: IContextMenuItem) => {
    if (item.errorColor) {
      return theme.palette.error.main;
    }
    if (item.successColor) {
      return theme.palette.success.dark;
    }

    return "text.secondary";
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={(_, reason) => handleClose(reason)}
      anchorOrigin={{
        vertical: "top",
        horizontal: rightOrigin ? "right" : "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: rightOrigin ? "left" : "right",
      }}
      slotProps={{
        paper: {
          variant: "poppup",
        },
      }}
    >
      {menuItems.map((item, index) => (
        <MenuItem
          key={item.event + index}
          onClick={() => {
            item.onClick?.();
          }}
          sx={{
            borderTop: item.hasDivider ? `1px solid ${theme.palette.divider}` : "none",
          }}
          disabled={item.disabled}
        >
          {item.icon && (
            <ListItemIcon
              sx={{
                color: getMenuItemIconColor(item),
                "& svg": {
                  fontSize: theme.typography.pxToRem(18),
                },
              }}
            >
              {item.icon}
            </ListItemIcon>
          )}
          <ListItemText
            primary={item.event}
            slotProps={{
              primary: {
                color: getMenuItemTextColor(item),
              },
            }}
          />
        </MenuItem>
      ))}
    </Menu>
  );
};
