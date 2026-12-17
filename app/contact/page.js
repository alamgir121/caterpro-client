"use client";
import { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState("");
  const send = (e) => { e.preventDefault(); e.target.reset(); setMsg("Thanks for your message."); };
  return (<form onSubmit={send} className="wrap !max-w-md space-y-3"><h1 className="text-4xl">Contact us</h1>
    <p>Email: support@example.com</p>
    <input className="field" required placeholder="Your name" />
    <input className="field" required type="email" placeholder="Your email" />
    <textarea className="field" required placeholder="Message" />
    <button className="btn">Send</button><p role="status">{msg}</p></form>);
}