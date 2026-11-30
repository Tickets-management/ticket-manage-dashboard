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
import { http } from '../api/http';


export const reservationDataProvider = {
    getList: async function <RecordType extends RaRecord = any>(
        params: GetListParams & QueryFunctionContext
    ): Promise<GetListResult<RecordType>> {
        const { page, perPage } = params.pagination;
        const { field, order } = params.sort;

        const { data } = await http.get<{ content: RecordType[]; totalElements: number }>("/reservation/reservations", {
            params: {
                page: page - 1,
                size: perPage,
                sortBy: field || "reservationId",
                direction: order?.toLowerCase() || "asc",
            }
        });

        console.log(data);
        
        return {
            data: data.content.map(reservation => ({ ...reservation, id: reservation.reservationId })),
            total: data.totalElements,
        };
    },

    getOne: async function <RecordType extends RaRecord = any>(
        params: GetOneParams<RecordType> & QueryFunctionContext
    ): Promise<GetOneResult<RecordType>> {
        const { id } = params;
        const { data } = await http.get<RecordType>(`/reservation/${id}`);

        return { data: { ...data, id: data.reservationId } };
    },

    update: async function <RecordType extends RaRecord = any>(
        params: UpdateParams<RecordType>
    ): Promise<UpdateResult<RecordType>> {
        const { id, data } = params;
    
        if (!data.status) {
            throw new Error("Status required for update!");
        }
    
        await http.put(`/reservation/admin/${id}/status`, null, {
            params: { status: data.status }
        });
    
        return { data: { id, status: data.status } };
    },

    delete: async function <RecordType extends RaRecord = any>(
        params: DeleteParams<RecordType>
    ): Promise<DeleteResult<RecordType>> {
        const { id } = params;
        await http.delete(`/reservation/${id}`);

        return { data: { id } };
    }
};
