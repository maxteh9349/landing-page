"use client";

import { useEffect, useState } from "react";
import type { ServiceItem } from "@/types/content";

export default function ServicesEditor() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((c) => { setServices(c.services); setLoading(false); });
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const update = (id: string, field: keyof ServiceItem, value: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const addService = () => {
    const newId = String(Date.now());
    setServices((prev) => [...prev, { id: newId, title: "Servis Baru", desc: "" }]);
  };

  const removeService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  if (loading) return <div className="text-gray-400 text-sm">Memuatkan...</div>;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Senarai Servis</h1>
          <p className="text-gray-500 text-sm mt-0.5">Edit, tambah atau padam servis yang ditawarkan.</p>
        </div>
        <SaveButton saving={saving} saved={saved} onClick={save} />
      </div>

      <div className="space-y-4">
        {services.map((svc, idx) => (
          <div key={svc.id} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Servis {idx + 1}</span>
              <button
                onClick={() => removeService(svc.id)}
                className="text-red-400 hover:text-red-600 text-xs font-medium transition-colors"
              >
                Padam
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Servis</label>
                <input
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50"
                  value={svc.title}
                  onChange={(e) => update(svc.id, "title", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Penerangan</label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50 resize-none"
                  value={svc.desc}
                  onChange={(e) => update(svc.id, "desc", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addService}
          className="w-full border-2 border-dashed border-gray-300 hover:border-[#14532d] text-gray-500 hover:text-[#14532d] rounded-2xl py-4 text-sm font-medium transition-colors duration-200"
        >
          + Tambah Servis
        </button>
      </div>
    </div>
  );
}

function SaveButton({ saving, saved, onClick }: { saving: boolean; saved: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
        saved ? "bg-green-100 text-green-700" : "bg-[#14532d] hover:bg-[#0f3d21] text-white"
      } disabled:opacity-60`}
    >
      {saving ? "Menyimpan..." : saved ? "✓ Tersimpan!" : "Simpan"}
    </button>
  );
}
