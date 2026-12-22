import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu",
  description: "Coffee menu",
};

// For a minute after a deploy some servers still lack the new files, so the shop screen can load a page without its
// styles or code. AutoRefresh can't help: the page is already the new version, or its code never started. This is
// inline, so it always arrives. While anything is missing it reloads every 10 seconds, but only when the site answers.
// (A stylesheet that 404s still gets a sheet, with no rules in it.)
const recover = `setInterval(function () {
  if (document.readyState !== "complete") return;
  var ok = window.__menuRunning === true;
  document.querySelectorAll('link[rel="stylesheet"]').forEach(function (l) {
    if (l.href.indexOf(location.origin) === 0 && !(l.sheet && l.sheet.cssRules.length)) ok = false;
  });
  if (!ok) fetch("/api/version", { cache: "no-store" }).then(function (r) { if (r.ok) location.reload(); }).catch(function () {});
}, 10000);`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: recover }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
