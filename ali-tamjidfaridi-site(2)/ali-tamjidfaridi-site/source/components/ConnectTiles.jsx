"use client";

import { motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { Icon } from "./Icons";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      return true;
    } catch {
      return false;
    }
  }
}

export default function ConnectTiles({ channels, showToast }) {
  return (
    <div className="tiles">
      {channels.map((c, i) => {
        const inner = (
          <motion.a
            href={c.href ?? "#"}
            {...(c.href ? { target: "_blank", rel: "noreferrer" } : {})}
            className="tile"
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 20,
              delay: 0.07 * i,
            }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              if (c.id === "email") {
                e.preventDefault();
                copyText(c.handle).then((ok) =>
                  showToast(
                    ok
                      ? `${c.handle} copied to clipboard`
                      : `Copy failed — the address is ${c.handle}`
                  )
                );
              } else if (!c.href) {
                e.preventDefault();
                showToast(
                  `Add your ${c.label} link in the admin panel (\u2192 /admin) to make this tile live`
                );
              }
            }}
          >
            <span className="tile-icon">
              <Icon name={c.id} />
            </span>
            <span className="tile-text">
              <strong>{c.label}</strong>
              <em>{c.handle}</em>
            </span>
            <span className="tile-arrow">
              <Icon name="arrow" size={20} />
            </span>
          </motion.a>
        );

        return (
          <Magnetic key={c.id} strength={0.14} className="tile-magnet">
            {inner}
          </Magnetic>
        );
      })}
    </div>
  );
}
