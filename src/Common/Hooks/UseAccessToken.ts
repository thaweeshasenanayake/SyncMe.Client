import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";

export const useAccessToken = (): string => {
  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();
  const [token, setToken] = useState<string>("");

  useEffect(() => {
    const fetchToken = async () => {
      if (isLoading) {
        return; // Wait until loading is complete
      }
      if (!isAuthenticated) {
        setToken(""); // Clear token if not authenticated
        return;
      }
      try {
        const accessToken = await getAccessTokenSilently();
        setToken(accessToken);
      } catch (error) {
        console.error("Error fetching access token:", error);
        setToken("");
      }
    };
    fetchToken();
  }, [isLoading, isAuthenticated, getAccessTokenSilently]);

  return token;
};
