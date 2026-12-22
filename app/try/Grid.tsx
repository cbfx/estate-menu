"use client";
import { useEffect, useState } from "react";
import s from "./try.module.css";
export default function Grid() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === "g" && !e.repeat) setOn((v) => !v); };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  return on ? <div className={s.grid}>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div> : null;
}
