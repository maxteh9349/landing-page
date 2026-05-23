"use client";

import { useEffect, useState } from "react";
import type { TestimonialItem } from "@/types/content";

export default function TestimonialsEditor() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((c) => { setItems(c.testimonials); setLoading(false); });
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ testimonials: items }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const update = (id: string, field: keyof TestimonialItem, value: string | number) => {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const add = () => {
    const id = String(Date.now());
    setItems((prev) => [...prev, { id, name: "", role: "", initial: "", text: "", stars: 5 }]);
  };

  const remove = (id: string) => setItems((prev) => prev.filter((t) => t.id !== id));

  if (loading) return <div className="text-gray-400 text-sm">Memuatkan...</div>;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Ulasan Pelanggan</h1>
          <p className="text-gray-500 text-sm mt-0.5">Tambah atau edit testimoni pelanggan.</p>
        </div>
        <SaveButton saving={saving} saved={saved} onClick={save} />
      </div>

      <div className="space-y-4">
        {items.map((t, idx) => (
          <div key={t.id} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ulasan {idx + 1}</span>
              <button onClick={() => remove(t.id)} className="text-red-400 hover:text-red-600 text-xs font-medium">Padam</button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                  <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                    value={t.name} onChange={(e) => update(t.id, "name", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jawatan / Syarikat</label>
                  <input className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                    value={t.role} onChange={(e) => update(t.id, "role", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Huruf Awal</label>
                  <input maxLength={1} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                    value={t.initial} onChange={(e) => update(t.id, "initial", e.target.value.toUpperCase())} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ulasan</label>
                <textarea rows={3} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50 resize-none"
                  value={t.text} onChange={(e) => update(t.id, "text", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bintang (1–5)</label>
                <select className="px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                  value={t.stars} onChange={(e) => update(t.id, "stars", Number(e.target.value))}>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} ⭐</option>)}
                </select>
              </div>
            </div>
          </div>
        ))}
        <button onClick={add}
          className="w-full border-2 border-dashed border-gray-300 hover:border-[#14532d] text-gray-500 hover:text-[#14532d] rounded-2xl py-4 text-sm font-medium transition-colors duration-200">
          + Tambah Ulasan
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
