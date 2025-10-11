import { useAuthorization } from "Common/Hooks";
import React from "react";

interface IAuthComponentProps {
  featurePermissions: string[];
  children: React.ReactNode;
}
export const AuthComponent: React.FC<IAuthComponentProps> = (props) => {
  const { featurePermissions, children } = props;
  const { permissions } = useAuthorization();

  const hasAccess = permissions?.some((permission) => featurePermissions?.includes(permission));

  if (hasAccess) {
    return <React.Fragment>{children}</React.Fragment>;
  }
  return null;
};
