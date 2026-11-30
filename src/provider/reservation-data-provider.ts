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

export type ReservationStatus = 'Pending' | 'Validated' | 'Rejected' | 'Archived';

interface Reservation {
  reservationId: number;
  ticketQuantity: number;
  status: ReservationStatus;
  reservationDate: string;
}

interface Page<T> {
  content: T[];
  totalElements: number;
}

export const reservationDataProvider = {
  /** Toutes les réservations (route ADMIN), tri au format Spring : sort=champ,sens */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const { page = 1, perPage = 10 } = params.pagination ?? {};
    const { field = 'reservationDate', order = 'DESC' } = params.sort ?? {};
    const sortField = field === 'id' ? 'reservationId' : field;

    const { data } = await http.get<Page<Reservation>>('/reservation/reservations', {
      params: { page: page - 1, size: perPage, sort: `${sortField},${order.toLowerCase()}` },
    });

    return {
      data: data.content.map((reservation) => ({ ...reservation, id: reservation.reservationId })),
      total: data.totalElements,
    };
  },

  getOne: async (params: GetOneParams): Promise<GetOneResult> => {
    const { data } = await http.get<Reservation>(`/reservation/${params.id}`);
    return { data: { ...data, id: data.reservationId } };
  },

  update: async (params: UpdateParams): Promise<UpdateResult> => {
    const { id, data, previousData } = params;
    if (!data.status) {
      throw new Error('Le statut est obligatoire');
    }
    await http.put(`/reservation/admin/${id}/status`, null, { params: { status: data.status } });
    return { data: { ...previousData, ...data, id } };
  },

  delete: async (params: DeleteParams): Promise<DeleteResult> => {
    await http.delete(`/reservation/${params.id}`);
    return { data: params.previousData ?? ({ id: params.id } as RaRecord) };
  },
};
