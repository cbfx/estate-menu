"use client";

import { useEffect, useState } from "react";
import styles from "../menu.module.css";

/** Press g to see the grid the menu stands on. */
export default function GridOverlay() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "g" && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) setOn((v) => !v);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  if (!on) return null;
  return (
    <div className={styles.grid} aria-hidden="true">
      {Array.from({ length: 15 * 8 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
