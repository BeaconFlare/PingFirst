"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useToast } from "@/components/Toast";

type BotFormProps = {
  bot?: {
    id: string;
    name: string;
    age: number;
    bio: string;
    image: string | null;
    interests: string[] | string;
    isActive: boolean;
  };
};

export default function BotForm({ bot }: BotFormProps) {
  const router = useRouter();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = !!bot;

  const [name, setName] = useState(bot?.name || "");
  const [age, setAge] = useState(bot?.age?.toString() || "");
  const [bio, setBio] = useState(bot?.bio || "");
  const [imageUrl, setImageUrl] = useState(bot?.image || "");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(bot?.image || null);
  const [interestsStr, setInterestsStr] = useState(
    Array.isArray(bot?.interests)
      ? bot.interests.join(", ")
      : typeof bot?.interests === "string"
      ? bot.interests
      : ""
  );
  const [isActive, setIsActive] = useState(bot?.isActive ?? true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [galleryImages, setGalleryImages] = useState<{ id: string; imageUrl: string }[]>([]);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bot?.id) {
      fetch(`/api/admin/bots/${bot.id}/gallery`)
        .then((r) => r.json())
        .then((data) => setGalleryImages(data.images || []))
        .catch(() => {});
    }
  }, [bot?.id]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        const msg = "Please select an image file (JPEG, PNG, WebP, GIF)";
        setError(msg);
        toast.error(msg);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        const msg = "Image must be under 5MB";
        setError(msg);
        toast.error(msg);
        return;
      }
      setUploadedFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError("");
    }
  }

  async function addGalleryImage(file: File) {
    if (!bot?.id) return;
    setGalleryUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const uploadRes = await fetch("/api/admin/bots/upload-image", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");
      const addRes = await fetch(`/api/admin/bots/${bot.id}/gallery`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadData.url }),
      });
      const addData = await addRes.json();
      if (!addRes.ok) throw new Error(addData.error || "Add failed");
      setGalleryImages((prev) => [...prev, { id: addData.image.id, imageUrl: addData.image.imageUrl }]);
      toast.success("Image added to gallery");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to add");
    } finally {
      setGalleryUploading(false);
      galleryFileRef.current && (galleryFileRef.current.value = "");
    }
  }

  async function removeGalleryImage(imageId: string) {
    if (!bot?.id) return;
    try {
      const res = await fetch(`/api/admin/bots/${bot.id}/gallery/${imageId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed");
      setGalleryImages((prev) => prev.filter((i) => i.id !== imageId));
      toast.success("Removed from gallery");
    } catch {
      toast.error("Failed to remove");
    }
  }

  function clearUpload() {
    setUploadedFile(null);
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(imageUrl || null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const interests = interestsStr
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      let finalImageUrl: string | null = null;

      // Priority: uploaded file > image URL
      if (uploadedFile) {
        const formData = new FormData();
        formData.append("image", uploadedFile);
        const uploadRes = await fetch("/api/admin/bots/upload-image", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          const msg = uploadData.error || "Failed to upload image";
          setError(msg);
          toast.error(msg);
          setLoading(false);
          return;
        }
        finalImageUrl = uploadData.url;
      } else if (imageUrl.trim()) {
        finalImageUrl = imageUrl.trim();
      }

      const apiUrl = isEdit ? `/api/admin/bots/${bot.id}` : "/api/admin/bots";
      const method = isEdit ? "PATCH" : "POST";
      const body = JSON.stringify({
        name,
        age: parseInt(age, 10) || 0,
        bio,
        image: finalImageUrl,
        interests,
        isActive,
      });

      const res = await fetch(apiUrl, {
        method,
        headers: { "Content-Type": "application/json" },
        body,
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Failed to save";
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success(isEdit ? "Bot updated" : "Bot created");
      router.push("/admin/bots");
      router.refresh();
    } catch {
      const msg = "Failed to save";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  const displayPreview = imagePreview || imageUrl;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-6"
    >
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm">
          <span className="material-symbols-outlined">error</span>
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Sarah, 24"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Age
        </label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="24"
          min={18}
          max={99}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Bio
        </label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Short bio..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Profile Image
        </label>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          Add image via URL or upload. If both are provided, uploaded image takes priority.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                if (!uploadedFile) setImagePreview(e.target.value || null);
              }}
              placeholder="https://..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary"
              disabled={!!uploadedFile}
            />
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <span className="flex-1 h-px bg-slate-200 dark:bg-slate-600" />
            <span>or</span>
            <span className="flex-1 h-px bg-slate-200 dark:bg-slate-600" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Upload Image
            </label>
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
              />
              {uploadedFile && (
                <button
                  type="button"
                  onClick={clearUpload}
                  className="text-sm text-slate-500 hover:text-red-500"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              JPEG, PNG, WebP, GIF. Max 5MB.
            </p>
          </div>

          {displayPreview && (
            <div className="mt-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                Preview {uploadedFile && "(upload will be used)"}
              </p>
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-600 border border-slate-200 dark:border-slate-600">
                <Image
                  src={displayPreview}
                  alt="Preview"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                  unoptimized={displayPreview.startsWith("blob:")}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {isEdit && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Chat Gallery (quick-send images)
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Images admins can quickly send when chatting as this bot.
          </p>
          <div className="flex flex-wrap gap-3 mb-3">
            {galleryImages.map((img) => (
              <div key={img.id} className="relative group">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-600 border border-slate-200 dark:border-slate-600">
                  <Image
                    src={img.imageUrl}
                    alt="Gallery"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                    unoptimized={img.imageUrl.startsWith("/")}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeGalleryImage(img.id)}
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove"
                >
                  ×
                </button>
              </div>
            ))}
            <label className="w-20 h-20 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
              <input
                ref={galleryFileRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f && f.size <= 5 * 1024 * 1024) addGalleryImage(f);
                }}
                disabled={galleryUploading}
              />
              {galleryUploading ? (
                <span className="text-slate-400 text-xs">...</span>
              ) : (
                <span className="material-symbols-outlined text-slate-400">add</span>
              )}
            </label>
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Interests (comma-separated)
        </label>
        <input
          type="text"
          value={interestsStr}
          onChange={(e) => setInterestsStr(e.target.value)}
          placeholder="Photography, Travel, Coffee"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="isActive"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
        />
        <label htmlFor="isActive" className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Active (visible on main app)
        </label>
      </div>

      <div className="flex items-center gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-70"
        >
          {loading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>
        <Link
          href="/admin/bots"
          className="px-6 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
