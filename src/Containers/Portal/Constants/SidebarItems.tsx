import { ISideBarItem } from "Common/Interfaces";
import { MAIN_ROUTES, SIDEBAR_LABELS } from "Common/Constants";
import { HomeOutlined } from "Icons/Icons";

export const SidebarItems: ISideBarItem[] = [
  {
    label: SIDEBAR_LABELS.DASHBOARD,
    path: MAIN_ROUTES.ROOT,
    icon: <HomeOutlined />,
  },
];
