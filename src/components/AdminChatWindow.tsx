"use client";

import { useState, useEffect, useRef } from "react";
import { useSocket } from "@/lib/socket";
import ImageLightbox from "./ImageLightbox";
import { useToast } from "./Toast";
import EmojiPicker from "./EmojiPicker";

type Message = {
  id: string;
  message: string;
  imageUrl?: string | null;
  isFromUser: boolean;
  createdAt: string;
};

type Props = {
  chatId: string;
  user: { id: string; name: string; username: string };
  bot: { id: string; name: string; image: string | null };
  adminId: string | null;
  galleryImages?: { id: string; imageUrl: string }[];
  onChatLoaded?: () => void;
  onNewMessage?: () => void;
};

export default function AdminChatWindow({
  chatId,
  user,
  bot,
  adminId,
  galleryImages = [],
  onChatLoaded,
  onNewMessage,
}: Props) {
  const toast = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [typing, setTyping] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxCaption, setLightboxCaption] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<{ file: File; url: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const socket = useSocket(undefined, adminId || undefined);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!chatId) return;
    fetch(`/api/admin/chats/${chatId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.chat) setMessages(data.chat.messages || []);
      })
      .catch(() => toast.error("Failed to load messages"))
      .finally(() => {
        setLoading(false);
        onChatLoaded?.();
      });
  }, [chatId, onChatLoaded]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!socket || !chatId) return;
    socket.emit("join:chat", chatId);
    return () => {
      socket.emit("leave:chat", chatId);
    };
  }, [socket, chatId]);

  useEffect(() => {
    if (!socket) return;
    const handler = (msg: Message & { senderType?: string; isFromBot?: boolean }) => {
      setMessages((prev) => [
        ...prev,
        { ...msg, isFromUser: msg.senderType === "user" },
      ]);
      onNewMessage?.();
    };
    socket.on("message:new", handler);
    return () => {
      socket.off("message:new", handler);
    };
  }, [socket, onNewMessage]);

  useEffect(() => {
    if (!socket) return;
    const start = () => setTyping(true);
    const stop = () => setTyping(false);
    socket.on("typing:start", start);
    socket.on("typing:stop", stop);
    return () => {
      socket.off("typing:start", start);
      socket.off("typing:stop", stop);
    };
  }, [socket]);

  const sendMessage = async (text?: string, imageUrl?: string) => {
    const content = text ?? input.trim();
    let img = imageUrl;
    if (!content && !img && !imagePreview && !sending) return;
    setSending(true);
    if (!imageUrl) setInput("");

    if (imagePreview && !img) {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("image", imagePreview.file);
        const res = await fetch("/api/upload/chat-image", { method: "POST", body: formData });
        const data = await res.json();
        if (res.ok) {
          img = data.url;
        } else {
          toast.error(data.error || "Upload failed");
          setSending(false);
          setUploading(false);
          return;
        }
      } catch {
        toast.error("Upload failed");
        setSending(false);
        setUploading(false);
        return;
      } finally {
        if (imagePreview) URL.revokeObjectURL(imagePreview.url);
        setImagePreview(null);
        setUploading(false);
      }
    }

    try {
      const res = await fetch(`/api/admin/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content || "", imageUrl: img }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { ...data.message, isFromUser: false },
        ]);
        socket?.emit("typing:stop", { chatId });
        onNewMessage?.();
      } else {
        toast.error(data.error || "Failed to send");
        if (!imageUrl) setInput(content);
      }
    } catch {
      toast.error("Failed to send");
      if (!imageUrl) setInput(content);
    } finally {
      setSending(false);
    }
  };

  const handleTyping = () => {
    socket?.emit("typing:start", { chatId });
    const t = setTimeout(() => socket?.emit("typing:stop", { chatId }), 2000);
    return () => clearTimeout(t);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setImagePreview({ file, url: URL.createObjectURL(file) });
    fileInputRef.current && (fileInputRef.current.value = "");
  };

  const clearImagePreview = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview.url);
    setImagePreview(null);
  };

  const openImage = (src: string, caption?: string) => {
    setLightboxSrc(src);
    setLightboxCaption(caption || null);
  };

  const botImage = bot.image || "https://via.placeholder.com/100?text=Bot";
  const userImage = "https://via.placeholder.com/100?text=User";

  return (
    <>
      <ImageLightbox
        isOpen={!!lightboxSrc}
        src={lightboxSrc}
        alt={lightboxCaption || "Image"}
        onClose={() => {
          setLightboxSrc(null);
          setLightboxCaption(null);
        }}
      />
      <div className="flex flex-1 flex-col min-h-0 min-w-0 bg-white dark:bg-slate-900 md:rounded-r-xl overflow-hidden relative shadow-sm">
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-700 shrink-0">
          <div className="flex items-center gap-3">
            <div
              className="relative shrink-0 rounded-full overflow-hidden w-10 h-10 bg-slate-200 dark:bg-slate-700 bg-cover bg-center"
              style={{ backgroundImage: `url("${userImage}")` }}
            />
            <div className="flex flex-col">
              <h3 className="text-slate-900 dark:text-white text-base font-bold">
                {user.name} (@{user.username})
              </h3>
              <p className="text-slate-500 text-xs">
                Chat with {bot.name} · {typing ? "typing..." : "Online"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-6 flex flex-col gap-6 bg-slate-50 dark:bg-slate-800/50">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-pulse text-slate-400">Loading...</div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex justify-center py-8 text-slate-400 text-sm">
              No messages yet.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[80%] ${m.isFromUser ? "" : "self-end flex-row-reverse"}`}
              >
                {m.isFromUser ? (
                  <div
                    className="shrink-0 rounded-full w-8 h-8 bg-cover bg-center"
                    style={{ backgroundImage: `url("${userImage}")` }}
                  />
                ) : (
                  <div
                    className="shrink-0 rounded-full w-8 h-8 bg-cover bg-center"
                    style={{ backgroundImage: `url("${botImage}")` }}
                  />
                )}
                <div
                  className={`flex flex-col gap-1 ${
                    m.isFromUser ? "" : "items-end"
                  }`}
                >
                  {m.imageUrl ? (
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() =>
                          openImage(
                            m.imageUrl!,
                            m.isFromUser ? "From user" : "You sent"
                          )
                        }
                        className="rounded-xl overflow-hidden max-w-[280px] focus:ring-2 focus:ring-primary/30"
                      >
                        <img
                          src={m.imageUrl}
                          alt="Shared"
                          className="w-full aspect-video object-cover block"
                        />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`p-4 rounded-xl shadow-sm ${
                        m.isFromUser
                          ? "bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-bl-none"
                          : "bg-primary/20 text-slate-800 dark:text-slate-200 rounded-br-none"
                      }`}
                    >
                      <p className="text-sm">{m.message}</p>
                    </div>
                  )}
                  <span className="text-[10px] text-slate-400">
                    {new Date(m.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))
          )}
          {typing && (
            <div className="flex gap-3 max-w-[80%]">
              <div
                className="shrink-0 rounded-full w-8 h-8 bg-cover bg-center"
                style={{ backgroundImage: `url("${userImage}")` }}
              />
              <div className="bg-slate-200 dark:bg-slate-600 flex gap-1 p-3 rounded-full px-4">
                <div className="size-1.5 bg-slate-400 rounded-full animate-bounce" />
                <div
                  className="size-1.5 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "-0.15s" }}
                />
                <div
                  className="size-1.5 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "-0.3s" }}
                />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 shrink-0 space-y-3">
          {galleryImages.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1">
              {galleryImages.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => sendMessage("", img.imageUrl)}
                  disabled={sending || uploading}
                  className="shrink-0 w-14 h-14 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 focus:ring-2 focus:ring-primary/30"
                >
                  <img
                    src={img.imageUrl}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
          {imagePreview && (
            <div className="flex items-center gap-2 p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <img
                src={imagePreview.url}
                alt="Preview"
                className="w-16 h-16 object-cover rounded-lg"
              />
              <span className="text-sm text-slate-500 dark:text-slate-400 flex-1 truncate">
                {imagePreview.file.name}
              </span>
              <button
                type="button"
                onClick={clearImagePreview}
                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-red-500"
                aria-label="Remove"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleImageSelect}
              disabled={sending}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={sending}
              className="h-12 w-12 shrink-0 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-300 transition-colors disabled:opacity-50"
              aria-label="Attach image"
            >
              <span className="material-symbols-outlined text-xl">attach_file</span>
            </button>
            <div className="shrink-0">
              <EmojiPicker onSelect={(emoji: string) => setInput((prev) => prev + emoji)} />
            </div>
            <div className="flex-1 min-w-0 flex items-center">
              <textarea
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  handleTyping();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="w-full rounded-full border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-6 py-3 pr-20 focus:ring-2 focus:ring-primary/30 resize-none min-h-[48px] max-h-32 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                placeholder="Type a message as bot..."
                rows={1}
              />
            </div>
            <button
              type="button"
              onClick={() => sendMessage()}
              disabled={sending || (!input.trim() && !imagePreview)}
              className="h-12 w-12 shrink-0 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-xl">send</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
