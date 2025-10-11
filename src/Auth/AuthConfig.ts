import { Auth0ProviderOptions } from "@auth0/auth0-react";

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
const audience = import.meta.env.VITE_AUTH0_AUDIENCE;
const redirectUri = window.location.origin;
const scope = import.meta.env.VITE_AUTH0_SCOPE;

export const AuthConfig: Auth0ProviderOptions = {
  domain: domain,
  clientId: clientId,
  authorizationParams: {
    redirect_uri: redirectUri,
    audience: audience,
    scope: scope,
  },
  useRefreshTokens: true,
};
