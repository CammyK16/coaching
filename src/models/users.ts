import type { Env } from '@/interfaces';
import type { User, UserRole } from '@/models/schema';
import { users } from '@/models/schema';
import { eq, and, like } from 'drizzle-orm';
import { getDB } from '@/models/db';
import { generatePassword } from '@/utils';
import { getSession, setSession } from '@/models/auth';
import { createId } from '@/utils';

export const signUp = async (
  env: Env,
  org_name: string,
  email: string,
): Promise<{ password: string; user: User } | null> => {
  const uid = createId();
  const password = generatePassword();
  const org_id = org_name.toLowerCase().replace(/\s/g, '-');
  const results = (await getDB(env)
    .insert(users)
    .values({ uid, email, password: password, org_id, org_name })
    .returning()) as User[];
  return { password, user: results[0] };
};

export const resetPassword = async (env: Env, uid: string): Promise<string> => {
  const password = generatePassword();
  
  await getDB(env)
    .update(users)
    .set({ password: password, password_reset: true })
    .where(eq(users.uid, uid));
  return password;
};

const FAILED_RESET_TIME = 24 * 60 * 60 * 1000; // 24 hours

export const signIn = async (
  c: any,
  email: string,
  password: string,
): Promise<User | null> => {
  c.state = c.state ?? {};

  const db = getDB(c.env);

  const user = (await db.query.users.findFirst({
    where: eq(users.email, email.toLowerCase()),
  })) as User | null;

  if (!user) {
    c.state.loginError = 'Login failed! Please try again.';
    return null;
  }

  if (user.password != password) {
    c.state.loginError = 'Login failed! Please try again.';
    return null;
  }

  await setSession(c, { uid: user.uid });
  return user;
};

export const getUser = (env: Env, uid: string): Promise<User | null> => {
  return getDB(env).query.users.findFirst({
    where: eq(users.uid, uid),
  }) as Promise<User | null>;
};

export const getUserByEmail = (
  env: Env,
  email: string,
): Promise<User | null> => {
  return getDB(env).query.users.findFirst({
    where: eq(users.email, email.toLowerCase()),
  }) as Promise<User | null>;
};

export const getAllUsers = (env: Env, role: UserRole): Promise<User[]> => {
  return getDB(env).query.users.findMany({
    where: eq(users.role, role),
  }) as Promise<User[]>;
};

export const updateUser = async (
  env: Env,
  uid: string,
  data: Partial<User>,
): Promise<User> => {
  await getDB(env).update(users).set(data).where(eq(users.uid, uid));
  return getUser(env, uid) as Promise<User>;
};

export const deleteUser = (env: Env, uid: string) => {
  return getDB(env).delete(users).where(eq(users.uid, uid));
};

export const searchUsers = async (
  env: Env,
  search: string,
  role: UserRole,
): Promise<User[]> => {
  const results = await getDB(env)
    .select()
    .from(users)
    .where(and(like(users.org_name, `%${search}%`), eq(users.role, role)));
  return results as User[];
};

export const getMyUser = async (c: any): Promise<User | null> => {
  const payload = await getSession(c);
  if (!payload) return null;
  return getUser(c.env, payload.uid);
};

export const getUserByOrgId = (
  env: Env,
  org_id: string,
): Promise<User | null> => {
  return getDB(env).query.users.findFirst({
    where: eq(users.org_id, org_id),
  }) as Promise<User | null>;
};

export const changePassword = async (
  env: Env,
  uid: string,
  password: string,
): Promise<string> => {

  await getDB(env)
    .update(users)
    .set({ password: password, password_reset: false })
    .where(eq(users.uid, uid))
    .run();

  return password;
};
