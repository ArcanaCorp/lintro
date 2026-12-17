"use client";
import { useState } from "react";
const codes = "PE:51 CO:57 MX:52 CL:56 AR:54 EC:593 BO:591 BR:55 US:1 ES:34 VE:58 UY:598 PY:595 PA:507 CR:506 GT:502 HN:504 SV:503 NI:505 DO:1 CA:1 GB:44 FR:33 DE:49 IT:39".split(" ").map(s => s.split(":"));
const names = new Intl.DisplayNames(["es"], { type:"region" });
export default function PhoneInput({ value = "", onChange, id }) {
    const digits = String(value).replace(/\D/g,"");
    const match = [...codes].sort((a,b) => b[1].length-a[1].length).find(([,dial]) => digits.startsWith(dial));
    const [selected,setSelected] = useState(match?.[0] || "PE");
    const country = match && codes.find(([c]) => c === selected)?.[1] === match[1] ? selected : match?.[0] || selected;
    const dial = codes.find(([c]) => c === country)?.[1] || "51";
    const number = digits.startsWith(dial) ? digits.slice(dial.length) : digits;
    return <div className="phone-input-group">
        <select aria-label="Código de país" value={country} onChange={e => {
            const next = codes.find(([code]) => code === e.target.value);
            if (next) { setSelected(next[0]); onChange(next[1] + number); }
        }}>{codes.map(([code,prefix]) => <option key={code} value={code}>{code} +{prefix} · {names.of(code)}</option>)}</select>
        <input id={id} type="tel" inputMode="tel" value={number} placeholder="Número" onChange={e => onChange(dial + e.target.value.replace(/\D/g,"").slice(0,15-dial.length))}/>
    </div>;
}
