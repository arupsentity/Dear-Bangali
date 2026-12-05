import Link from "next/link";
import { SearchBox } from "@/components/ui/SearchBox";
export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: "5rem var(--gutter)" }}>
      <p className="eyebrow">404<span className="bn" lang="bn">পাতাটি পাওয়া যায়নি</span></p>
      <h1>This page could not be found</h1>
      <p className="lede measure">It may have moved, or it may still be in our research queue. Try searching:</p>
      <div style={{ maxWidth: 640 }}><SearchBox placeholder="Search surnames, names, history, temples…" /></div>
      <p style={{ marginTop: "2rem" }}><Link href="/">Return home</Link></p>
    </div>
  );
}
