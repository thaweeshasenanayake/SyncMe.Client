import { Navigate, RouteObject } from "react-router";
import {
  ACTIVITY_PERMISSIONS,
  DASHBOARD_ROUTES,
  MAIN_ROUTES,
  SETTINGS_ROUTES,
  USER_MANAGEMENT_PERMISSIONS,
} from "Common/Constants";
import React from "react";
import { ProtectedRoute } from "Common/Components";

const MainLayout = React.lazy(() => import("Layout/MainLayout"));
const Portal = React.lazy(() => import("Containers/Portal"));
const Settings = React.lazy(() => import("Containers/Settings"));
const Users = React.lazy(() => import("Containers/Settings/Containers/Users"));
const Courses = React.lazy(() => import("Containers/Settings/Containers/Courses"));
const Dashboard = React.lazy(() => import("Containers/Portal/Containers/Dashboard"));
const Course = React.lazy(() => import("Containers/Portal/Containers/Course"));

export const MAIN_ROUTER_CONFIG: RouteObject[] = [
  {
    path: MAIN_ROUTES.ROOT,
    element: <MainLayout />,
    children: [
      {
        path: MAIN_ROUTES.ROOT,
        element: <Portal />,
        children: [
          {
            path: DASHBOARD_ROUTES.ROOT,
            element: (
              <ProtectedRoute featurePermissions={[ACTIVITY_PERMISSIONS.LIST]}>
                <Dashboard />
              </ProtectedRoute>
            ),
          },
          {
            path: `:${DASHBOARD_ROUTES.COURSE}`,
            element: (
              <ProtectedRoute featurePermissions={[ACTIVITY_PERMISSIONS.LIST]}>
                <Course />
              </ProtectedRoute>
            ),
          },
        ],
      },
      {
        path: MAIN_ROUTES.SETTINGS,
        element: (
          <ProtectedRoute onlyAdmin>
            <Settings />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Navigate to={SETTINGS_ROUTES.USERS} />,
          },
          {
            path: SETTINGS_ROUTES.USERS,
            element: (
              <ProtectedRoute onlyAdmin featurePermissions={[USER_MANAGEMENT_PERMISSIONS.USERS_LIST]}>
                <Users />
              </ProtectedRoute>
            ),
          },
          {
            path: SETTINGS_ROUTES.COURSES,
            element: (
              <ProtectedRoute onlyAdmin>
                <Courses />
              </ProtectedRoute>
            ),
          },
        ],
      },
    ],
  },
];
