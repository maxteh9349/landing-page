"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ImageFile {
  filename: string;
  url: string;
}

export default function ImagesEditor() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const loadImages = () => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((data) => { setImages(data); setLoading(false); });
  };

  useEffect(() => { loadImages(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();

    if (res.ok) {
      loadImages();
    } else {
      setError(data.error || "Upload gagal");
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  const deleteImage = async (filename: string) => {
    if (!confirm(`Padam gambar ${filename}?`)) return;
    await fetch("/api/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename }),
    });
    loadImages();
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Gambar & Media</h1>
        <p className="text-gray-500 text-sm mt-0.5">Muat naik gambar dan salin URL untuk digunakan di bahagian lain.</p>
      </div>

      {/* Upload Zone */}
      <div
        className="border-2 border-dashed border-gray-300 hover:border-[#14532d] rounded-2xl p-8 text-center cursor-pointer transition-colors duration-200 bg-white mb-6"
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        {uploading ? (
          <div className="text-gray-500 text-sm">Sedang memuat naik...</div>
        ) : (
          <>
            <div className="text-4xl mb-3">🖼️</div>
            <p className="text-gray-700 font-medium text-sm">Klik untuk muat naik gambar</p>
            <p className="text-gray-400 text-xs mt-1">JPG, PNG, WebP, GIF — maksimum 5 MB</p>
          </>
        )}
      </div>

      {error && <p className="text-red-500 text-sm bg-red-50 px-4 py-3 rounded-xl mb-4">{error}</p>}

      {/* Image Grid */}
      {loading ? (
        <div className="text-gray-400 text-sm">Memuatkan gambar...</div>
      ) : images.length === 0 ? (
        <div className="text-center py-12 text-gray-400 text-sm bg-white rounded-2xl border border-gray-200">
          Tiada gambar lagi. Muat naik gambar pertama anda.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.filename} className="bg-white rounded-2xl border border-gray-200 overflow-hidden group">
              <div className="relative aspect-video bg-gray-100">
                <Image src={img.url} alt={img.filename} fill className="object-cover" />
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-500 truncate mb-2">{img.filename}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyUrl(img.url)}
                    className={`flex-1 text-xs py-1.5 px-2 rounded-lg font-medium transition-colors duration-150 ${
                      copied === img.url
                        ? "bg-green-100 text-green-700"
                        : "bg-[#14532d] text-white hover:bg-[#0f3d21]"
                    }`}
                  >
                    {copied === img.url ? "✓ Disalin" : "Salin URL"}
                  </button>
                  <button
                    onClick={() => deleteImage(img.filename)}
                    className="text-xs py-1.5 px-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 font-medium transition-colors duration-150"
                  >
                    Padam
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Usage tip */}
      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-800">
        <p className="font-semibold mb-1">Cara guna gambar:</p>
        <ol className="list-decimal list-inside space-y-1 text-amber-700">
          <li>Muat naik gambar di sini</li>
          <li>Klik &ldquo;Salin URL&rdquo; untuk dapatkan pautan gambar</li>
          <li>Tampal URL tersebut di bahagian <strong>Hubungi</strong> (untuk logo) atau <strong>Hero</strong> (untuk gambar hero)</li>
        </ol>
      </div>
    </div>
  );
}
