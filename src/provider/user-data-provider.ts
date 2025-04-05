import { 
    DeleteParams,
    DeleteResult,
    GetListParams, 
    GetListResult, 
    GetOneParams, 
    GetOneResult, 
    QueryFunctionContext, 
    RaRecord, 
    UpdateParams, 
    UpdateResult 
} from 'react-admin';
import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/users";

const apiUsers = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
});

export const userDataProvider = {
    getList: async function <RecordType extends RaRecord = any>(
        params: GetListParams & QueryFunctionContext
    ): Promise<GetListResult<RecordType>> {
        const { page, perPage } = params.pagination;
        const { field, order } = params.sort;

        const { data } = await apiUsers.get<{ content: RecordType[]; totalElements: number }>("/admin/paginate", {
            params: {
                page: page - 1,
                size: perPage,
                sortBy: field || "id",
                direction: order?.toLowerCase() || "asc",
            }
        });

        console.log(data);
        
        return {
            data: data.content.map(user => ({ ...user, id: user.idUser})),
            total: data.totalElements,
        };
    },

    getOne: async function <RecordType extends RaRecord = any>(
        params: GetOneParams<RecordType> & QueryFunctionContext
    ): Promise<GetOneResult<RecordType>> {
        const { id } = params;
        const { data } = await apiUsers.get<RecordType>(`/admin/${id}`);

        return { data: { ...data, id: data.idUser } };
    },

    update: async function <RecordType extends RaRecord = any>(
        params: UpdateParams<RecordType>
    ): Promise<UpdateResult<RecordType>> {
        const { id, data } = params;
    
        if (!data.role) {
            throw new Error("Le rôle est requis pour la mise à jour !");
        }
    
        await apiUsers.put(`/admin/${id}/role`, null, {
            params: { role: data.role }
        });
    
        return { data: { id, role: data.role } };
    },

    delete: async function <RecordType extends RaRecord = any>(
        params: DeleteParams<RecordType>
    ): Promise<DeleteResult<RecordType>> {
        const { id } = params;
        await apiUsers.delete(`/admin/${id}`);

        return { data: { id } };
    }

};
