import crypto from "node:crypto";
import { cookies } from "next/headers";
import { readStore } from "./store";

export const COOKIE = "admin_token";

// Token = hash of the current password, so changing the password
// in the panel automatically invalidates old sessions.
export function tokenFor(password) {
  return crypto
    .createHash("sha256")
    .update(`ali-admin::${password}::v1`)
    .digest("hex");
}

export async function isAuthed() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const { adminPassword } = readStore();
  return token === tokenFor(adminPassword);
}
