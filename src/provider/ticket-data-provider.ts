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
import { matchesText, sortAndPaginate } from './list-utils';

interface TicketSale {
  soldQuantity: number;
}

interface Ticket {
  ticketId: number;
  type: string;
  price: number;
  availableQuantity: number;
  maxPerUser: number;
  ticketSales?: TicketSale[];
}

interface EventWithTickets {
  eventId: number;
  title: string;
  tickets: Ticket[];
}

const soldQuantity = (ticket: Ticket) =>
  (ticket.ticketSales ?? []).reduce((sum, sale) => sum + sale.soldQuantity, 0);

export const ticketDataProvider = {
  /** Tous les billets (regroupés par événement côté API, mis à plat ici), filtrables et triables */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const { data } = await http.get<EventWithTickets[]>('/tickets/events/grouped', {
      params: { size: 1000 },
    });
    const { q, eventId, type, availability } = params.filter ?? {};

    const tickets = data
      .flatMap((event) =>
        event.tickets.map((ticket) => ({
          ...ticket,
          id: ticket.ticketId,
          eventId: event.eventId,
          eventTitle: event.title,
          soldQuantity: soldQuantity(ticket),
        })),
      )
      .filter(
        (ticket) =>
          matchesText(q, ticket.eventTitle, ticket.type) &&
          (!eventId || ticket.eventId === Number(eventId)) &&
          (!type || ticket.type === type) &&
          (!availability ||
            (availability === 'soldout' ? ticket.availableQuantity === 0 : ticket.availableQuantity > 0)),
      );

    return sortAndPaginate(tickets, params);
  },

  getOne: async (params: GetOneParams): Promise<GetOneResult> => {
    const { data } = await http.get<Ticket>(`/tickets/ticket/${params.id}`);
    return { data: { ...data, id: data.ticketId, soldQuantity: soldQuantity(data) } };
  },

  /** L'API attend le prix, la quantité disponible et la limite par personne en paramètres d'URL */
  update: async (params: UpdateParams): Promise<UpdateResult> => {
    const { id, data, previousData } = params;
    await http.put(`/tickets/${id}`, null, {
      params: {
        price: data.price,
        availableQuantity: data.availableQuantity,
        maxPerUser: data.maxPerUser,
      },
    });
    return { data: { ...previousData, ...data, id } };
  },

  delete: async (params: DeleteParams): Promise<DeleteResult> => {
    await http.delete(`/tickets/${params.id}`);
    return { data: params.previousData ?? ({ id: params.id } as RaRecord) };
  },
};
