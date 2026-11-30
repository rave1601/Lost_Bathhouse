import type { Metadata } from "next";
import { SceneManager } from "@/components/SceneManager";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Lost Bathhouse | 404",
  description: "You have wandered off the path. A lantern is glowing in the mist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body><SceneManager /></body>
    </html>
  );
}
