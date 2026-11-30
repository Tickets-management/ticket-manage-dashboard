import axios, { AxiosError } from 'axios';
import { HttpError } from 'react-admin';
import { getToken } from './session';

/** URL de l'API : VITE_API_URL (ex. https://tickets-manage-api.onrender.com), localhost par défaut. */
export const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8080').replace(/\/+$/, '');

/** Client HTTP unique : URL de l'API, JSON, jeton JWT ajouté à chaque requête. */
export const http = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/** Messages affichés quand l'API ne renvoie pas d'explication. */
const DEFAULT_MESSAGES: Record<number, string> = {
  0: "Impossible de joindre l'API",
  401: 'Session expirée, veuillez vous reconnecter',
  403: "Vous n'avez pas les droits pour cette action",
  404: 'Élément introuvable',
};

/**
 * Convertit les erreurs axios en HttpError de React Admin : il affiche alors le message de l'API
 * et appelle authProvider.checkError (déconnexion sur 401).
 */
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string; message?: string } | string>) => {
    const status = error.response?.status ?? 0;
    const body = error.response?.data;
    const message =
      (typeof body === 'object' && body !== null && (body.error || body.message)) ||
      (typeof body === 'string' && body) ||
      DEFAULT_MESSAGES[status] ||
      error.message;
    return Promise.reject(new HttpError(message, status, body));
  },
);
