"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "./Toast";

type Props = {
  botId: string;
};

export default function ProfileActions({ botId }: Props) {
  const toast = useToast();
  const router = useRouter();
  const [favorited, setFavorited] = useState(false);
  const [wynked, setWynked] = useState(false);
  const [hasChat, setHasChat] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/favorites").then((r) => r.json()),
      fetch("/api/user/chats").then((r) => r.json()),
    ]).then(([meRes, favRes, chatsRes]) => {
      setIsLoggedIn(!!meRes?.user);
      setFavorited((favRes?.favorites ?? []).includes(botId));
      const chat = (chatsRes?.chats ?? []).find((c: { botId: string }) => c.botId === botId);
      setHasChat(!!chat);
      setChatId(chat?.chatId ?? null);
      setWynked((chatsRes?.botIds ?? []).includes(botId));
      setLoading(false);
    });
  }, [botId]);

  const handleSendMessage = async () => {
    if (!isLoggedIn) return;
    if (chatId) {
      router.push(`/conversations?chat=${chatId}`);
      return;
    }
    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ botId }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(`/conversations?chat=${data.chat.id}`);
      } else {
        toast.error(data.error || "Failed to start chat");
      }
    } catch {
      toast.error("Failed to start chat");
    }
  };

  const handleWynk = async () => {
    if (!isLoggedIn) return;
    try {
      const res = await fetch("/api/wynk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ botId }),
      });
      const data = await res.json();
      if (res.ok) {
        setWynked(true);
        setHasChat(true);
        if (data.chatId) setChatId(data.chatId);
        window.dispatchEvent(
          new CustomEvent("pingflirt:credits-updated", {
            detail: data.credits !== undefined ? { credits: data.credits } : undefined,
          })
        );
        toast.success("Wynk sent! 😉");
        if (data.chatId) router.push(`/conversations?chat=${data.chatId}`);
      } else {
        toast.error(data.error || "Failed to send Wynk");
      }
    } catch {
      toast.error("Failed to send Wynk");
    }
  };

  const handleFavoriteToggle = async () => {
    if (!isLoggedIn) return;
    try {
      const res = favorited
        ? await fetch(`/api/favorites?botId=${encodeURIComponent(botId)}`, {
            method: "DELETE",
          })
        : await fetch("/api/favorites", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ botId }),
          });
      if (res.ok) {
        setFavorited(!favorited);
        toast.success(favorited ? "Removed from favorites" : "Added to favorites");
      } else {
        toast.error("Failed to update favorite");
      }
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-wrap gap-4">
        <div className="h-14 w-32 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="size-[56px] animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="size-[56px] animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4">
      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleSendMessage}
          className="gradient-btn px-8 py-4 rounded-full text-white font-bold flex items-center gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
        >
          <span className="material-symbols-outlined">send</span>
          {hasChat ? "Open Chat" : "Send Message"}
        </button>
      ) : (
        <Link
          href="/login"
          className="gradient-btn px-8 py-4 rounded-full text-white font-bold flex items-center gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
        >
          <span className="material-symbols-outlined">send</span>
          Send Message
        </Link>
      )}
      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleWynk}
          className={`outline-gradient-btn size-[56px] flex items-center justify-center rounded-full hover:scale-105 transition-transform shrink-0 ${
            wynked ? "bg-primary/20 text-primary border-primary/40" : ""
          }`}
          aria-label={wynked ? "Wynked" : "Wynk"}
          title={wynked ? "Wynked" : "Wynk (10 sparks, 2 per day)"}
        >
          <span
            className="material-symbols-outlined text-[28px]"
            style={wynked ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            sentiment_satisfied_alt
          </span>
        </button>
      ) : (
        <Link
          href="/login"
          className="outline-gradient-btn size-[56px] flex items-center justify-center rounded-full text-primary hover:scale-105 transition-transform shrink-0"
          aria-label="Wynk (login required)"
          title="Wynk"
        >
          <span className="material-symbols-outlined text-[28px]">
            sentiment_satisfied_alt
          </span>
        </Link>
      )}
      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleFavoriteToggle}
          className={`size-[56px] flex items-center justify-center rounded-full border transition-colors shrink-0 ${
            favorited
              ? "bg-primary/10 text-primary border-primary/30"
              : "bg-white dark:bg-slate-800 border-primary/10 text-gray-400 hover:text-primary"
          }`}
          aria-label={favorited ? "Remove from favourites" : "Add to favourites"}
          title={favorited ? "Remove from favourites" : "Add to favourites"}
        >
          <span
            className="material-symbols-outlined text-[28px]"
            style={favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {favorited ? "favorite" : "favorite_border"}
          </span>
        </button>
      ) : (
        <Link
          href="/login"
          className="size-[56px] flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-primary/10 text-gray-400 hover:text-primary transition-colors shrink-0"
          aria-label="Add to favourites (login required)"
          title="Favourite"
        >
          <span className="material-symbols-outlined text-[28px]">
            favorite
          </span>
        </Link>
      )}
    </div>
  );
}
