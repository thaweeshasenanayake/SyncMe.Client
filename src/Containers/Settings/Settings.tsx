import { Box } from "@mui/material";
import { Sidebar } from "Common/Components";
import { SidebarItems } from "./Constants";
import { Outlet } from "react-router";
import { DIMENSIONS, MAIN_ROUTES } from "Common/Constants";

function Settings() {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        display: "flex",
      }}
    >
      <Sidebar items={SidebarItems} backButton={{ to: MAIN_ROUTES.ROOT }} sidebarLabel="Settings" />
      <Box
        sx={() => ({
          height: "100%",
          width: `calc(100% - ${DIMENSIONS.SIDEBAR_WIDTH}px)`,
        })}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default Settings;
