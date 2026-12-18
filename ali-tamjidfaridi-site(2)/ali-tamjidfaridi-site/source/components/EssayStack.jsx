"use client";

import { useRef, useState } from "react";
import {
  motion,
  Reorder,
  useDragControls,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Icon } from "./Icons";

const itemVariants = {
  hidden: () => ({
    opacity: 0,
    y: 28,
    scale: 0.97,
    transition: { duration: 0 },
  }),
  show: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
      delay: 0.08 * i,
    },
  }),
  dragging: {
    scale: 1.04,
    rotate: 1.4,
    zIndex: 6,
    transition: { type: "spring", stiffness: 420, damping: 24 },
  },
};

export default function EssayStack({ essays, showToast }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(essays.map((e) => e.id));
  const lastDrag = useRef(0);

  const open = (essay) => {
    if (Date.now() - lastDrag.current < 250) return;
    if (!essay.url) {
      showToast(
        `\u201C${essay.title}\u201D is a preview — paste its real link in the admin panel (/admin)`
      );
      return;
    }
    window.open(essay.url, "_blank", "noopener");
  };

  return (
    <Reorder.Group
      as="div"
      axis="y"
      values={order}
      onReorder={setOrder}
      className="essay-stack"
    >
      {order.map((id, i) => {
        const essay = essays.find((e) => e.id === id);
        return (
          <Card
            key={id}
            essay={essay}
            i={i}
            reduce={reduce}
            onOpen={open}
            markDragEnd={() => {
              lastDrag.current = Date.now();
            }}
          />
        );
      })}
    </Reorder.Group>
  );
}

function Card({ essay, i, reduce, onOpen, markDragEnd }) {
  const controls = useDragControls();
  const dragging = useRef(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });

  const tilt = (e) => {
    if (dragging.current || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
  };

  const untilt = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reorder.Item
      as="div"
      value={essay.id}
      className="essay-item"
      custom={i}
      variants={reduce ? undefined : itemVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-30px" }}
      whileDrag="dragging"
      drag={!reduce}
      dragListener={false}
      dragControls={controls}
      dragElastic={0.18}
      onDragStart={() => {
        dragging.current = true;
      }}
      onDragEnd={() => {
        dragging.current = false;
        markDragEnd();
      }}
      onTap={() => onOpen(essay)}
    >
      <motion.div
        className="essay-card"
        style={{
          rotateX: srx,
          rotateY: sry,
          transformPerspective: 900,
        }}
        onMouseMove={tilt}
        onMouseLeave={untilt}
      >
        <div className="essay-head">
          <span className="essay-index">{essay.index}</span>
          <span className="essay-tag">{essay.tag}</span>
          <button
            type="button"
            className="grab"
            aria-label={`Reorder ${essay.title}`}
            onPointerDown={(e) => {
              e.preventDefault();
              controls.start(e);
            }}
          >
            <Icon name="grab" />
          </button>
        </div>
        <h3 className="essay-title">{essay.title}</h3>
        <p className="essay-hook">{essay.hook}</p>
        <div className="essay-meta">
          <span>{essay.minutes} min read</span>
          <span className="essay-read">
            read
            <Icon name="up-right" size={20} />
          </span>
        </div>
      </motion.div>
    </Reorder.Item>
  );
}
