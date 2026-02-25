"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import AdminChatWindow from "@/components/AdminChatWindow";

type ChatItem = {
  id: string;
  userId: string;
  botId: string;
  user: { id: string; name: string; username: string };
  bot: { id: string; name: string; image: string | null };
  lastMessage: {
    message: string;
    imageUrl?: string | null;
    createdAt: string;
    senderType: string;
  } | null;
  lastMessageAt: string | null;
  adminUnreadCount: number;
};

export default function AdminConversationsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [adminId, setAdminId] = useState<string | null>(null);
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [galleryByBot, setGalleryByBot] = useState<
    Record<string, { id: string; imageUrl: string }[]>
  >({});
  const selectedChatId = searchParams.get("chat");

  const fetchAdmin = useCallback(async () => {
    const res = await fetch("/api/admin/me");
    const data = await res.json();
    setAdminId(data.adminId || null);
    return data.adminId;
  }, []);

  const fetchChats = useCallback(async () => {
    const res = await fetch("/api/admin/chats");
    const data = await res.json();
    if (data.chats) setChats(data.chats);
  }, []);

  const fetchGallery = useCallback(async (botId: string) => {
    try {
      const res = await fetch(`/api/admin/bots/${botId}/gallery`);
      const data = await res.json();
      if (data.images) {
        setGalleryByBot((prev) => ({ ...prev, [botId]: data.images }));
      }
    } catch {
      // Gallery may not exist yet
    }
  }, []);

  useEffect(() => {
    fetchAdmin().then((aid) => {
      if (!aid) {
        setLoading(false);
        return;
      }
      fetchChats().finally(() => setLoading(false));
    });
  }, [fetchAdmin, fetchChats]);

  useEffect(() => {
    if (!selectedChatId && chats.length > 0) {
      const first = chats[0];
      if (first) {
        router.replace(`/admin/conversations?chat=${first.id}`);
      }
    }
  }, [selectedChatId, chats, router]);

  const selectedChat = chats.find((c) => c.id === selectedChatId);
  const activeChatId = selectedChatId || (chats[0]?.id ?? null);

  useEffect(() => {
    if (selectedChat?.botId) {
      fetchGallery(selectedChat.botId);
    }
  }, [selectedChat?.botId, fetchGallery]);


  if (!adminId) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="animate-pulse text-slate-400">Loading...</div>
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
        <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 md:rounded-l-xl overflow-hidden shadow-sm min-w-0">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Conversations
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              All chats grouped by bot
            </p>
          </div>
          <div className="overflow-y-auto flex-1 min-h-0">
            {chats.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-sm">
                No conversations yet. Users start chats from profiles.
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
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() =>
                      router.push(`/admin/conversations?chat=${chat.id}`)
                    }
                    className={`w-full flex items-center gap-4 px-4 py-4 border-l-4 transition-colors text-left ${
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
                      {chat.adminUnreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                          {chat.adminUnreadCount > 99
                            ? "99+"
                            : chat.adminUnreadCount}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <p className="text-slate-900 dark:text-white font-bold truncate">
                          {chat.user.name} ↔ {chat.bot.name}
                        </p>
                        <span className="text-slate-400 text-xs shrink-0 ml-2">
                          {chat.lastMessageAt
                            ? formatTime(chat.lastMessageAt)
                            : ""}
                        </span>
                      </div>
                      <p
                        className={`text-sm truncate ${
                          chat.adminUnreadCount > 0
                            ? "text-primary font-medium"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {preview}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {activeChatId && selectedChat ? (
          <div className="hidden md:flex flex-1 flex-col min-h-0 min-w-0">
            <AdminChatWindow
              chatId={activeChatId}
              user={selectedChat.user}
              bot={selectedChat.bot}
              adminId={adminId}
              galleryImages={galleryByBot[selectedChat.botId] || []}
              onChatLoaded={fetchChats}
              onNewMessage={fetchChats}
            />
          </div>
        ) : chats.length > 0 && !activeChatId ? (
          <div className="hidden md:flex flex-1 items-center justify-center text-slate-400">
            Select a conversation
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center text-slate-400">
            {chats.length === 0
              ? "No conversations yet"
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
