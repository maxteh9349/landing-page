"use client";

import { useEffect, useState } from "react";
import type { ContactContent, BrandContent, FooterContent } from "@/types/content";

interface PageData {
  contact: ContactContent;
  brand: BrandContent;
  footer: FooterContent;
}

const DEFAULT_CONTACT: ContactContent = {
  phone: "", phoneName: "", email: "", address: "", hours: "", whatsappNumber: "", whatsappMessage: "",
};
const DEFAULT_BRAND: BrandContent = { logoImage: "", logoText: "D", companyName: "", tagline: "" };
const DEFAULT_FOOTER: FooterContent = { tagline: "", companyReg: "" };

export default function ContactEditor() {
  const [contact, setContact] = useState<ContactContent>(DEFAULT_CONTACT);
  const [brand, setBrand] = useState<BrandContent>(DEFAULT_BRAND);
  const [footer, setFooter] = useState<FooterContent>(DEFAULT_FOOTER);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((c: PageData) => {
        setContact(c.contact);
        setBrand(c.brand);
        setFooter(c.footer);
        setLoading(false);
      });
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contact, brand, footer }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div className="text-gray-400 text-sm">Memuatkan...</div>;

  const cls = "w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#14532d] text-sm bg-gray-50";

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Info Hubungi & Jenama</h1>
          <p className="text-gray-500 text-sm mt-0.5">Nombor telefon, email, alamat dan maklumat syarikat.</p>
        </div>
        <SaveButton saving={saving} saved={saved} onClick={save} />
      </div>

      {/* Contact */}
      <Section title="Maklumat Hubungi">
        <div className="grid grid-cols-2 gap-4">
          <F label="Nombor Telefon" value={contact.phone} onChange={(v) => setContact({ ...contact, phone: v })} placeholder="+60 12-693 2131" />
          <F label="Nama (Pic)" value={contact.phoneName} onChange={(v) => setContact({ ...contact, phoneName: v })} placeholder="Thass" />
        </div>
        <F label="Email" value={contact.email} onChange={(v) => setContact({ ...contact, email: v })} />
        <F label="Alamat" value={contact.address} onChange={(v) => setContact({ ...contact, address: v })} multiline />
        <F label="Waktu Operasi" value={contact.hours} onChange={(v) => setContact({ ...contact, hours: v })} />
        <div className="grid grid-cols-2 gap-4">
          <F label="Nombor WhatsApp (tanpa +)" value={contact.whatsappNumber} onChange={(v) => setContact({ ...contact, whatsappNumber: v })} />
          <F label="Mesej WhatsApp Default" value={contact.whatsappMessage} onChange={(v) => setContact({ ...contact, whatsappMessage: v })} />
        </div>
      </Section>

      {/* Brand */}
      <Section title="Jenama Syarikat">
        <div className="grid grid-cols-2 gap-4">
          <F label="Nama Syarikat" value={brand.companyName} onChange={(v) => setBrand({ ...brand, companyName: v })} />
          <F label="Tagline" value={brand.tagline} onChange={(v) => setBrand({ ...brand, tagline: v })} />
        </div>
        <F label="Huruf Logo (jika tiada gambar logo)" value={brand.logoText} onChange={(v) => setBrand({ ...brand, logoText: v })} placeholder="D" />
        <F label="URL Gambar Logo (dari bahagian Gambar)" value={brand.logoImage} onChange={(v) => setBrand({ ...brand, logoImage: v })} placeholder="/uploads/logo.png" />
      </Section>

      {/* Footer */}
      <Section title="Footer">
        <F label="Tagline Footer" value={footer.tagline} onChange={(v) => setFooter({ ...footer, tagline: v })} multiline />
        <F label="Nombor Pendaftaran Syarikat" value={footer.companyReg} onChange={(v) => setFooter({ ...footer, companyReg: v })} />
      </Section>
    </div>
  );

  function F({ label, value, onChange, multiline, placeholder }: {
    label: string; value: string; onChange: (v: string) => void; multiline?: boolean; placeholder?: string;
  }) {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {multiline
          ? <textarea rows={2} className={cls} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
          : <input className={cls} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />}
      </div>
    );
  }
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-4 space-y-4">
      <h2 className="font-semibold text-gray-700 text-sm border-b border-gray-100 pb-3">{title}</h2>
      {children}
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
