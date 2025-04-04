// authProvider.ts
import { AuthProvider } from 'react-admin';

// Type des données nécessaires pour se connecter (username et password)
interface LoginParams {
  username: string;
  password: string;
}

// Type de la réponse du backend lors de la connexion (ici, le token JWT)
interface LoginResponse {
  token: string;
}

const authProvider: AuthProvider = {
  login: async ({ username, password }: LoginParams): Promise<void> => {
    try {
      const response = await fetch('http://localhost:8080/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const { token }: LoginResponse = await response.json();

      // Sauvegarde le token dans le localStorage
      localStorage.setItem('auth_token', token);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'An error occurred');
    }
  },

  logout: (): Promise<void> => {
    // Supprimer le token du localStorage
    localStorage.removeItem('auth_token');
    return Promise.resolve();
  },

  checkAuth: (): Promise<void> => {
    // Vérifier si un token est présent dans le localStorage
    return localStorage.getItem('auth_token') 
      ? Promise.resolve() 
      : Promise.reject('You must be logged in');
  },

  checkError: (error: any): Promise<void> => {
    // Logique pour vérifier les erreurs (adaptable selon ton backend)
    return Promise.resolve();
  },

  getPermissions: (): Promise<void> => {
    // Récupérer et vérifier les permissions depuis le token
    const token = localStorage.getItem('auth_token');
    if (!token) return Promise.reject('You must be logged in');

    try {
      const decodedToken = JSON.parse(atob(token.split('.')[1])); // Décodage du token JWT
      return decodedToken.role === 'ADMIN' 
        ? Promise.resolve() 
        : Promise.reject('You are not authorized');
    } catch (error) {
      return Promise.reject('Error decoding the token');
    }
  }
};

export default authProvider;
