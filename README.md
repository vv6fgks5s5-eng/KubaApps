# KubaApps
A modern website about a virtual cat named Kuba with interactive features, quests, fishing, Meow Coins, and Premium.

## Authentication setup

### Google Sign-In
1. Create a Google Cloud project at https://console.cloud.google.com/.
2. Enable the Google Identity Services API.
3. Create OAuth 2.0 credentials for a web application.
4. Add the authorized JavaScript origin, for example: http://localhost:8000
5. Add the authorized redirect URI, for example: http://localhost:8000
6. Replace the placeholder client ID in auth-config.js with your real Google client ID.

### Sign in with Apple
1. Create or sign in to an Apple Developer account.
2. Configure Sign in with Apple for your app.
3. Create a Services ID and configure the redirect URI for your domain.
4. Replace the placeholder Apple service ID and redirect URI in auth-config.js.

## Notes
- The UI is prepared for real authentication only.
- The sign-in buttons currently show a placeholder status message until official credentials are configured.
