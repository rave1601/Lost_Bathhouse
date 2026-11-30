import Link from "next/link";
import { ArrowUpRight, Waves } from "lucide-react";

export default function Home() {
  return (
    <main className="home-shell">
      <div className="home-art" aria-hidden="true" />
      <header className="home-topbar"><Link className="wordmark" href="/"><Waves size={18} /> Bathhouse No. 8</Link><span>Open after dusk</span></header>
      <section className="home-card">
        <p className="eyebrow">A place between places</p>
        <h1>The lanterns are lit.</h1>
        <p>This is the front door. Take the winding path and see where it leads.</p>
        <Link className="primary-action" href="/lost-path">Find the lost bathhouse <ArrowUpRight size={16} /></Link>
      </section>
      <footer className="home-footer">Steam rises · The river listens</footer>
    </main>
  );
}
