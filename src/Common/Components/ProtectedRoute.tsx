import { Box } from "@mui/material";
import { useAuthorization } from "Common/Hooks";
import { UnauthorizedView } from "./UnauthorizedView";

interface IProtectedRouteProps {
  children: React.ReactNode;
  onlyAdmin?: boolean;
  featurePermissions?: string[];
}

export const ProtectedRoute = (props: IProtectedRouteProps) => {
  const { children, onlyAdmin, featurePermissions } = props;

  const { permissions, isAdmin } = useAuthorization();
  const isAuthenticated =
    permissions?.some((permission) => featurePermissions?.includes(permission)) || (onlyAdmin && isAdmin);

  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <UnauthorizedView />
    </Box>
  );
};
