"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LMap, LayerGroup } from "leaflet";

export type Point = { key: string; title: string; titleBn?: string; path: string; lat: number; lng: number; approximate: boolean; category: string; period?: string; tradition?: string; district?: string };
const COLORS: Record<string, string> = { Temples: "#A95F43", "Ancient Bengal": "#8a6a2c", Personalities: "#3d5a80", Dynasties: "#511E2A" };

export function HeritageMap({ points, focus }: { points: Point[]; focus?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const [cat, setCat] = useState(""); const [period, setPeriod] = useState(""); const [trad, setTrad] = useState(""); const [district, setDistrict] = useState("");
  const opts = (f: (p: Point) => string | undefined) => [...new Set(points.map(f).filter(Boolean) as string[])].sort();
  const shown = useMemo(() => points.filter(p => (!cat || p.category === cat) && (!period || p.period === period) && (!trad || p.tradition === trad) && (!district || p.district === district)), [points, cat, period, trad, district]);

  useEffect(() => {
    let cancelled = false;
    import("leaflet").then(L => {
      if (cancelled || !el.current || map.current) return;
      map.current = L.map(el.current, { scrollWheelZoom: false }).setView([23.6, 89.2], 7);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(map.current);
      layer.current = L.layerGroup().addTo(map.current);
      draw(L);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { import("leaflet").then(L => draw(L)); /* redraw on filter */ }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps

  function draw(L: typeof import("leaflet")) {
    if (!map.current || !layer.current) return;
    layer.current.clearLayers();
    for (const p of shown) {
      const m = L.circleMarker([p.lat, p.lng], { radius: p.key === focus ? 11 : 7, color: "#38151F", weight: 1.5, fillColor: COLORS[p.category] ?? "#C6A15B", fillOpacity: .85, dashArray: p.approximate ? "3 3" : undefined });
      const div = document.createElement("div");
      const a = document.createElement("a"); a.href = p.path; a.textContent = p.title; a.style.fontWeight = "600";
      div.append(a);
      if (p.titleBn) { const s = document.createElement("div"); s.lang = "bn"; s.textContent = p.titleBn; div.append(s); }
      const meta = document.createElement("div"); meta.style.fontSize = "12px"; meta.textContent = `${p.category}${p.district ? " · " + p.district : ""} · ${p.approximate ? "approximate location" : "verified location"}`; div.append(meta);
      m.bindPopup(div); m.addTo(layer.current);
      if (p.key === focus) { map.current.setView([p.lat, p.lng], 10); m.openPopup(); }
    }
  }

  const sel = (id: string, label: string, v: string, set: (s: string) => void, list: string[]) => (
    <div className="field"><label htmlFor={id}>{label}</label><select id={id} value={v} onChange={e => set(e.target.value)}><option value="">All</option>{list.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
  );
  return (
    <div className="map-layout">
      <div>
        {sel("m-cat", "Category", cat, setCat, opts(p => p.category))}
        {sel("m-period", "Historical period", period, setPeriod, opts(p => p.period))}
        {sel("m-trad", "Religious tradition", trad, setTrad, opts(p => p.tradition))}
        {sel("m-dist", "District", district, setDistrict, opts(p => p.district))}
        <p className="small muted" aria-live="polite">{shown.length} places shown. Dashed outlines mark approximate coordinates awaiting verification.</p>
        <ul className="small" style={{ listStyle: "none", padding: 0 }}>{Object.entries(COLORS).map(([k, c]) => <li key={k}><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 5, background: c, marginRight: 6 }} />{k}</li>)}</ul>
      </div>
      <div ref={el} className="map-shell" role="region" aria-label="Interactive map of heritage places in Bengal" />
    </div>
  );
}
