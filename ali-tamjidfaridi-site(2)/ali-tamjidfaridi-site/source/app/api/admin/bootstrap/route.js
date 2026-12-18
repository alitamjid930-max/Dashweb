import { NextResponse } from "next/server";
import { readStore, DEFAULT_ADMIN_PASSWORD } from "../../../../lib/store";

// Tells the login screen whether the password is still the factory
// default, so the hint can be hidden once a real password is set.
// It never reveals the password itself.
export async function GET() {
  const { adminPassword } = readStore();
  return NextResponse.json({ usingDefault: adminPassword === DEFAULT_ADMIN_PASSWORD });
}
