"use client";
import { useEffect, useState } from "react";
type Row = { tld: string; years: number; register: number | null; transfer: number | null; renew: number | null };
const snapshot: Row[] = [
  { tld: "com", years: 1, register: 17370, transfer: 17370, renew: 18767 },
  { tld: "com.ng", years: 1, register: 7208, transfer: 7208, renew: 7536 },
  { tld: "ng", years: 1, register: 15089, transfer: 15089, renew: 15745 },
  { tld: "org", years: 1, register: 19233, transfer: 19233, renew: 20009 },
  { tld: "net", years: 1, register: 20319, transfer: 20319, renew: 21251 },
  { tld: "shop", years: 1, register: 3760, transfer: 54656, renew: 57118 },
  { tld: "online", years: 1, register: 10851, transfer: 47328, renew: 49501 },
  { tld: "dev", years: 1, register: 17387, transfer: 22148, renew: 22148 },
];
const updatedPrices = new Map(snapshot.filter(row => ["com", "org", "net", "online"].includes(row.tld)).map(row => [row.tld, row]));
const format = (amount: number | null) => amount === null ? "—" : `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 2 }).format(amount)}`;
export function DomainPricing() {
 const [rows, setRows] = useState(snapshot); const [live, setLive] = useState(false);
 useEffect(() => { const controller = new AbortController(); fetch("/api/domain-pricing", { signal: controller.signal }).then(async response => { if (!response.ok) return; const result = await response.json(); if (Array.isArray(result.rows) && result.rows.length) { const liveRows = new Map<string, Row>(result.rows.map((row: Row) => [row.tld, row])); setRows(snapshot.map(row => updatedPrices.get(row.tld) ?? liveRows.get(row.tld) ?? row)); setLive(true); } }).catch(() => {}); return () => controller.abort(); }, []);
 return <div className="domain-pricing-wrap"><div className="wh-table-wrap"><table className="domain-pricing-table"><thead><tr><th scope="col">TLD</th><th scope="col">Years</th><th scope="col">Register</th><th scope="col">Transfer</th><th scope="col">Renew</th></tr></thead><tbody>{rows.map(row => <tr key={row.tld}><th scope="row">.{row.tld}</th><td>{row.years} year</td><td>{format(row.register)}</td><td>{format(row.transfer)}</td><td>{format(row.renew)}</td></tr>)}</tbody></table></div><p className="domain-pricing-caption">{live ? "Some prices are supplied by WHMCS. See the domain pricing page for current rates." : "Prices may change. See the domain pricing page for current rates."}</p></div>;
}
