/**
 * Auth stub — structured for future account integration.
 * Currently all users are anonymous; favorites live in localStorage.
 */

export interface User {
  id: string;
  email?: string;
  isPremium: boolean;
}

export async function getCurrentUser(): Promise<User | null> {
  // Placeholder: return null (anonymous user)
  return null;
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Authentication required");
  }
  return user;
}

export function isPremiumUser(user: User | null): boolean {
  return user?.isPremium ?? false;
}
