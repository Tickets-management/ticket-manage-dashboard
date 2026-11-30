import {
  CreateParams,
  CreateResult,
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
import { getCurrentAdminId } from './current-admin';

export type EventStatus = 'Draft' | 'Published' | 'Canceled';

/** Élément de GET /events/all/page (EventDTO) */
interface EventSummary {
  eventId: number;
  title: string;
  description: string | null;
  date: string;
  time: string;
  location: string;
  status: EventStatus;
  organizerName: string | null;
  createdAt: string | null;
}

/** Réponse de GET /events/event/{id} (entité complète) */
interface EventDetail extends Omit<EventSummary, 'organizerName' | 'createdAt'> {
  id_organizer?: { name?: string } | null;
  created_at?: string | null;
  images?: { imageUrl?: string }[];
}

interface Page<T> {
  content: T[];
  totalElements: number;
}

/** Champs qu'un administrateur peut modifier (PUT /events/{id}) ; le statut a sa propre route. */
const EDITABLE_FIELDS = ['title', 'description', 'date', 'time', 'location'] as const;

const toRecord = (event: EventSummary) => ({
  ...event,
  id: event.eventId,
  organizer: event.organizerName ?? '—',
});

export const eventDataProvider = {
  /** Liste paginée, triée et filtrable (statut, lieu, titre) */
  getList: async (params: GetListParams): Promise<GetListResult> => {
    const { page = 1, perPage = 10 } = params.pagination ?? {};
    const { field = 'date', order = 'ASC' } = params.sort ?? {};
    const { status, location, q } = params.filter ?? {};

    const { data } = await http.get<Page<EventSummary>>('/events/all/page', {
      params: {
        page: page - 1,
        size: perPage,
        // les champs affichés n'existent pas tous côté API
        sortBy: field === 'id' || field === 'organizer' ? 'eventId' : field,
        direction: order.toLowerCase(),
        status: status || undefined,
        location: location || undefined,
        title: q || undefined,
      },
    });

    return { data: data.content.map(toRecord), total: data.totalElements };
  },

  getOne: async (params: GetOneParams): Promise<GetOneResult> => {
    const { data } = await http.get<EventDetail>(`/events/event/${params.id}`);
    return {
      data: {
        id: data.eventId,
        eventId: data.eventId,
        title: data.title,
        description: data.description,
        date: data.date,
        time: data.time,
        location: data.location,
        status: data.status,
        organizer: data.id_organizer?.name ?? '—',
        createdAt: data.created_at ?? null,
        imageUrl: data.images?.[0]?.imageUrl ?? null,
      },
    };
  },

  /**
   * N'envoie que les champs modifiables renseignés (l'API ignore les champs absents) :
   * un champ vide n'écrase jamais une valeur existante. Le statut passe par sa propre route.
   */
  update: async (params: UpdateParams): Promise<UpdateResult> => {
    const { id, data, previousData } = params;

    const changes = Object.fromEntries(
      EDITABLE_FIELDS.filter((field) => data[field] !== undefined && data[field] !== previousData?.[field])
        .map((field) => [field, data[field]]),
    );
    if (Object.keys(changes).length > 0) {
      await http.put(`/events/${id}`, changes);
    }
    if (data.status && data.status !== previousData?.status) {
      await http.patch(`/events/${id}/status`, null, { params: { status: data.status } });
    }

    return { data: { ...previousData, ...data, id } };
  },

  /** Nouvel événement en brouillon, organisé par l'administrateur connecté */
  create: async (params: CreateParams): Promise<CreateResult> => {
    const { title, description, date, time, location } = params.data;
    const { data } = await http.post<EventDetail>('/events/event', {
      title,
      description,
      date,
      time,
      location,
      status: 'Draft',
      id_organizer: { idUser: await getCurrentAdminId() },
    });
    return { data: { ...data, id: data.eventId } };
  },

  delete: async (params: DeleteParams): Promise<DeleteResult> => {
    await http.delete(`/events/${params.id}`);
    return { data: params.previousData ?? ({ id: params.id } as RaRecord) };
  },
};
