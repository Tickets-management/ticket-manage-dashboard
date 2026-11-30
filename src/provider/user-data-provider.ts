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
  /** Liste paginée, avec recherche par nom (filtre q) */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const { page = 1, perPage = 10 } = params.pagination ?? {};
    const { field = 'idUser', order = 'ASC' } = params.sort ?? {};
    const query = {
      page: page - 1,
      size: perPage,
      sortBy: field === 'id' ? 'idUser' : field,
      direction: order.toLowerCase(),
    };

    const { data } = params.filter?.q
      ? await http.get<Page<User>>('/users/admin/search', { params: { ...query, name: params.filter.q } })
      : await http.get<Page<User>>('/users/admin/paginate', { params: query });

    return { data: data.content.map((user) => ({ ...user, id: user.idUser })), total: data.totalElements };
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
