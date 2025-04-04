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
    GetManyParams,
    GetManyReferenceParams,
    GetManyReferenceResult,
    GetManyResult,
    GetOneParams,
    GetOneResult,
    Identifier,
    QueryFunctionContext,
    RaRecord,
    UpdateManyParams,
    UpdateManyResult,
    UpdateParams,
    UpdateResult,
} from 'react-admin';

import { eventDataProvider } from './provider/event-data-provider';
import { userDataProvider } from './provider/user-data-provider';
import { ticketDataProvider } from './provider/ticket-data-provider'
import { reservationDataProvider } from './provider/reservation-data-provider'

const getDataProvider = (resource: string) => {
    switch (resource) {
      case 'users':
        return userDataProvider;
      case 'events':
        return eventDataProvider;
      case 'reservations':
        return reservationDataProvider;
      case 'tickets':
        return ticketDataProvider;
      default:
        throw new Error('No data provider');
    }
  };

export const dataProvider: DataProvider = {
    getList: async function <RecordType extends RaRecord = any>(
      resource: string,
      params: GetListParams & QueryFunctionContext
    ): Promise<GetListResult<RecordType>> {
      const currentDataProvider = getDataProvider(resource)
      return currentDataProvider.getList(params)
    },
    getOne: async function <RecordType extends RaRecord = any>(
      resource: string,
      params: GetOneParams<RecordType> & QueryFunctionContext
    ): Promise<GetOneResult<RecordType>> {
      const currentDataProvider = getDataProvider(resource)
      return currentDataProvider.getOne(params)
    },
    update: async function <RecordType extends RaRecord = any>(resource: string, params: UpdateParams): Promise<UpdateResult<RecordType>> {
      const currentDataProvider = getDataProvider(resource)
      return currentDataProvider.update(params)
    },
    getMany: function <RecordType extends RaRecord = any>(
      resource: string,
      params: GetManyParams<RecordType> & QueryFunctionContext
    ): Promise<GetManyResult<RecordType>> {
      throw new Error('Function not implemented.');
    },
    getManyReference: function <RecordType extends RaRecord = any>(
      resource: string,
      params: GetManyReferenceParams & QueryFunctionContext
    ): Promise<GetManyReferenceResult<RecordType>> {
      throw new Error('Function not implemented.');
    },
    updateMany: function <RecordType extends RaRecord = any>(resource: string, params: UpdateManyParams): Promise<UpdateManyResult<RecordType>> {
      throw new Error('Function not implemented.');
    },
    create: function <RecordType extends Omit<RaRecord, 'id'> = any, ResultRecordType extends RaRecord = RecordType & { id: Identifier }>(
      resource: string,
      params: CreateParams
    ): Promise<CreateResult<ResultRecordType>> {
      const currentDataProvider = getDataProvider(resource);
      return currentDataProvider.create(params);
    },
    delete: function <RecordType extends RaRecord = any>(resource: string, params: DeleteParams<RecordType>): Promise<DeleteResult<RecordType>> {
      const currentDataProvider = getDataProvider(resource);
      return currentDataProvider.delete(params);
    },
    deleteMany: function <RecordType extends RaRecord = any>(resource: string, params: DeleteManyParams<RecordType>): Promise<DeleteManyResult<RecordType>> {
      const currentDataProvider = getDataProvider(resource);
      return currentDataProvider.deleteMany(params);
    },
};