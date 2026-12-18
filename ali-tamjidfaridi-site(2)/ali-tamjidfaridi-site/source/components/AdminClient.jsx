"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, Reorder, useDragControls } from "framer-motion";
import Backdrop from "./Backdrop";
import { Icon } from "./Icons";

async function api(path, opts = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json };
}

const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function AdminClient() {
  const [phase, setPhase] = useState("checking"); // checking | login | ready
  const [loginPw, setLoginPw] = useState("");
  const [loginError, setLoginError] = useState("");
  const [defaultPw, setDefaultPw] = useState(false);
  const [data, setData] = useState(null);
  const [snapshot, setSnapshot] = useState("");
  const [saveState, setSaveState] = useState({ kind: "idle", msg: "" });
  const [newPw, setNewPw] = useState("");
  const loginPwRef = useRef(null);

  const load = useCallback(async () => {
    const { status, json } = await api("/api/admin/data");
    if (status === 401) {
      setPhase("login");
      return;
    }
    if (json.ok) {
      setData({ profile: json.profile, channels: json.channels, essays: json.essays });
      setSnapshot(JSON.stringify([json.profile, json.channels, json.essays]));
      setPhase("ready");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (phase === "login") {
      loginPwRef.current?.focus();
      api("/api/admin/bootstrap").then(({ json }) =>
        setDefaultPw(Boolean(json.usingDefault))
      );
    }
  }, [phase]);

  const login = async (e) => {
    e.preventDefault();
    setLoginError("");
    const { status, json } = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: loginPw }),
    });
    if (status === 200 && json.ok) {
      setLoginPw("");
      load();
    } else {
      setLoginError(json.error || "Login failed — try again.");
    }
  };

  const logout = async () => {
    await api("/api/admin/logout", { method: "POST" });
    setLoginPw("");
    setNewPw("");
    setPhase("login");
  };

  const save = async () => {
    setSaveState({ kind: "saving", msg: "Saving…" });
    const { status, json } = await api("/api/admin/data", {
      method: "PUT",
      body: JSON.stringify({
        profile: data.profile,
        channels: data.channels,
        essays: data.essays,
        newPassword: newPw.trim() || undefined,
      }),
    });
    if (status === 401) {
      setPhase("login");
      return;
    }
    if (json.ok) {
      const after = { profile: data.profile, channels: data.channels, essays: data.essays };
      setSnapshot(JSON.stringify([after.profile, after.channels, after.essays]));
      // Changing the password invalidates the session token, so refresh it
      // immediately by logging in with the new password.
      if (json.passwordChanged && newPw.trim()) {
        await api("/api/admin/login", {
          method: "POST",
          body: JSON.stringify({ password: newPw.trim() }),
        });
      }
      setNewPw("");
      setSaveState({
        kind: "saved",
        msg: json.passwordChanged
          ? "Saved — password updated. The site is live with your changes."
          : "Saved — the live site now shows your changes.",
      });
    } else {
      setSaveState({ kind: "error", msg: json.error || "Could not save — try again." });
    }
  };

  /* ---------- editing helpers ---------- */

  const setProfile = (patch) =>
    setData((d) => ({ ...d, profile: { ...d.profile, ...patch } }));

  const setChannel = (id, patch) =>
    setData((d) => ({
      ...d,
      channels: d.channels.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));

  const addChannel = () =>
    setData((d) => {
      const label = "New Link";
      let id = slugify(label) || "link";
      let n = 2;
      while (d.channels.some((c) => c.id === id)) id = `${slugify(label)}-${n++}`;
      return { ...d, channels: [...d.channels, { id, label, handle: "", href: null }] };
    });

  const removeChannel = (id) =>
    setData((d) => ({ ...d, channels: d.channels.filter((c) => c.id !== id) }));

  const setEssay = (id, patch) =>
    setData((d) => ({
      ...d,
      essays: d.essays.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));

  const addEssay = () =>
    setData((d) => {
      let id = "essay-new";
      let n = 2;
      while (d.essays.some((e) => e.id === id)) id = `essay-new-${n++}`;
      return {
        ...d,
        essays: [
          ...d.essays,
          { id, index: "", tag: "Essay", title: "Untitled essay", hook: "", minutes: 4, url: null },
        ],
      };
    });

  const removeEssay = (id) =>
    setData((d) => ({ ...d, essays: d.essays.filter((e) => e.id !== id) }));

  /* ---------- render ---------- */

  if (phase === "checking") {
    return (
      <main className="adm-page adm-login">
        <p className="adm-checking">Checking session…</p>
      </main>
    );
  }

  if (phase === "login") {
    return (
      <main className="page">
        <Backdrop />
        <div className="adm-page adm-login">
          <motion.form
            className="adm-card adm-login-card"
            onSubmit={login}
            initial={{ y: 26, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
          >
            <span className="adm-login-icon">
              <Icon name="lock" size={24} />
            </span>
            <h1 className="adm-login-title">Site admin</h1>
            <p className="adm-login-sub">
              Enter your admin password to edit the live site.
            </p>
            <input
              ref={loginPwRef}
              type="password"
              className="adm-input"
              placeholder="Admin password"
              value={loginPw}
              onChange={(e) => setLoginPw(e.target.value)}
            />
            {loginError && <p className="adm-status err">{loginError}</p>}
            <button type="submit" className="adm-btn-primary" disabled={!loginPw}>
              Unlock panel
            </button>
            {defaultPw && (
              <p className="adm-hint">
                First time? The default password is <strong>ali-admin-2026</strong> —
                change it right after logging in (Security card).
              </p>
            )}
            <a className="adm-backlink" href="/">← back to the site</a>
          </motion.form>
        </div>
      </main>
    );
  }

  const dirty =
    (data &&
      JSON.stringify([data.profile, data.channels, data.essays]) !== snapshot) ||
    newPw.trim() !== "";
  const order = data.essays.map((e) => e.id);

  return (
    <main className="page">
      <Backdrop />
      <div className="adm-page">
        <div className="adm-top">
          <h1 className="adm-title">Site admin</h1>
          <a className="adm-topbtn" href="/" target="_blank" rel="noreferrer">
            view site <Icon name="up-right" size={16} />
          </a>
          <button type="button" className="adm-topbtn" onClick={logout}>
            log out
          </button>
        </div>

        {/* ---------- profile ---------- */}
        <section className="adm-card">
          <h2>Profile</h2>
          <div className="adm-grid">
            <Field label="Full name" value={data.profile.name}
              onChange={(v) => setProfile({ name: v })} placeholder="Your name" />
            <Field label="Monogram initials" value={data.profile.initials}
              onChange={(v) => setProfile({ initials: v.toUpperCase() })} placeholder="AT" maxLength={4} />
          </div>
          <div className="adm-field" style={{ marginTop: 14 }}>
            <label>Role / tagline — shown under your name</label>
            <input className="adm-input" value={data.profile.role}
              onChange={(e) => setProfile({ role: e.target.value })}
              placeholder="MSc Student · Energy Systems" maxLength={80} />
          </div>
          <div className="adm-field" style={{ marginTop: 14 }}>
            <label>Bio — the short paragraph under your tagline</label>
            <textarea className="adm-input" value={data.profile.bio}
              onChange={(e) => setProfile({ bio: e.target.value })}
              placeholder="A couple of sentences about you" maxLength={400} />
          </div>
        </section>

        {/* ---------- channels ---------- */}
        <section className="adm-card">
          <h2>Connection channels</h2>
          <div className="adm-channels">
            {data.channels.map((c) => (
              <div key={c.id} className="adm-channel">
                <span className="adm-channel-icon">
                  <Icon name={c.id} size={20} />
                </span>
                <div className="adm-channel-fields">
                  <div className="adm-grid adm-grid-3">
                    <Field label="Label" value={c.label} placeholder="Instagram"
                      onChange={(v) => setChannel(c.id, { label: v })} />
                    <Field label="Handle / shown text" value={c.handle} placeholder="@your.handle"
                      onChange={(v) => setChannel(c.id, { handle: v })} />
                    <Field label="Link URL" value={c.href ?? ""} placeholder="https://… (empty = reminder toast)"
                      onChange={(v) => setChannel(c.id, { href: v })} />
                  </div>
                </div>
                <button type="button" className="adm-del" aria-label={`Delete ${c.label}`}
                  onClick={() => removeChannel(c.id)}>
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="adm-add" onClick={addChannel}>
            <Icon name="plus" size={18} /> add a channel
          </button>
          <p className="adm-hint">
            An id of <strong>email</strong> makes the tile copy-to-clipboard; other ids pick
            matching icons when available (instagram, telegram, whatsapp), anything else gets a link icon.
          </p>
        </section>

        {/* ---------- essays ---------- */}
        <section className="adm-card">
          <h2>Brief stories — drag the dots to reorder</h2>
          <Reorder.Group as="div" axis="y" values={order}
            onReorder={(newOrder) =>
              setData((d) => ({
                ...d,
                essays: newOrder.map((id) => d.essays.find((e) => e.id === id)),
              }))
            }
          >
            {data.essays.map((e, i) => (
              <EssayEditor
                key={e.id}
                essay={e}
                num={i}
                onChange={(patch) => setEssay(e.id, patch)}
                onRemove={() => removeEssay(e.id)}
              />
            ))}
          </Reorder.Group>
          <button type="button" className="adm-add" onClick={addEssay}>
            <Icon name="plus" size={18} /> add an essay card
          </button>
        </section>

        {/* ---------- security ---------- */}
        <section className="adm-card">
          <h2>Security</h2>
          <div className="adm-grid">
            <div className="adm-field">
              <label>New admin password (leave blank to keep current)</label>
              <input type="password" className="adm-input" value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="At least 6 characters" autoComplete="new-password" />
            </div>
          </div>
        </section>

        <footer className="adm-foot">
          Changes go live on the site the moment you save. Data file: data/store.json
        </footer>
      </div>

      {/* ---------- sticky save bar ---------- */}
      <div className="adm-savebar">
        <span className={`adm-status ${saveState.kind === "error" ? "err" : ""}`}>
          {saveState.msg}
        </span>
        {dirty && saveState.kind !== "saving" && (
          <span className="adm-dirty">unsaved changes</span>
        )}
        <motion.button
          type="button"
          className="adm-savebtn"
          onClick={save}
          disabled={!dirty || saveState.kind === "saving"}
          whileTap={{ scale: 0.95 }}
        >
          {saveState.kind === "saving" ? "saving…" : dirty ? "save changes" : "all saved"}
          {saveState.kind === "saved" && !dirty && <Icon name="check" size={18} />}
        </motion.button>
      </div>
    </main>
  );
}

function Field({ label, value, onChange, placeholder, maxLength, type = "text" }) {
  return (
    <div className="adm-field">
      <label>{label}</label>
      <input
        type={type}
        className="adm-input"
        value={value ?? ""}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function EssayEditor({ essay, num, onChange, onRemove }) {
  const controls = useDragControls();
  return (
    <Reorder.Item as="div" value={essay.id} className="adm-essay">
      <div className="adm-essay-head">
        <button type="button" className="adm-grab" aria-label="Reorder essay"
          onPointerDown={(e) => {
            e.preventDefault();
            controls.start(e);
          }}>
          <Icon name="grab" />
        </button>
        <span className="adm-essay-num">{String(num + 1).padStart(2, "0")}</span>
        <button type="button" className="adm-del" aria-label={`Delete ${essay.title}`}
          onClick={onRemove}>
          <Icon name="trash" size={18} />
        </button>
      </div>
      <div className="adm-grid">
        <Field label="Title" value={essay.title} placeholder="Essay title"
          onChange={(v) => onChange({ title: v })} />
        <Field label="Tag chip" value={essay.tag} placeholder="Energy"
          onChange={(v) => onChange({ tag: v })} />
      </div>
      <div className="adm-field" style={{ marginTop: 14 }}>
        <label>Hook — the one-line preview</label>
        <textarea className="adm-input" style={{ minHeight: 54 }} value={essay.hook}
          onChange={(e) => onChange({ hook: e.target.value })}
          placeholder="What should make someone want to read it?" maxLength={300} />
      </div>
      <div className="adm-grid" style={{ marginTop: 14 }}>
        <Field label="Link URL" value={essay.url ?? ""} placeholder="https://your-blog/post (empty = reminder toast)"
          onChange={(v) => onChange({ url: v })} />
        <Field label="Reading time (minutes)" type="number" min={1} max={120}
          value={String(essay.minutes ?? 4)}
          onChange={(v) => onChange({ minutes: parseInt(v, 10) || 4 })} />
      </div>
    </Reorder.Item>
  );
}
