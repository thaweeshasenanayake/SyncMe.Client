import { useAuth0 } from "@auth0/auth0-react";
import { AppLoading } from "Common/Components";
import { useEffect, useState } from "react";
import { setAccessToken } from "Store/AuthSlice";
import { useAppDispatch } from "Store/Store";

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading, loginWithRedirect, getAccessTokenSilently } = useAuth0();
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;
  const scope = import.meta.env.VITE_AUTH0_SCOPE;

  useEffect(() => {
    const initialize = async () => {
      if (isLoading) {
        return;
      }
      if (!isAuthenticated) {
        loginWithRedirect({
          appState: {
            returnTo: window.location.pathname,
          },
        });
        return;
      }
      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: audience,
            scope: scope,
            redirect_uri: "/",
          },
        });
        dispatch(setAccessToken(token));
        setIsReady(true);
      } catch (error) {
        console.error("Error fetching access token:", error);
        loginWithRedirect();
      }
    };
    initialize();
  }, [isLoading, isAuthenticated, loginWithRedirect, getAccessTokenSilently, dispatch, audience, scope]);

  if (!isReady) {
    return <AppLoading />;
  }

  return <>{children}</>;
};

export default AuthWrapper;
