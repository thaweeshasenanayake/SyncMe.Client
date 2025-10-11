import { To } from "react-router";
import { StyledSideBarButton } from "./StyledSideBarButton";
import { ListItemIcon, ListItemText, Tooltip } from "@mui/material";
import { RouterLinkBehavior } from "Common/Components";

interface SideBarButtonProps {
  name: string;
  icon: React.ReactNode;
  isActive: boolean;
  isDisabled?: boolean;
  to: To;
  hasBorder: boolean;
  tooltipTitle?: string;
  hasTopMargin: boolean;
}

export const SideBarButton: React.FC<SideBarButtonProps> = ({
  icon,
  name,
  isActive,
  isDisabled,
  to,
  hasBorder,
  tooltipTitle,
  hasTopMargin,
}) => {
  return (
    <Tooltip title={tooltipTitle} arrow placement="right">
      <StyledSideBarButton
        selected={isActive}
        disabled={isDisabled}
        hasborder={hasBorder.toString()}
        component={RouterLinkBehavior}
        to={to}
        state={{ isGroupingEnabled: true }}
        sx={{
          marginTop: hasTopMargin ? "20px" : "0px",
        }}
      >
        {icon && <ListItemIcon>{icon}</ListItemIcon>}
        <ListItemText primary={name} />
      </StyledSideBarButton>
    </Tooltip>
  );
};
