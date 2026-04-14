function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export const env = {
  googleCalendarId: () => getEnv("GOOGLE_CALENDAR_ID"),
  googleClientEmail: () => getEnv("GOOGLE_CLIENT_EMAIL"),
  googlePrivateKey: () => getEnv("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n"),
  pocketbaseUrl: () => getEnv("POCKETBASE_URL"),
  pocketbaseAdminEmail: () => getEnv("POCKETBASE_ADMIN_EMAIL"),
  pocketbaseAdminPassword: () => getEnv("POCKETBASE_ADMIN_PASSWORD")
};
