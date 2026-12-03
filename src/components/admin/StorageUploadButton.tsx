"use client";

import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { Upload } from "lucide-react";
import { useState } from "react";
import { getClientStorage } from "@/lib/firebase/client";

export function StorageUploadButton({
  folder,
  onUploaded,
}: {
  folder: string;
  onUploaded: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const storage = getClientStorage();
    if (!storage) return;

    setUploading(true);
    try {
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const storageRef = ref(storage, `public/${folder}/${safeName}`);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const url = await getDownloadURL(storageRef);
      onUploaded(url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <label className="inline-flex items-center gap-2 rounded-[2px] border border-[#3A3A3A] bg-[#292929] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F1EEE7] hover:border-[#F15B36] cursor-pointer">
      <Upload className="h-3.5 w-3.5 text-[#F15B36]" />
      <span>{uploading ? "UPLOADING..." : "UPLOAD IMAGE"}</span>
      <input
        type="file"
        accept="image/webp,image/jpeg,image/png,image/avif"
        onChange={handleFileChange}
        disabled={uploading}
        className="sr-only"
      />
    </label>
  );
}
