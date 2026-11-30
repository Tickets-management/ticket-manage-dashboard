import { http } from '../api/http';
import { decodeToken, getToken } from '../api/session';

interface UserSummary {
  idUser: number;
  email: string;
}

let cache: { email: string; id: number } | null = null;

/**
 * Identifiant de l'administrateur connecté. Le jeton ne contient que son email :
 * on le retrouve une fois via la recherche d'utilisateurs, puis on le garde en mémoire.
 */
export const getCurrentAdminId = async (): Promise<number> => {
  const token = getToken();
  const email = token ? decodeToken(token)?.sub : undefined;
  if (!email) {
    throw new Error('Session expirée, veuillez vous reconnecter');
  }
  if (cache?.email === email) {
    return cache.id;
  }

  const { data } = await http.get<{ content: UserSummary[] }>('/users/admin/search', {
    params: { email, size: 5 },
  });
  const me = data.content.find((user) => user.email.toLowerCase() === email.toLowerCase());
  if (!me) {
    throw new Error('Compte administrateur introuvable');
  }
  cache = { email, id: me.idUser };
  return me.idUser;
};
