"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { House } from "lucide-react";

export function PersistentControls() {
  const router = useRouter();

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        router.replace("/");
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [router]);

  return (
    <div className="persistent-controls">
      <span className="world-label"><span className="status-dot" /> The old road ends here</span>
      <Link className="home-control" href="/" aria-label="Return home. Keyboard shortcut: Escape" aria-keyshortcuts="Escape">
        <House size={17} aria-hidden="true" />
        <span>Home <kbd>Esc</kbd></span>
      </Link>
    </div>
  );
}
