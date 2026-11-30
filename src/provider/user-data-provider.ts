import {
  DeleteParams,
  DeleteResult,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  RaRecord,
  UpdateParams,
  UpdateResult,
} from 'react-admin';
import { http } from '../api/http';
import { inDateRange, matchesText, sortAndPaginate } from './list-utils';

export type Role = 'ADMIN' | 'USER';

interface User {
  idUser: number;
  name: string;
  email: string;
  role: Role;
  createdAt: string | null;
}

interface Page<T> {
  content: T[];
  totalElements: number;
}

export const userDataProvider = {
  /** Liste filtrable (recherche nom/email, rôle, date d'inscription) ; tri et pagination dans le navigateur */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const { data } = await http.get<Page<User>>('/users/admin/paginate', {
      params: { page: 0, size: 1000, sortBy: 'idUser', direction: 'asc' },
    });
    const { q, role, createdAt_gte, createdAt_lte } = params.filter ?? {};

    const users = data.content
      .map((user) => ({ ...user, id: user.idUser }))
      .filter(
        (user) =>
          matchesText(q, user.name, user.email) &&
          (!role || user.role === role) &&
          inDateRange(user.createdAt, createdAt_gte, createdAt_lte),
      );

    return sortAndPaginate(users, params);
  },

  getOne: async (params: GetOneParams): Promise<GetOneResult> => {
    const { data } = await http.get<User>(`/users/admin/${params.id}`);
    return { data: { ...data, id: data.idUser } };
  },

  /** Seul le rôle est modifiable depuis le dashboard */
  update: async (params: UpdateParams): Promise<UpdateResult> => {
    const { id, data, previousData } = params;
    if (!data.role) {
      throw new Error('Le rôle est obligatoire');
    }
    await http.put(`/users/admin/${id}/role`, null, { params: { role: data.role } });
    return { data: { ...previousData, role: data.role, id } };
  },

  delete: async (params: DeleteParams): Promise<DeleteResult> => {
    await http.delete(`/users/admin/${params.id}`);
    return { data: params.previousData ?? ({ id: params.id } as RaRecord) };
  },
};
