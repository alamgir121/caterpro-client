"use client";
import { jsPDF } from "jspdf";

export default function Quotation({ b }) {
  function download() {
    const doc = new jsPDF();
    const lines = ["CaterPro Quotation", `Booking: ${b._id}`, `Customer: ${b.customerName}`, `Package: ${b.package.name}`,
      `Date: ${b.eventDate.slice(0, 10)}`, `Location: ${b.location}`, `Guests: ${b.guests}`,
      `Price per person: ${b.package.price} BDT`, `Total: ${b.total} BDT`, "", "Menu:", ...b.package.menu.map((m) => `- ${m.name} (${m.category})`)];
    let y = 20;
    for (const line of lines.flatMap((l) => doc.splitTextToSize(l, 180))) {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(line, 15, y); y += 8;
    }
    doc.save(`quotation-${b._id}.pdf`);
  }
  return <button className="btn" onClick={download}>Download quotation (PDF)</button>;
}