import { useGoogleLogin } from "@react-oauth/google";
import { useAuthorization } from "Common/Hooks";
import { useEffect, useState } from "react";
import { useGoogleAuthorizeMutation } from "Store/Services/Activities";

interface IUseHeader {
  handleOpenSnackbar: (message: string, isSuccess: boolean) => void;
}

export const useHeader = (props: IUseHeader) => {
  const { handleOpenSnackbar } = props;
  const { hasGoogleAuthorized } = useAuthorization();
  const [isAuthorizedGoogleCalendar, setIsAuthorizedGoogleCalendar] = useState(hasGoogleAuthorized);

  useEffect(() => {
    setIsAuthorizedGoogleCalendar(hasGoogleAuthorized);
  }, [hasGoogleAuthorized]);

  const [googleAuthorize, { isLoading: isGoogleAuthorizeLoading }] = useGoogleAuthorizeMutation();

  const handleAuthorizeGoogleCalendar = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      googleAuthorize(tokenResponse)
        .unwrap()
        .then(() => {
          handleOpenSnackbar("Successfully authorized Google Calendar", true);
          setIsAuthorizedGoogleCalendar(true);
        })
        .catch(() => {
          handleOpenSnackbar("Failed to authorize Google Calendar", false);
          setIsAuthorizedGoogleCalendar(false);
        });
    },
    onError: (error) => {
      setIsAuthorizedGoogleCalendar(false);
      console.error("Google Login Failed:", error);
    },
    scope: "https://www.googleapis.com/auth/calendar",
    flow: "auth-code",
    redirect_uri: window.location.origin,
    ux_mode: "popup",
  });

  return {
    isAuthorizedGoogleCalendar,
    handleAuthorizeGoogleCalendar,
    isGoogleAuthorizeLoading,
  };
};
