import { AppLoading } from "Common/Components";
import { useAuthorization } from "Common/Hooks";
import { RouterProvider } from "react-router";
import { ROUTER } from "Router/Router";
import { AccessDenied } from "./Containers";

function AuthLayout() {
  const { authorizationsResponse, isLoadingAuthorizations, isErrorAuthorizations, isSuccessAuthorizations } =
    useAuthorization();

  if (isErrorAuthorizations) {
    return <AccessDenied />;
  } else if (isLoadingAuthorizations || !authorizationsResponse) {
    return <AppLoading />;
  } else if (!isLoadingAuthorizations && isSuccessAuthorizations) {
    return <RouterProvider router={ROUTER} />;
  }
}

export default AuthLayout;
