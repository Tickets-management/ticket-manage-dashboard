import { GetListParams, GetListResult, GetOneParams, GetOneResult, QueryFunctionContext, RaRecord, UpdateParams, UpdateResult } from 'react-admin';
import axios from 'axios';

// Data fictif for test
import events from '../data/users.json';

const users = "http://localhost/users"
const user = "http://localhost/user/{id}"

const apiUsers = axios.create({
    baseURL: users,
    headers: {
      "Content-Type": "application/json",
    },
  });

const apiUser = axios.create({
  baseURL: user,
  headers: {
    "Content-Type": "application/json",
  },
});

export const userDataProvider = {
    getList: async function <RecordType extends RaRecord = any>(params: GetListParams & QueryFunctionContext): Promise<GetListResult<RecordType>> {
        const { data } = await apiUsers.get<RecordType[]>("/");
        return {
          data,
          total: data.length,
        };
    },
    getOne: async function <RecordType extends RaRecord = any>(params: GetOneParams<RecordType> & QueryFunctionContext): Promise<GetOneResult<RecordType>> {
        const { id } = params;
        const { data } = await apiUser.get<RecordType>(`/${id}`);
        return { data };
    },/*
    update: async function <RecordType extends RaRecord = any>(params: UpdateParams): Promise<UpdateResult<RecordType>> {
        const { data: editedUser, id } = params;
        const { data } = await apiClient.put<RecordType>(`/${id}`, editedUser);
        return { data };
    },*/
};