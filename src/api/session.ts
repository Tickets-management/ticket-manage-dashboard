// Session de l'administrateur : jeton JWT stocké dans le navigateur.

const TOKEN_KEY = 'auth_token';

interface JwtPayload {
  sub?: string;
  role?: string;
  exp?: number;
}

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const saveToken = (token: string): void => localStorage.setItem(TOKEN_KEY, token);

export const clearToken = (): void => localStorage.removeItem(TOKEN_KEY);

/** Lit le contenu (non vérifié) du jeton : la signature est vérifiée par l'API à chaque requête. */
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
};

/** Jeton présent, lisible et non expiré. */
export const hasValidToken = (): boolean => {
  const token = getToken();
  if (!token) return false;
  const payload = decodeToken(token);
  return !!payload?.exp && payload.exp * 1000 > Date.now();
};
