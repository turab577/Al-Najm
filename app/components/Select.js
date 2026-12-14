"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

// Themed dropdown that replaces the native <select>. options: string[]
export default function Select({ value, onChange, options, label }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(Math.max(0, options.indexOf(value)));
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const pick = (o) => { onChange(o); setOpen(false); };
  const onKey = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      setHi((h) => (h + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open ? pick(options[hi]) : setOpen(true); }
  };

  return (
    <div className={`sel ${open ? "open" : ""}`} ref={ref}>
      <button type="button" className="sel-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={label}
        onClick={() => { setHi(Math.max(0, options.indexOf(value))); setOpen(!open); }} onKeyDown={onKey}>
        <span>{value}</span><ChevronDown size={18} />
      </button>
      {open && (
        <ul className="sel-list" role="listbox">
          {options.map((o, i) => (
            <li key={o} role="option" aria-selected={o === value} className={`${o === value ? "on" : ""} ${i === hi ? "hi" : ""}`}
              onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(o); }}>
              {o}{o === value && <Check size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
