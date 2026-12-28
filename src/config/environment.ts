const configuredUrl = process.env.BASE_URL ?? "https://www.saucedemo.com";

const parsed = new URL(configuredUrl);
if (!["http:", "https:"].includes(parsed.protocol)) {
  throw new Error("BASE_URL must use HTTP or HTTPS");
}

export const appConfig = Object.freeze({
  baseURL: parsed.origin,
});
