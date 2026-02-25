import { unlink } from "fs/promises";
import path from "path";

/**
 * Deletes a local upload file if the URL points to our uploads folder.
 * Only deletes paths like /uploads/bots/filename.ext
 * Returns true if deleted, false if not a local upload or file didn't exist.
 */
export async function deleteLocalUpload(imageUrl: string | null): Promise<boolean> {
  if (!imageUrl || typeof imageUrl !== "string") return false;

  const trimmed = imageUrl.trim();
  if (!trimmed.startsWith("/uploads/bots/")) return false;

  // Prevent path traversal - ensure path stays within uploads/bots
  const filename = trimmed.replace(/^\/uploads\/bots\//, "");
  if (filename.includes("..") || filename.includes("/")) return false;

  try {
    const filepath = path.join(process.cwd(), "public", "uploads", "bots", filename);
    await unlink(filepath);
    return true;
  } catch {
    // File may not exist (e.g. already deleted)
    return false;
  }
}
