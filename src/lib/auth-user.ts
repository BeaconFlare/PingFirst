import { getIronSession, SessionOptions } from "iron-session";
import { cookies } from "next/headers";

export interface UserSession {
  userId: string;
  username: string;
  name: string;
  isLoggedIn: boolean;
}

const sessionOptions: SessionOptions = {
  password: process.env.USER_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET || "complex_password_at_least_32_characters_long",
  cookieName: "pingflirt_user_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: "lax",
  },
};

export async function getUserSession() {
  const cookieStore = await cookies();
  return getIronSession<UserSession>(cookieStore, sessionOptions);
}

export async function requireUser() {
  const session = await getUserSession();
  if (!session.isLoggedIn || !session.userId) {
    return null;
  }
  return session;
}
