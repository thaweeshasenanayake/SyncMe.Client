import { ThemeProvider } from "Theme/ThemeProvider";
import AuthWrapper from "./Auth/AuthWrapper";
import AuthLayout from "Layout/AuthLayout";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  return (
    <ThemeProvider>
      <AuthWrapper>
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
          <AuthLayout />
        </GoogleOAuthProvider>
      </AuthWrapper>
    </ThemeProvider>
  );
}

export default App;
