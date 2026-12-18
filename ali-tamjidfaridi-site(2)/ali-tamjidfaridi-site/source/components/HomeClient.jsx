"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Backdrop from "./Backdrop";
import Monogram from "./Monogram";
import ConnectTiles from "./ConnectTiles";
import EssayStack from "./EssayStack";
import { Icon } from "./Icons";

export default function HomeClient({ profile, channels, essays }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const showToast = (msg) => {
    setToast({ msg, key: Date.now() });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };

  return (
    <main className="page">
      <Backdrop />

      <div className="col">
        <header className="hero">
          <Monogram name={profile.name} initials={profile.initials} />

          <h1 className="name" aria-label={profile.name}>
            {profile.name.split("").map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                style={{ display: "inline-block", transformOrigin: "50% 100%" }}
                initial={{ y: 30, opacity: 0, rotateX: 45 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 16,
                  delay: 0.25 + i * 0.045,
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </h1>

          <motion.svg
            className="squiggle"
            viewBox="0 0 240 20"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M4 11 C 36 3, 70 15, 106 9 S 180 5, 236 10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.05, duration: 0.9, ease: "easeInOut" }}
            />
          </motion.svg>

          <motion.p
            className="role"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 18,
              delay: 0.72,
            }}
          >
            {profile.role}
          </motion.p>

          <motion.p
            className="bio"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 18,
              delay: 0.85,
            }}
          >
            {profile.bio}
          </motion.p>

          <motion.div
            className="scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 6, 0] }}
            transition={{
              opacity: { delay: 1.7, duration: 0.5 },
              y: {
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.7,
              },
            }}
          >
            explore
            <Icon name="chevron" size={20} />
          </motion.div>
        </header>

        <motion.section
          className="section"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        >
          <div className="sec-label">
            <span className="sec-num">01</span>
            <span className="sec-word">find me</span>
            <span className="sec-line" />
          </div>
          <ConnectTiles channels={channels} showToast={showToast} />
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        >
          <div className="sec-label">
            <span className="sec-num">02</span>
            <span className="sec-word">brief stories</span>
            <span className="sec-line" />
          </div>
          <p className="sec-note">
            drag the dots to shuffle the stack · tap a card to read
          </p>
          <EssayStack essays={essays} showToast={showToast} />
        </motion.section>

        <footer className="foot">
          © 2026 {profile.name} — all thoughts eventually become essays.{" "}
          <a href="/admin" className="foot-admin">
            admin
          </a>
        </footer>
      </div>

      <div className="toast-anchor">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.key}
              className="toast"
              initial={{ y: 70, opacity: 0, scale: 0.85 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
            >
              {toast.msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
