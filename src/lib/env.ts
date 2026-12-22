import "server-only";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

export const env = {
  get mongoUri() {
    return required("MONGODB_URI");
  },
  get sessionSecret() {
    const secret = required("SESSION_SECRET");
    if (secret.length < 32) {
      throw new Error("SESSION_SECRET must be at least 32 characters long.");
    }
    return secret;
  },
  get appUrl() {
    return (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  },
  /** Where admin alerts (new consultant, new lead) are delivered. */
  get adminNotifyEmail() {
    return process.env.ADMIN_NOTIFY_EMAIL ?? "";
  },
  get supportEmail() {
    return process.env.SUPPORT_EMAIL ?? "";
  },
  get isProd() {
    return process.env.NODE_ENV === "production";
  },
};
