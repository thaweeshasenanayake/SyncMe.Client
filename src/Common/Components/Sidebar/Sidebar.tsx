import { Box, Button, List, Typography } from "@mui/material";
import { SideBarButton } from "./SideBarButton";
import { ISideBarItem, ISidebarSection } from "Common/Interfaces";
import { To, useLocation } from "react-router";
import { DIMENSIONS, MAIN_ROUTES, SETTINGS_ROUTES } from "Common/Constants";
import { RouterLinkBehavior } from "../RouterLinkBehavior";
import { ChevronLeft } from "Icons/Icons";
import { CircularLoading } from "../Wrappers";
import { ListHeader } from "./ListHeader";

interface ISidebarProps {
  items: ISideBarItem[];
  backButton?: {
    to: To;
  };
  sidebarLabel?: string;
  sections?: ISidebarSection[];
  isLoading?: boolean;
}

export const Sidebar: React.FC<ISidebarProps> = ({ items, backButton, sidebarLabel, sections, isLoading }) => {
  const location = useLocation();
  const paths = location.pathname.split("/");

  const isRouteActive = (route: To) => {
    switch (route) {
      case SETTINGS_ROUTES.ORGANIZATION:
        return paths[paths.length - 1] === MAIN_ROUTES.SETTINGS;
      case MAIN_ROUTES.ROOT:
        return paths[paths.length - 1] === "";
      default:
        return paths[paths.length - 1] === route;
    }
  };

  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: DIMENSIONS.SIDEBAR_WIDTH,
        flexShrink: { xs: 1, md: 0 },
        flexGrow: { xs: 1, md: 0 },
        transition: theme.transitions.create("margin", {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.leavingScreen,
        }),
        backgroundColor: theme.palette.common.white,
        borderRight: `1px solid ${theme.palette.grey[300]}`,
        position: { md: "relative" },
        overflowY: "auto",
      })}
    >
      {backButton && (
        <Button
          component={RouterLinkBehavior}
          to={backButton.to}
          variant="denseUnderlined"
          startIcon={<ChevronLeft />}
          sx={(theme) => ({ paddingLeft: theme.spacing(2), paddingTop: theme.spacing(2) })}
        >
          Back
        </Button>
      )}
      {sidebarLabel && (
        <Typography
          variant="h6"
          fontWeight={"fontWeightRegular"}
          sx={(theme) => ({
            paddingLeft: theme.spacing(2),
            color: theme.palette.grey[800],
            fontWeight: theme.typography.fontWeightSemiBold,
            paddingTop: theme.spacing(2),
          })}
        >
          {sidebarLabel}
        </Typography>
      )}
      <List
        sx={{
          width: "100%",
          paddingTop: 2,
        }}
      >
        {items.map((route) => (
          <SideBarButton
            icon={route.icon}
            name={route.label}
            isActive={isRouteActive(route.path)}
            to={route.path}
            key={route.label}
            hasBorder={route.hasBorder ?? false}
            tooltipTitle={route.tooltip}
            hasTopMargin={route.hasMarginTop ?? false}
          />
        ))}
      </List>

      <Box
        sx={{
          marginTop: 2,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        <CircularLoading isLoading={isLoading ?? false}>
          {sections?.map((section) => (
            <List
              key={section.header}
              subheader={section.header ? <ListHeader title={section.header} /> : null}
              sx={{
                width: "100%",
                paddingTop: 2,
              }}
            >
              {section.items.map((item) => (
                <SideBarButton
                  icon={item.icon}
                  name={item.label}
                  isActive={isRouteActive(item.path)}
                  to={item.path}
                  key={item.label}
                  hasBorder={item.hasBorder ?? false}
                  tooltipTitle={item.tooltip}
                  hasTopMargin={item.hasMarginTop ?? false}
                />
              ))}
            </List>
          ))}
        </CircularLoading>
      </Box>
    </Box>
  );
};
