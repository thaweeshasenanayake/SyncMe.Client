import { useAuth0 } from "@auth0/auth0-react";
import { USER_ROLES } from "Common/Constants";
import { useGetAuthorizationsQuery } from "Store/Services/Authorization";

export const useAuthorization = () => {
  const { isAuthenticated } = useAuth0();

  const {
    data: authorizationsResponse,
    isLoading: isLoadingAuthorizations,
    isFetching: isFetchingAuthorizations,
    isSuccess: isSuccessAuthorizations,
    isError: isErrorAuthorizations,
  } = useGetAuthorizationsQuery(undefined, {
    skip: !isAuthenticated,
  });

  const { role, hasGoogleAuthorized, permissions, id: userId } = authorizationsResponse ?? {};

  // Is Corporate Admin
  const isAdmin = role?.title === USER_ROLES.ADMIN;

  // Is Corporate User
  const isUser = role?.title === USER_ROLES.USER;

  return {
    authorizationsResponse,
    permissions,
    isLoadingAuthorizations,
    isFetchingAuthorizations,
    isErrorAuthorizations,
    isSuccessAuthorizations,
    isAdmin,
    isUser,
    userId,
    hasGoogleAuthorized,
  };
};
