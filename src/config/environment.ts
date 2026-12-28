import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

type DemoAccount = { username: string; password: string };
type DemoEnvironment = {
  name: string;
  baseURL: string;
  users: { standard: DemoAccount; locked: DemoAccount; invalid: DemoAccount };
};

const filePath = fileURLToPath(new URL("../../config/env.yaml", import.meta.url));

function getAccount(input: unknown, label: string): DemoAccount {
  if (!input || typeof input !== "object") throw new Error(`Missing account ${label} in env.yaml`);
  const value = input as Record<string, unknown>;
  if (typeof value.username !== "string" || !value.username ||
      typeof value.password !== "string" || !value.password) {
    throw new Error(`Invalid account ${label} in env.yaml`);
  }
  return { username: value.username, password: value.password };
}

function loadEnvironment(input: unknown): DemoEnvironment {
  if (!input || typeof input !== "object") throw new Error("env.yaml must be a YAML mapping");
  const obj = input as Record<string, unknown>;
  const users = obj.users as Record<string, unknown> | undefined;
  if (!users || typeof users !== "object") throw new Error("env.yaml must define demo users");
  const name = process.env.TEST_ENV ?? obj.name;
  const baseURL = process.env.BASE_URL ?? obj.baseURL;
  if (typeof name !== "string" || !name || typeof baseURL !== "string") {
    throw new Error("env.yaml must include a valid name and baseURL");
  }
  const url = new URL(baseURL);
  if (!["https:", "http:"].includes(url.protocol)) throw new Error("Invalid baseURL protocol");
  const standard = getAccount(users.standard, "standard");
  const locked = getAccount(users.locked, "locked");
  const invalid = getAccount(users.invalid, "invalid");
  standard.username = process.env.DEMO_USERNAME ?? standard.username;
  standard.password = process.env.DEMO_PASSWORD ?? standard.password;
  return { name, baseURL: url.origin, users: { standard, locked, invalid } };
}

export const appConfig = Object.freeze(loadEnvironment(parse(readFileSync(filePath, "utf8"))));
