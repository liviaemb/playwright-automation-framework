import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

type PublicDemoEnvironment = {
  name: string;
  baseURL: string;
  users: { standard: { username: string; password: string } };
};

const filePath = fileURLToPath(new URL("../../config/env.yaml", import.meta.url));
const parsed: unknown = parse(readFileSync(filePath, "utf8"));

function loadEnvironment(input: unknown): PublicDemoEnvironment {
  if (!input || typeof input !== "object") throw new Error("env.yaml must be a YAML mapping");
  const obj = input as Record<string, unknown>;
  const users = obj.users as Record<string, unknown> | undefined;
  const standard = users?.standard as Record<string, unknown> | undefined;
  const name = process.env.TEST_ENV ?? obj.name;
  const baseURL = process.env.BASE_URL ?? obj.baseURL;
  const username = process.env.DEMO_USERNAME ?? standard?.username;
  const password = process.env.DEMO_PASSWORD ?? standard?.password;
  if (
    typeof name !== "string" || !name ||
    typeof baseURL !== "string" ||
    typeof username !== "string" || !username ||
    typeof password !== "string" || !password
  ) {
    throw new Error("env.yaml requires name, baseURL and users.standard credentials");
  }
  const url = new URL(baseURL);
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Invalid baseURL protocol");
  return { name, baseURL: url.origin, users: { standard: { username, password } } };
}

export const appConfig = Object.freeze(loadEnvironment(parsed));
