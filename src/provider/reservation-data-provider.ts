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

export type ReservationStatus = 'Pending' | 'Validated' | 'Rejected' | 'Archived';

interface Reservation {
  reservationId: number;
  ticketQuantity: number;
  status: ReservationStatus;
  reservationDate: string;
  user?: { idUser: number; name: string; email: string } | null;
  ticket?: { ticketId: number; type: string; price: number } | null;
}

interface Page<T> {
  content: T[];
}

interface EventWithTickets {
  eventId: number;
  title: string;
  tickets: { ticketId: number }[];
}

/**
 * L'API ne renvoie pas l'événement d'une réservation : on le retrouve à partir de son billet
 * (billet -> événement, via la liste des billets regroupés par événement).
 */
const loadTicketEvents = async () => {
  const { data } = await http.get<EventWithTickets[]>('/tickets/events/grouped', { params: { size: 1000 } });
  const byTicket = new Map<number, { eventId: number; eventTitle: string }>();
  for (const event of data) {
    for (const ticket of event.tickets) {
      byTicket.set(ticket.ticketId, { eventId: event.eventId, eventTitle: event.title });
    }
  }
  return byTicket;
};

const toRecord = (reservation: Reservation, events: Map<number, { eventId: number; eventTitle: string }>) => {
  const event = reservation.ticket ? events.get(reservation.ticket.ticketId) : undefined;
  return {
    ...reservation,
    id: reservation.reservationId,
    clientName: reservation.user?.name ?? '—',
    clientEmail: reservation.user?.email ?? '',
    ticketType: reservation.ticket?.type ?? null,
    eventId: event?.eventId ?? null,
    eventTitle: event?.eventTitle ?? '—',
    amount: reservation.ticketQuantity * (reservation.ticket?.price ?? 0),
  };
};

export const reservationDataProvider = {
  /** Toutes les réservations (route ADMIN), filtrables (client, statut, événement, billet, période) */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const [{ data }, events] = await Promise.all([
      http.get<Page<Reservation>>('/reservation/reservations', {
        params: { page: 0, size: 1000, sort: 'reservationDate,desc' },
      }),
      loadTicketEvents(),
    ]);
    const { q, status, eventId, ticketType, reservationDate_gte, reservationDate_lte } = params.filter ?? {};

    const reservations = data.content
      .map((reservation) => toRecord(reservation, events))
      .filter(
        (reservation) =>
          matchesText(q, reservation.clientName, reservation.clientEmail) &&
          (!status || reservation.status === status) &&
          (!eventId || reservation.eventId === Number(eventId)) &&
          (!ticketType || reservation.ticketType === ticketType) &&
          inDateRange(reservation.reservationDate, reservationDate_gte, reservationDate_lte),
      );

    return sortAndPaginate(reservations, params);
  },

  getOne: async (params: GetOneParams): Promise<GetOneResult> => {
    const [{ data }, events] = await Promise.all([
      http.get<Reservation>(`/reservation/${params.id}`),
      loadTicketEvents(),
    ]);
    return { data: toRecord(data, events) };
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
