import { Box } from "@mui/material";
import { Sidebar } from "Common/Components";
import { SidebarItems } from "./Constants";
import { DIMENSIONS } from "Common/Constants";
import { Outlet } from "react-router";
import { CoursesOutlined } from "Icons/Icons";
import { usePortal } from "./Hooks";

function Portal() {
  const { moduleList, isModuleListLoading } = usePortal();
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        display: "flex",
      }}
    >
      <Sidebar
        items={SidebarItems}
        isLoading={isModuleListLoading}
        sections={[
          {
            header: "Courses",
            items:
              moduleList?.map((module) => ({
                label: module.code ?? "",
                icon: <CoursesOutlined />,
                path: `${module.id}`,
              })) ?? [],
          },
        ]}
      />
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

export default Portal;
