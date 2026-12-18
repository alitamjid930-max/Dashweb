import fs from "node:fs";
import path from "node:path";
import {
  profile as seedProfile,
  channels as seedChannels,
  essays as seedEssays,
} from "../app/content";

// The admin password lives in the store and can be changed from /admin.
// Change this default the first time you log in.
export const DEFAULT_ADMIN_PASSWORD = "ali-admin-2026";

function dataFile() {
  // On cloud runtimes DATA_DIR is a writable per-instance directory;
  // locally (dev / VPS) we keep the store inside the project's data/ folder.
  const dir = process.env.DATA_DIR || path.join(process.cwd(), "data");
  return path.join(dir, "store.json");
}

function seed() {
  return {
    profile: { ...seedProfile },
    channels: seedChannels.map((c) => ({ ...c })),
    essays: seedEssays.map((e) => ({ ...e })),
    adminPassword: DEFAULT_ADMIN_PASSWORD,
  };
}

export function readStore() {
  try {
    const saved = JSON.parse(fs.readFileSync(dataFile(), "utf8"));
    const base = seed();
    return {
      ...base,
      ...saved,
      profile: { ...base.profile, ...(saved.profile || {}) },
      channels: Array.isArray(saved.channels) ? saved.channels : base.channels,
      essays: Array.isArray(saved.essays) ? saved.essays : base.essays,
      adminPassword: saved.adminPassword || base.adminPassword,
    };
  } catch {
    return seed();
  }
}

export function writeStore(data) {
  const file = dataFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
}

/* ---------- validation helpers ---------- */

const str = (v, max) => String(v ?? "").trim().slice(0, max);

const slug = (s, fallback) => {
  const v = String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return v || fallback;
};

const urlOrNull = (v) => {
  const s = String(v ?? "").trim();
  if (!s) return null;
  const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  return withProto.slice(0, 300);
};

function uniqueId(base, used) {
  let id = base;
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

/**
 * Validates an admin-panel payload into a safe store shape.
 * Everything is trimmed, length-capped and id-deduplicated here,
 * so the public site can trust what it reads.
 */
export function sanitizeStoreInput(body, current) {
  const next = { ...current };

  next.profile = {
    name: str(body?.profile?.name, 60) || current.profile.name,
    initials: (str(body?.profile?.initials, 4) || current.profile.initials).toUpperCase(),
    role: str(body?.profile?.role, 80) || current.profile.role,
    bio: str(body?.profile?.bio, 400),
  };

  const usedChannelIds = new Set();
  next.channels = (Array.isArray(body?.channels) ? body.channels : [])
    .slice(0, 12)
    .map((c, i) => ({
      id: uniqueId(slug(c?.id || c?.label, `channel-${i + 1}`), usedChannelIds),
      label: str(c?.label, 40) || "Link",
      handle: str(c?.handle, 80),
      href: urlOrNull(c?.href),
    }));

  const usedEssayIds = new Set();
  next.essays = (Array.isArray(body?.essays) ? body.essays : [])
    .slice(0, 12)
    .map((e, i) => ({
      id: uniqueId(slug(e?.id || e?.title, `essay-${i + 1}`), usedEssayIds),
      index: String(i + 1).padStart(2, "0"),
      tag: str(e?.tag, 30) || "Essay",
      title: str(e?.title, 140) || `Untitled essay ${i + 1}`,
      hook: str(e?.hook, 300),
      minutes: Math.min(120, Math.max(1, parseInt(e?.minutes, 10) || 4)),
      url: urlOrNull(e?.url),
    }));

  if (body?.newPassword && String(body.newPassword).trim().length >= 6) {
    next.adminPassword = String(body.newPassword).trim().slice(0, 100);
  }

  return next;
}
