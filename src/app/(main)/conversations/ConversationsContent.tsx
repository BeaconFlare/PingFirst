"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ChatWindow from "@/components/ChatWindow";
import { useToast } from "@/components/Toast";

type ChatItem = {
  id: string;
  botId: string;
  bot: { id: string; name: string; image: string | null };
  lastMessage: {
    message: string;
    imageUrl?: string | null;
    createdAt: string;
    senderType: string;
  } | null;
  lastMessageAt: string | null;
  userUnreadCount: number;
};

export default function ConversationsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const tabParam = searchParams.get("tab");
  const [tab, setTab] = useState<"chats" | "gallery">(
    tabParam === "gallery" ? "gallery" : "chats"
  );
  const selectedChatId = searchParams.get("chat");

  useEffect(() => {
    setTab(tabParam === "gallery" ? "gallery" : "chats");
  }, [tabParam]);

  const fetchUser = useCallback(async () => {
    const res = await fetch("/api/auth/me");
    const data = await res.json();
    setUser(data.user ? { id: data.user.id } : null);
    return data.user;
  }, []);

  const fetchChats = useCallback(async () => {
    const res = await fetch("/api/chats");
    const data = await res.json();
    if (data.chats) setChats(data.chats);
  }, []);

  useEffect(() => {
    fetchUser().then((u) => {
      if (!u) {
        setLoading(false);
        return;
      }
      fetchChats().finally(() => setLoading(false));
    });
  }, [fetchUser, fetchChats]);

  useEffect(() => {
    if (!selectedChatId && chats.length > 0) {
      const first = chats[0];
      if (first) {
        router.replace(`/conversations?chat=${first.id}`);
      }
    }
  }, [selectedChatId, chats, router]);


  const selectedChat = chats.find((c) => c.id === selectedChatId);
  const activeChatId = selectedChatId || (chats[0]?.id ?? null);

  const handleSaveImage = async (
    imageUrl: string,
    botId: string,
    chatId: string
  ) => {
    try {
      const res = await fetch("/api/saved-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl, botId, chatId }),
      });
      if (!res.ok) throw new Error("Failed");
    } catch {
      toast.error("Failed to save");
    }
  };

  if (!user) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <p className="text-slate-500 dark:text-slate-400 mb-4">
          Login to view your conversations
        </p>
        <Link
          href="/login"
          className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
        >
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 overflow-hidden">
      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col bg-white dark:bg-slate-900 border-r border-primary/10 md:rounded-l-xl overflow-hidden shadow-sm min-w-0">
          <div className="p-4 border-b border-primary/5 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTab("chats")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                tab === "chats"
                  ? "bg-primary/10 text-primary"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Messages
            </button>
            <button
              type="button"
              onClick={() => setTab("gallery")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                tab === "gallery"
                  ? "bg-primary/10 text-primary"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Gallery
            </button>
          </div>
          <div className="overflow-y-auto flex-1 min-h-0">
            {tab === "chats" && (
              <>
                {chats.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 text-sm">
                    No conversations yet. Visit a profile and send a message to
                    start chatting.
                  </div>
                ) : (
                  chats.map((chat) => {
                  const img =
                    chat.bot.image || "https://via.placeholder.com/56?text=Bot";
                  const preview = chat.lastMessage?.imageUrl
                    ? "📷 Image"
                    : chat.lastMessage?.message || "No messages yet";
                  const isActive = chat.id === activeChatId;
                  return (
                    <Link
                      key={chat.id}
                      href={`/conversations?chat=${chat.id}`}
                      className={`flex items-center gap-4 px-4 py-4 border-l-4 transition-colors ${
                        isActive
                          ? "bg-primary/10 border-primary"
                          : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div className="relative shrink-0">
                        <div
                          className="rounded-full h-14 w-14 bg-slate-200 dark:bg-slate-700 bg-cover bg-center"
                          style={{ backgroundImage: `url("${img}")` }}
                        />
                        {chat.userUnreadCount > 0 && (
                          <div className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                            {chat.userUnreadCount > 99 ? "99+" : chat.userUnreadCount}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                          <p className="text-slate-900 dark:text-white font-bold truncate">
                            {chat.bot.name}
                          </p>
                          <span className="text-slate-400 text-xs shrink-0 ml-2">
                            {chat.lastMessageAt
                              ? formatTime(chat.lastMessageAt)
                              : ""}
                          </span>
                        </div>
                        <p
                          className={`text-sm truncate ${
                            chat.userUnreadCount > 0
                              ? "text-primary font-medium"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {preview}
                        </p>
                      </div>
                    </Link>
                  );
                })
                )}
              </>
            )}
            {tab === "gallery" && (
              <div className="p-4 text-slate-500 text-sm">
                Your saved images appear in the main area.
              </div>
            )}
          </div>
        </div>

        {tab === "chats" && activeChatId && selectedChat ? (
          <div className="hidden md:flex flex-1 flex-col min-h-0 min-w-0">
            <ChatWindow
              chatId={activeChatId}
              bot={selectedChat.bot}
              userId={user.id}
              onSaveImage={handleSaveImage}
              onChatLoaded={fetchChats}
              onNewMessage={fetchChats}
            />
          </div>
        ) : tab === "chats" && chats.length > 0 && !activeChatId ? (
          <div className="hidden md:flex flex-1 items-center justify-center text-slate-400">
            Select a conversation
          </div>
        ) : tab === "gallery" ? (
          <div className="flex-1 min-h-0 overflow-y-auto p-6">
            <GalleryTab fullView />
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center text-slate-400">
            {chats.length === 0
              ? "Visit a profile to start a conversation"
              : "Select a conversation"}
          </div>
        )}
      </div>
    </div>
  );
}

function formatTime(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 60000) return "now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
  return d.toLocaleDateString();
}

function GalleryTab({ fullView = false }: { fullView?: boolean }) {
  const [images, setImages] = useState<
    { id: string; imageUrl: string; botName: string; chatId: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{
    src: string;
    caption: string;
    chatId: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/saved-images")
      .then((r) => r.json())
      .then((data) => setImages(data.images || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-slate-400">Loading gallery...</div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="p-6 text-center text-slate-500 text-sm">
        No saved images. Save images from your conversations to see them here.
      </div>
    );
  }

  return (
    <>
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox.src}
            alt={lightbox.caption}
            className="max-w-full max-h-[80vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 text-white text-sm">
            Image saved from &apos;{lightbox.caption}&apos;
          </p>
          <Link
            href={`/conversations?chat=${lightbox.chatId}`}
            className="mt-2 text-primary hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            Open chat
          </Link>
        </div>
      )}
      <div
        className={`grid gap-4 p-4 ${fullView ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2"}`}
      >
        {images.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() =>
              setLightbox({
                src: img.imageUrl,
                caption: img.botName,
                chatId: img.chatId,
              })
            }
            className="aspect-square rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 focus:ring-2 focus:ring-primary/30"
          >
            <img
              src={img.imageUrl}
              alt={`Saved from ${img.botName}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </>
  );
}
