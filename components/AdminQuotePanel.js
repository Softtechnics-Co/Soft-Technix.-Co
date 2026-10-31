"use client";

import { useState } from "react";
import { FiPlus, FiTrash2, FiDownload } from "react-icons/fi";

const emptyItem = { desc: "", qty: 1, price: 0 };

export default function AdminQuotePanel() {
  const [client, setClient] = useState({ name: "", email: "", project: "" });
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [docType, setDocType] = useState("Quotation");

  const updateItem = (idx, field, value) => {
    setItems((prev) =>
      prev.map((it, i) => (i === idx ? { ...it, [field]: value } : it))
    );
  };

  const addItem = () => setItems((prev) => [...prev, { ...emptyItem }]);
  const removeItem = (idx) => setItems((prev) => prev.filter((_, i) => i !== idx));

  const total = items.reduce((sum, it) => sum + Number(it.qty || 0) * Number(it.price || 0), 0);

  const loadImageAsBase64 = (url) =>
    new Promise((resolve, reject) => {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        resolve({ dataUrl: canvas.toDataURL("image/png"), width: img.width, height: img.height });
      };
      img.onerror = reject;
      img.src = url;
    });

  const generatePdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();

    try {
      const logo = await loadImageAsBase64("/logo.png");
      const logoH = 16;
      const logoW = (logo.width / logo.height) * logoH;
      doc.addImage(logo.dataUrl, "PNG", 14, 8, logoW, logoH);
      doc.setFontSize(20);
      doc.setTextColor(173, 80, 235);
      doc.text("Soft-Technix", 14 + logoW + 4, 20);
    } catch {
      doc.setFontSize(20);
      doc.setTextColor(173, 80, 235);
      doc.text("Soft-Technix", 14, 20);
    }

    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text("softtechnics.co@gmail.com  |  0315-1133634", 14, 27);

    doc.setDrawColor(173, 80, 235);
    doc.line(14, 32, 196, 32);

    doc.setFontSize(14);
    doc.setTextColor(20, 20, 20);
    doc.text(docType, 14, 42);

    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 42);

    doc.setFontSize(11);
    doc.text(`Client: ${client.name || "-"}`, 14, 52);
    doc.text(`Email: ${client.email || "-"}`, 14, 58);
    doc.text(`Project: ${client.project || "-"}`, 14, 64);

    let y = 78;
    doc.setFontSize(10);
    doc.setFillColor(173, 80, 235);
    doc.setTextColor(255, 255, 255);
    doc.rect(14, y - 6, 182, 8, "F");
    doc.text("Description", 16, y);
    doc.text("Qty", 130, y);
    doc.text("Price", 150, y);
    doc.text("Subtotal", 175, y);

    doc.setTextColor(20, 20, 20);
    y += 10;
    items.forEach((it) => {
      const subtotal = Number(it.qty || 0) * Number(it.price || 0);
      doc.text(String(it.desc || "-"), 16, y);
      doc.text(String(it.qty || 0), 130, y);
      doc.text(`Rs. ${Number(it.price || 0).toLocaleString()}`, 150, y);
      doc.text(`Rs. ${subtotal.toLocaleString()}`, 175, y);
      y += 8;
    });

    doc.setDrawColor(200, 200, 200);
    doc.line(14, y, 196, y);
    y += 10;
    doc.setFontSize(13);
    doc.setTextColor(173, 80, 235);
    doc.text(`Total: Rs. ${total.toLocaleString()}`, 150, y);

    y += 20;
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(
      "This is a starting estimate. Final scope and price will be confirmed before work begins.",
      14,
      y
    );

    doc.save(`${docType}-${client.name || "client"}.pdf`);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex gap-2">
        {["Quotation", "Invoice"].map((t) => (
          <button
            key={t}
            onClick={() => setDocType(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              docType === t ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-3 border border-violet/15 rounded-2xl p-6">
        <h3 className="font-semibold mb-1">Client Details</h3>
        <input
          value={client.name}
          onChange={(e) => setClient({ ...client, name: e.target.value })}
          placeholder="Client name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={client.email}
          onChange={(e) => setClient({ ...client, email: e.target.value })}
          placeholder="Client email"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={client.project}
          onChange={(e) => setClient({ ...client, project: e.target.value })}
          placeholder="Project name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
      </div>

      <div className="border border-violet/15 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Line Items</h3>
          <button
            onClick={addItem}
            className="flex items-center gap-1 text-sm text-violet hover:underline"
          >
            <FiPlus /> Add item
          </button>
        </div>
        <div className="space-y-3">
          {items.map((it, idx) => (
            <div key={idx} className="grid grid-cols-[1fr_60px_90px_auto] gap-2 items-center">
              <input
                value={it.desc}
                onChange={(e) => updateItem(idx, "desc", e.target.value)}
                placeholder="Item description"
                className="px-3 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
              />
              <input
                type="number"
                value={it.qty}
                onChange={(e) => updateItem(idx, "qty", e.target.value)}
                className="px-2 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
              />
              <input
                type="number"
                value={it.price}
                onChange={(e) => updateItem(idx, "price", e.target.value)}
                placeholder="Price"
                className="px-2 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
              />
              <button
                onClick={() => removeItem(idx)}
                className="text-red-500 hover:text-red-600"
                aria-label="Remove item"
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <p className="text-right font-semibold mt-4 text-violet">
          Total: Rs. {total.toLocaleString()}
        </p>
      </div>

      <button
        onClick={generatePdf}
        className="inline-flex items-center gap-2 bg-violet text-white px-6 py-3 rounded-full font-semibold hover:bg-violet-dark transition-colors"
      >
        <FiDownload /> Download {docType} PDF
      </button>
    </div>
  );
}
