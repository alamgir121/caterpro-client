import "./globals.css";
import { Toaster } from "react-hot-toast";
import Notifier from "@/components/Notifier";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat";
export const metadata = { title: "CaterPro", description: "Book catering for your events" };
export default function Layout({ children }) {
  return (<html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=Figtree:wght@400;600&display=swap" /></head>
    <body className="font-sans"><Nav /><main className="min-h-[70vh]">{children}</main>
      <Toaster position="top-center" />
            <Notifier />
      <Footer /><Chat /></body></html>);
}
