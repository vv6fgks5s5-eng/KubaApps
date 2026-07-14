window.authConfig = {
  apple: {
    clientId: "YOUR_APPLE_SERVICE_ID",
    redirectURI: "https://your-domain.com/auth/apple/callback",
    scope: "name email",
    responseMode: "fragment",
    responseType: "code id_token",
    state: "kuba-app"
  },
  google: {
    clientId: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
    scope: "openid profile email",
    plugin_name: "KubaApp"
  },
  app: {
    authEnabled: false
  }
};
