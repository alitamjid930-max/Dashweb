import { NextResponse } from "next/server";
import {
  readStore,
  writeStore,
  sanitizeStoreInput,
} from "../../../../lib/store";
import { isAuthed } from "../../../../lib/auth";

// GET — full editable content for the admin panel (auth required).
// The admin password itself is never sent to the client.
export async function GET() {
  if (!(await isAuthed())) {
    return NextResponse.json(
      { ok: false, error: "Not signed in." },
      { status: 401 }
    );
  }
  const { profile, channels, essays } = readStore();
  return NextResponse.json({ ok: true, profile, channels, essays });
}

// PUT — validate, sanitize and save the edited content (auth required).
export async function PUT(req) {
  if (!(await isAuthed())) {
    return NextResponse.json(
      { ok: false, error: "Not signed in." },
      { status: 401 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const current = readStore();
  const next = sanitizeStoreInput(body, current);
  writeStore(next);

  const { profile, channels, essays } = next;
  return NextResponse.json({
    ok: true,
    passwordChanged: next.adminPassword !== current.adminPassword,
    profile,
    channels,
    essays,
  });
}
