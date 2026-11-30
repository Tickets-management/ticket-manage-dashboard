import { AuthProvider, HttpError } from 'react-admin';
import { http } from '../api/http';
import { clearToken, decodeToken, getToken, hasValidToken, saveToken } from '../api/session';

interface LoginParams {
  username: string;
  password: string;
}

/** Réponse de POST /users/login */
interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
  role: 'ADMIN' | 'USER';
}

const authProvider: AuthProvider = {
  login: async ({ username, password }: LoginParams) => {
    try {
      const { data } = await http.post<LoginResponse>('/users/login', { email: username, password });

      // le dashboard est réservé aux administrateurs
      if (data.role !== 'ADMIN') {
        throw new Error('Accès réservé aux administrateurs');
      }
      saveToken(data.token);
    } catch (error) {
      if (error instanceof HttpError && error.status === 401) {
        throw new Error('Email ou mot de passe incorrect');
      }
      throw error;
    }
  },

  logout: () => {
    clearToken();
    return Promise.resolve();
  },

  checkAuth: () => {
    if (hasValidToken()) {
      return Promise.resolve();
    }
    clearToken();
    return Promise.reject({ message: 'Session expirée, veuillez vous reconnecter' });
  },

  /** Jeton refusé par l'API (expiré, invalide) : retour à la page de connexion. */
  checkError: (error: { status?: number }) => {
    if (error?.status === 401) {
      clearToken();
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getPermissions: () => {
    const token = getToken();
    const role = token ? decodeToken(token)?.role : undefined;
    return role ? Promise.resolve(role) : Promise.reject();
  },

  getIdentity: () => {
    const token = getToken();
    const email = token ? decodeToken(token)?.sub : undefined;
    return email ? Promise.resolve({ id: email, fullName: email }) : Promise.reject();
  },
};

export default authProvider;
