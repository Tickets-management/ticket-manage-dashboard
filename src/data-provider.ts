import {
  CreateParams,
  CreateResult,
  DataProvider,
  DeleteManyParams,
  DeleteManyResult,
  DeleteParams,
  DeleteResult,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  UpdateParams,
  UpdateResult,
} from 'react-admin';

import { eventDataProvider } from './provider/event-data-provider';
import { userDataProvider } from './provider/user-data-provider';
import { ticketDataProvider } from './provider/ticket-data-provider';
import { reservationDataProvider } from './provider/reservation-data-provider';

/** Opérations qu'une ressource peut implémenter ; create est facultatif. */
interface ResourceProvider {
  getList: (params: GetListParams) => Promise<GetListResult>;
  getOne: (params: GetOneParams) => Promise<GetOneResult>;
  update: (params: UpdateParams) => Promise<UpdateResult>;
  delete: (params: DeleteParams) => Promise<DeleteResult>;
  create?: (params: CreateParams) => Promise<CreateResult>;
}

const providers: Record<string, ResourceProvider> = {
  users: userDataProvider,
  events: eventDataProvider,
  reservations: reservationDataProvider,
  tickets: ticketDataProvider,
};

const providerFor = (resource: string): ResourceProvider => {
  const provider = providers[resource];
  if (!provider) {
    throw new Error(`Ressource inconnue : ${resource}`);
  }
  return provider;
};

const notSupported = (operation: string, resource: string) =>
  Promise.reject(new Error(`Opération « ${operation} » non disponible pour ${resource}`));

/** Aiguille chaque appel de React Admin vers le fournisseur de la ressource. */
export const dataProvider: DataProvider = {
  getList: (resource, params) => providerFor(resource).getList(params),
  getOne: (resource, params) => providerFor(resource).getOne(params),
  update: (resource, params) => providerFor(resource).update(params),
  delete: (resource, params) => providerFor(resource).delete(params),

  create: (resource, params) => {
    const provider = providerFor(resource);
    return provider.create ? provider.create(params) : notSupported('créer', resource);
  },

  /** Suppression multiple (cases à cocher des listes) : une suppression par élément */
  deleteMany: async (resource: string, params: DeleteManyParams): Promise<DeleteManyResult> => {
    const provider = providerFor(resource);
    await Promise.all(params.ids.map((id) => provider.delete({ id })));
    return { data: params.ids };
  },

  getMany: async (resource, params) => {
    const provider = providerFor(resource);
    const results = await Promise.all(params.ids.map((id) => provider.getOne({ id })));
    return { data: results.map((result) => result.data) };
  },

  getManyReference: (resource) => notSupported('getManyReference', resource),
  updateMany: (resource) => notSupported('updateMany', resource),
} as DataProvider;
