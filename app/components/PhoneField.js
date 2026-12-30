"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";

const flag = (iso) => String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0)));

function buildCountries() {
  let names;
  try { names = new Intl.DisplayNames(["en"], { type: "region" }); } catch { names = null; }
  return getCountries()
    .map((iso) => ({ iso, code: `+${getCountryCallingCode(iso)}`, name: names?.of(iso) || iso, flag: flag(iso) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Country code picker (every country, searchable) + phone number input.
export default function PhoneField({ country, onCountry, value, onChange }) {
  const all = useMemo(buildCountries, []);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const wrap = useRef(null), search = useRef(null), list = useRef(null);
  const current = all.find((c) => c.iso === country) || all.find((c) => c.iso === "US");

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase().replace(/^\+/, "");
    if (!t) return all;
    return all.filter((c) => c.name.toLowerCase().includes(t) || c.iso.toLowerCase() === t || c.code.slice(1).startsWith(t));
  }, [q, all]);

  useEffect(() => {
    const close = (e) => !wrap.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  useEffect(() => {
    if (!open) return;
    setQ("");
    setHi(Math.max(0, all.findIndex((c) => c.iso === current.iso)));
    setTimeout(() => search.current?.focus(), 0);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setHi(0); }, [q]);
  useEffect(() => { list.current?.children[hi]?.scrollIntoView({ block: "nearest" }); }, [hi, open, shown]);

  const pick = (c) => { onCountry(c.iso); setOpen(false); };
  const onKey = (e) => {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, shown.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); if (shown[hi]) pick(shown[hi]); }
  };

  return (
    <div className="phone" ref={wrap}>
      <div className={`sel cc ${open ? "open" : ""}`}>
        <button type="button" className="sel-btn" aria-haspopup="listbox" aria-expanded={open}
          aria-label={`Country code: ${current.name} ${current.code}`} onClick={() => setOpen(!open)}
          onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}>
          <span className="cc-val"><span className="cc-flag" aria-hidden>{current.flag}</span>{current.code}</span><ChevronDown size={18} />
        </button>
        {open && (
          <div className="cc-pop">
            <div className="cc-search"><Search size={16} />
              <input ref={search} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
                placeholder="Search country or code" aria-label="Search country or code" autoComplete="off" />
            </div>
            <ul className="cc-list" role="listbox" ref={list}>
              {!shown.length && <li className="cc-none">No country found</li>}
              {shown.map((c, i) => (
                <li key={c.iso} role="option" aria-selected={c.iso === current.iso}
                  className={`${i === hi ? "hi" : ""} ${c.iso === current.iso ? "on" : ""}`}
                  onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(c); }}>
                  <span className="cc-flag" aria-hidden>{c.flag}</span>
                  <span className="cc-name">{c.name}</span>
                  <span className="cc-code">{c.code}</span>
                  {c.iso === current.iso && <Check size={15} />}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <input required type="tel" inputMode="tel" maxLength={20} value={value} onChange={onChange}
        placeholder="Phone number" autoComplete="tel-national" aria-label="Phone number" />
    </div>
  );
}
