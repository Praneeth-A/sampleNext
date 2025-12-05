// Central place for app-wide config (non-secret).
// For secrets use environment variables via process.env.*

const appConfig = {
  appName: "Sample Next App",
  environment: process.env.NEXT_PUBLIC_APP_ENV || "development",
};

export default appConfig;
