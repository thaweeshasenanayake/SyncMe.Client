import { ISideBarItem } from "Common/Interfaces";
import { SETTINGS_ROUTES, SIDEBAR_LABELS } from "Common/Constants";
import { CoursesOutlined, UsersOutlined } from "Icons/Icons";

export const SidebarItems: ISideBarItem[] = [
  // {
  //   label: SIDEBAR_LABELS.ORGANIZATION,
  //   path: SETTINGS_ROUTES.ORGANIZATION,
  //   icon: <OrganizationOutlined />,
  // },
  {
    label: SIDEBAR_LABELS.USERS,
    path: SETTINGS_ROUTES.USERS,
    icon: <UsersOutlined />,
  },
  {
    label: SIDEBAR_LABELS.COURSES,
    path: SETTINGS_ROUTES.COURSES,
    icon: <CoursesOutlined />,
  },
];
