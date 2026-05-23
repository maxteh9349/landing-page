"use client";

import { useEffect, useState } from "react";
import type { WhyUsContent, ReasonItem } from "@/types/content";

const DEFAULT: WhyUsContent = { intro: "", whatsappNumber: "", reasons: [] };

export default function WhyUsEditor() {
  const [data, setData] = useState<WhyUsContent>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((c) => { setData(c.whyUs); setLoading(false); });
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ whyUs: data }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateReason = (id: string, field: keyof ReasonItem, value: string) => {
    setData((prev) => ({
      ...prev,
      reasons: prev.reasons.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    }));
  };

  const addReason = () => {
    const id = String(Date.now());
    const num = String(data.reasons.length + 1).padStart(2, "0");
    setData((prev) => ({
      ...prev,
      reasons: [...prev.reasons, { id, number: num, title: "Sebab Baru", desc: "" }],
    }));
  };

  const removeReason = (id: string) => {
    setData((prev) => ({ ...prev, reasons: prev.reasons.filter((r) => r.id !== id) }));
  };

  if (loading) return <div className="text-gray-400 text-sm">Memuatkan...</div>;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Kenapa Pilih Kami</h1>
          <p className="text-gray-500 text-sm mt-0.5">Seksyen sebab-sebab memilih DEFA.</p>
        </div>
        <SaveButton saving={saving} saved={saved} onClick={save} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teks Pengenalan</label>
          <textarea
            rows={3}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50 resize-none"
            value={data.intro}
            onChange={(e) => setData({ ...data, intro: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombor WhatsApp (tanpa +)</label>
          <input
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
            value={data.whatsappNumber}
            onChange={(e) => setData({ ...data, whatsappNumber: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-4">
        {data.reasons.map((reason, idx) => (
          <div key={reason.id} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sebab {idx + 1}</span>
              <button onClick={() => removeReason(reason.id)} className="text-red-400 hover:text-red-600 text-xs font-medium">Padam</button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombor (cth: 01)</label>
                  <input
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                    value={reason.number}
                    onChange={(e) => updateReason(reason.id, "number", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tajuk</label>
                  <input
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                    value={reason.title}
                    onChange={(e) => updateReason(reason.id, "title", e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Penerangan</label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50 resize-none"
                  value={reason.desc}
                  onChange={(e) => updateReason(reason.id, "desc", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addReason}
          className="w-full border-2 border-dashed border-gray-300 hover:border-[#14532d] text-gray-500 hover:text-[#14532d] rounded-2xl py-4 text-sm font-medium transition-colors duration-200"
        >
          + Tambah Sebab
        </button>
      </div>
    </div>
  );
}

function SaveButton({ saving, saved, onClick }: { saving: boolean; saved: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={saving}
      className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${saved ? "bg-green-100 text-green-700" : "bg-[#14532d] hover:bg-[#0f3d21] text-white"} disabled:opacity-60`}>
      {saving ? "Menyimpan..." : saved ? "✓ Tersimpan!" : "Simpan"}
    </button>
  );
}
