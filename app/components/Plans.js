"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { plans } from "../lib/data";

export default function Plans() {
  const [tab, setTab] = useState("individual");

  return (
    <>
          <div className="tabs">
            <button className={tab === "individual" ? "on" : ""} onClick={() => setTab("individual")}>Individual Plans</button>
            <button className={tab === "family" ? "on" : ""} onClick={() => setTab("family")}>Family Package</button>
          </div>
          <div className={`grid ${tab === "individual" ? "g4" : "g3"}`} style={{ textAlign: "left" }}>
            {plans[tab].map(([n, p, sub, f, hot, id]) => (
              <div className={`card plan ${hot ? "hot" : ""}`} key={n}>
                {hot && <span className="ribbon">Most Popular</span>}
                <h3>{n}</h3>
                <p>{sub}</p>
                <div className="price">${p}<small> /month</small></div>
                <p className="plan-tax">+ local tax, if any</p>
                <ul>{f.map((x) => <li key={x}><Check size={16} />{x}</li>)}</ul>
                <Link href={tab === "family" ? `/enroll?plan=regular&students=${id}` : `/enroll?plan=${id}`} className={`btn ${hot ? "btn-gold" : "btn-navy"}`}>Enroll Now</Link>
                <Link href="/free-trial" className="plan-trial">or start with a free trial</Link>
              </div>
            ))}
          </div>
    </>
  );
}
