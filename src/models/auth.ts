import type { MyJWTPayload } from '@/interfaces';
import type { Context } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { verify, sign } from 'hono/jwt';

const cookieName = 'socialpocket-auth--user-token';

export const getSession = async (c: Context) => {
  const cookie = getCookie(c, cookieName);
  if (!cookie) {
    return null;
  }
  return verify(cookie, c.env.JWT_SECRET) as Promise<MyJWTPayload>;
};

export const setSession = async (c: Context, data: { uid: string }) => {
  const token = await sign(data, c.env.JWT_SECRET);
  const url = new URL(c.req.url);
  setCookie(c, cookieName, token, {
    maxAge: 3600*24*7,
    httpOnly: true,
    secure: url.protocol === 'https:',
  });
  return token;
};

export const deleteSession = (c: Context) => {
  deleteCookie(c, cookieName);
};
