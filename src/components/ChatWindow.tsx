"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useSocket } from "@/lib/socket";
import ImageLightbox from "./ImageLightbox";
import { useToast } from "./Toast";

type Message = {
  id: string;
  message: string;
  imageUrl?: string | null;
  isFromBot: boolean;
  createdAt: string;
};

type Props = {
  chatId: string;
  bot: { id: string; name: string; image: string | null };
  userId: string | null;
  onSaveImage?: (imageUrl: string, botId: string, chatId: string) => void;
  onChatLoaded?: () => void;
  onNewMessage?: () => void;
};

export default function ChatWindow({
  chatId,
  bot,
  userId,
  onSaveImage,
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socket = useSocket(userId || undefined, undefined);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!chatId) return;
    fetch(`/api/chats/${chatId}`)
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
    const handler = (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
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

  const sendMessage = async () => {
    const text = input.trim();
    if (!text && !sending) return;
    setSending(true);
    setInput("");
    try {
      const res = await fetch(`/api/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, data.message]);
        socket?.emit("typing:stop", { chatId });
        onNewMessage?.();
      } else {
        toast.error(data.error || "Failed to send");
        setInput(text);
      }
    } catch {
      toast.error("Failed to send");
      setInput(text);
    } finally {
      setSending(false);
    }
  };

  const handleTyping = () => {
    socket?.emit("typing:start", { chatId });
    const t = setTimeout(() => socket?.emit("typing:stop", { chatId }), 2000);
    return () => clearTimeout(t);
  };

  const openImage = (src: string, caption?: string) => {
    setLightboxSrc(src);
    setLightboxCaption(caption || null);
  };

  const botImage = bot.image || "https://via.placeholder.com/100?text=Bot";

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
        <div className="flex items-center justify-between px-6 py-3 border-b border-primary/10 shrink-0">
          <div className="flex items-center gap-3">
            <div
              className="relative shrink-0 rounded-full overflow-hidden w-10 h-10 bg-slate-200 dark:bg-slate-700"
              style={{ backgroundImage: `url("${botImage}")`, backgroundSize: "cover" }}
            />
            <div className="flex flex-col">
              <h3 className="text-slate-900 dark:text-white text-base font-bold">
                {bot.name}
              </h3>
              <p className="text-slate-400 text-xs italic">
                {typing ? "typing..." : "Online"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-6 flex flex-col gap-6 bg-[#fdfafb] dark:bg-slate-800/50">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-pulse text-slate-400">Loading...</div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex justify-center py-8 text-slate-400 text-sm">
              No messages yet. Say hi!
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[80%] ${m.isFromBot ? "" : "self-end flex-row-reverse"}`}
              >
                {m.isFromBot && (
                  <div
                    className="shrink-0 rounded-full w-8 h-8 bg-cover bg-center"
                    style={{ backgroundImage: `url("${botImage}")` }}
                  />
                )}
                <div
                  className={`flex flex-col gap-1 ${
                    m.isFromBot ? "" : "items-end"
                  }`}
                >
                  {m.imageUrl ? (
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() =>
                          openImage(
                            m.imageUrl!,
                            m.isFromBot ? `Image from ${bot.name}` : "Your image"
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
                      {m.isFromBot && onSaveImage && (
                        <button
                          type="button"
                          onClick={() => {
                            onSaveImage(m.imageUrl!, bot.id, chatId);
                            toast.success("Saved to gallery");
                          }}
                          className="text-xs text-primary hover:underline"
                        >
                          Save to gallery
                        </button>
                      )}
                    </div>
                  ) : (
                    <div
                      className={`p-4 rounded-xl shadow-sm ${
                        m.isFromBot
                          ? "bg-[#ffe8f0] dark:bg-primary/20 text-slate-800 dark:text-slate-200 rounded-bl-none"
                          : "bg-[#f0e8ff] dark:bg-accent-purple/20 text-slate-800 dark:text-slate-200 rounded-br-none"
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
                style={{ backgroundImage: `url("${botImage}")` }}
              />
              <div className="bg-slate-100 dark:bg-slate-700 flex gap-1 p-3 rounded-full px-4">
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

        <div className="p-6 bg-white dark:bg-slate-900 border-t border-primary/10 shrink-0">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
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
                className="w-full rounded-full border-none bg-background-light dark:bg-slate-800 px-6 py-3 pr-20 focus:ring-2 focus:ring-primary/30 resize-none min-h-[48px] max-h-32 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                placeholder="Type a message..."
                rows={1}
              />
            </div>
            <button
              type="button"
              onClick={sendMessage}
              disabled={sending || !input.trim()}
              className="bg-gradient-to-r from-primary to-[#ff8bb3] text-white rounded-full p-3 shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
