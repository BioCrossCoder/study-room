import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { bearer, oneTimeToken } from "better-auth/plugins";
import { account, session, user, verification } from "@/models/auth";
import { db } from "./db";

const allowedEmails = (process.env.ALLOWED_EMAILS ?? "")
  .split(",")
  .map((item) => item.trim().toLowerCase())
  .filter(Boolean);

function isEmailAllowed(email: string) {
  return allowedEmails.includes(email.trim());
}

export const auth = betterAuth({
  appName: "Study Room Admin",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user, session, account, verification },
  }),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    validateUserInfo: ({ user: profile }) =>
      isEmailAllowed(profile.email ?? "")
        ? undefined
        : {
            error: "email_not_allowed",
            errorDescription: "This email is not allowed to access",
          },
  },
  plugins: [bearer(), oneTimeToken(), nextCookies()],
});
