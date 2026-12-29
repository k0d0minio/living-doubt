import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

import { sentryEnvironment } from "./lib/sentry";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* The browser's Sentry environment and release, fixed at build (the server reads them at run time). */
  env: {
    NEXT_PUBLIC_SENTRY_ENVIRONMENT: sentryEnvironment() ?? "",
    NEXT_PUBLIC_SENTRY_RELEASE: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  },
};

/* Source maps go up only when SENTRY_AUTH_TOKEN is set; without it the build sends nothing and does not fail. */
export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
  telemetry: false,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
});
