"use client";
import dynamic from "next/dynamic";
import type { Point } from "@/components/map/HeritageMap";
const HeritageMap = dynamic(() => import("@/components/map/HeritageMap").then(m => m.HeritageMap), { ssr: false, loading: () => <div className="map-shell" /> });
export function MapClient(props: { points: Point[]; focus?: string }) { return <HeritageMap {...props} />; }
