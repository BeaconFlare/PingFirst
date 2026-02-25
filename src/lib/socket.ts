"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(userId?: string, adminId?: string): Socket | null {
  if (typeof window === "undefined") return null;
  if (!socket) {
    socket = io({
      path: "/api/socket",
      auth: { userId, adminId },
    });
  }
  if (userId !== undefined) socket.auth = { ...socket.auth, userId };
  if (adminId !== undefined) socket.auth = { ...socket.auth, adminId };
  return socket;
}

export function useSocket(userId?: string | null, adminId?: string | null) {
  const [sock, setSock] = useState<Socket | null>(null);

  useEffect(() => {
    if (!userId && !adminId) return;
    const s = getSocket(userId || undefined, adminId || undefined);
    setSock(s);
    return () => {
      // Don't disconnect on unmount - reuse across pages
    };
  }, [userId, adminId]);

  return sock;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
