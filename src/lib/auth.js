import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "default-secret-change-in-production"
);
const TOKEN_NAME = "auth-token";
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

const getExpirySeconds = () => {
  const match = EXPIRES_IN.match(/^(\d+)([dhms])$/);
  if (!match) return 60 * 60 * 24 * 7; // 7 days default
  const num = parseInt(match[1], 10);
  const unit = match[2];
  const multipliers = { d: 86400, h: 3600, m: 60, s: 1 };
  return num * (multipliers[unit] || 86400);
};

export async function createToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(JWT_SECRET);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

export async function setAuthCookie(token) {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: getExpirySeconds(),
    path: "/",
  });
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_NAME);
}

export async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_NAME)?.value;
}

export async function getSession() {
  const token = await getAuthToken();
  if (!token) return null;
  return verifyToken(token);
}
