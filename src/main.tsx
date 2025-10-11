import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { Auth0Provider } from "@auth0/auth0-react";
import { AuthConfig } from "./Auth/AuthConfig.ts";
import { SuspenseAppLoading } from "Common/Components/AppLoading.tsx";
import { Provider } from "react-redux";
import { store } from "./Store/Store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={<SuspenseAppLoading />}>
      <Auth0Provider {...AuthConfig}>
        <Provider store={store}>
          <App />
        </Provider>
      </Auth0Provider>
    </Suspense>
  </StrictMode>
);
