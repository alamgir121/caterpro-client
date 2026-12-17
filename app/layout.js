import "./globals.css";

import Nav from "@/components/Nav";
import Chat from "@/components/Chat";
export const metadata = { title: "CaterPro", description: "Book catering for your events" };
export default function Layout({ children }) {
  return (<html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=Figtree:wght@400;600&display=swap" /></head>
    <body className="font-sans"><Nav /><main className="min-h-[70vh]">{children}</main>
      <footer className="bg-leaf p-8 text-center text-white">CaterPro, catering for every gathering. © 2026</footer><Chat /></body></html>);
}
