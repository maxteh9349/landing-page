"use client";

import { useEffect, useState } from "react";
import type { HeroContent, StatItem } from "@/types/content";

const DEFAULT: HeroContent = {
  badge: "",
  titleLine1: "",
  titleAccent: "",
  titleLine2: "",
  description: "",
  heroImage: "",
  whatsappNumber: "",
  stats: [],
};

export default function HeroEditor() {
  const [data, setData] = useState<HeroContent>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((c) => { setData(c.hero); setLoading(false); });
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hero: data }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateStat = (id: string, field: keyof StatItem, value: string) => {
    setData((prev) => ({
      ...prev,
      stats: prev.stats.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }));
  };

  if (loading) return <div className="text-gray-400 text-sm">Memuatkan...</div>;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Hero Section</h1>
          <p className="text-gray-500 text-sm mt-0.5">Bahagian utama di atas laman web.</p>
        </div>
        <SaveButton saving={saving} saved={saved} onClick={save} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <Field label="Badge / Tagline Atas" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Tajuk Baris 1" value={data.titleLine1} onChange={(v) => setData({ ...data, titleLine1: v })} />
          <Field label="Tajuk Aksen (warna emas)" value={data.titleAccent} onChange={(v) => setData({ ...data, titleAccent: v })} />
        </div>
        <Field label="Tajuk Baris 2" value={data.titleLine2} onChange={(v) => setData({ ...data, titleLine2: v })} />
        <Field label="Penerangan" value={data.description} onChange={(v) => setData({ ...data, description: v })} multiline />
        <Field label="Nombor WhatsApp (tanpa +)" value={data.whatsappNumber} onChange={(v) => setData({ ...data, whatsappNumber: v })} placeholder="60126932131" />

        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Statistik (3 angka di bawah)</p>
          <div className="space-y-3">
            {data.stats.map((stat) => (
              <div key={stat.id} className="grid grid-cols-2 gap-3">
                <Field label="Nilai" value={stat.value} onChange={(v) => updateStat(stat.id, "value", v)} />
                <Field label="Label" value={stat.label} onChange={(v) => updateStat(stat.id, "label", v)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, multiline, placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  const cls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50";
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {multiline ? (
        <textarea className={cls} rows={3} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      ) : (
        <input className={cls} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </div>
  );
}

function SaveButton({ saving, saved, onClick }: { saving: boolean; saved: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
        saved
          ? "bg-green-100 text-green-700"
          : "bg-[#14532d] hover:bg-[#0f3d21] text-white"
      } disabled:opacity-60`}
    >
      {saving ? "Menyimpan..." : saved ? "✓ Tersimpan!" : "Simpan"}
    </button>
  );
}
