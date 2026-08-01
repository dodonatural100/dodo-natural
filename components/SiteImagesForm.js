"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upload } from "@vercel/blob/client";
import { updateSiteImage } from "@/lib/actions/settings";

const SLOTS = [
  { key: "hero_image", label: "Homepage Hero Banner", hint: "Wide image, shows behind the homepage headline." },
  { key: "category_image_hair-care", label: "Hair Care Category Photo" },
  { key: "category_image_body-care", label: "Body Care Category Photo" },
  { key: "category_image_face-care", label: "Face Care Category Photo" },
  { key: "category_image_ingredients", label: "Ingredients Category Photo" },
];

function ImageRow({ slot, currentUrl }) {
  const router = useRouter();
  const [preview, setPreview] = useState(currentUrl || null);
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setError("That image is too large (max 15MB). Please choose a smaller file.");
      e.target.value = "";
      return;
    }
    setError("");
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const blob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setUploadedUrl(blob.url);
    } catch (err) {
      setError(err.message || "Upload failed, please try again.");
      setUploadedUrl(null);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaved(false);
    if (!uploadedUrl) {
      setError("Please choose an image first.");
      return;
    }
    setPending(true);
    try {
      const result = await updateSiteImage(slot.key, uploadedUrl);
      if (!result.success) {
        setError(result.error || "Something went wrong, please try again.");
        return;
      }
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message || "Something went wrong, please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="admin-form" style={{ marginBottom: 22 }} onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: 6 }}>{slot.label}</h3>
      {slot.hint && <p className="hint" style={{ marginBottom: 14 }}>{slot.hint}</p>}
      {error && <div className="form-error">{error}</div>}
      {saved && <div className="success-note">Image saved</div>}
      <div className="form-row">
        <div className="image-preview" style={{ width: 220, height: 120 }}>
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt={slot.label} />
          )}
        </div>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {uploading && <p className="hint" style={{ marginTop: 6 }}>Uploading image...</p>}
      </div>
      <button type="submit" className="btn btn-primary" disabled={pending || uploading || !uploadedUrl}>
        {pending ? "Saving..." : "Save Image"}
      </button>
    </form>
  );
}

export default function SiteImagesForm({ settings }) {
  return (
    <div>
      {SLOTS.map((slot) => (
        <ImageRow key={slot.key} slot={slot} currentUrl={settings[slot.key]} />
      ))}
    </div>
  );
}
