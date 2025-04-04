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

const API_BASE_URL = "http://localhost:8080/tickets";

const apiTickets = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

interface TicketSales {
    ticketSalesId: number;
    soldQuantity: number;
    createdAt: string;
}

interface Ticket {
    ticketId: number;
    type: string;
    price: number;
    availableQuantity: number;
    maxPerUser: number;
}

interface EventWithTickets {
    eventId: number;
    title: string;
    tickets: Ticket[];
}

export const ticketDataProvider = {
    getList: async function <RecordType extends RaRecord = any>(
        params: GetListParams & QueryFunctionContext
    ): Promise<GetListResult<RecordType>> {
        const { data } = await apiTickets.get<RecordType[]>("/events/grouped");

        if (!Array.isArray(data)) {
            throw new Error("Format de données incorrect, une liste était attendue !");
        }

        const ticketsFormatted = data.flatMap(event =>
            event.tickets.map((ticket: Ticket) => {
                const totalSold = ticket.ticketSales.reduce((sum: number, sale: TicketSales) => sum + sale.soldQuantity, 0);

                return {
                    ...ticket,
                    id: ticket.ticketId, 
                    eventId: event.eventId,
                    eventTitle: event.title, 
                    soldQuantity: totalSold,
                    isActive: totalSold > 0
                };
            })
        );

        return {
            data: ticketsFormatted,
            total: ticketsFormatted.length,
        };
    },

    getOne: async function <RecordType extends RaRecord = any>(
        params: GetOneParams<RecordType> & QueryFunctionContext
    ): Promise<GetOneResult<RecordType>> {
        const { id } = params;
        const { data } = await apiTickets.get<RecordType>(`/ticket/${id}`);

        return { data: { ...data, id: data.ticketId } };
    },

    update: async function <RecordType extends RaRecord = any>(
        params: UpdateParams<RecordType>
    ): Promise<UpdateResult<RecordType>> {
        const { id, data } = params;
        const { price, availableQuantity, maxPerUser } = data;
        
        // Mise à jour via le backend
        await apiTickets.put(`/${id}`, {
            price,
            availableQuantity,
            maxPerUser
        });

        return { data: { id, ...data } };
    },

    toggleAvailability: async function <RecordType extends RaRecord = any>(
        params: UpdateParams<RecordType>
    ): Promise<UpdateResult<RecordType>> {
        const { id, data } = params;
        const { isActive } = data;
        
        // Toggle de la disponibilité du billet via le backend
        await apiTickets.put(`/${id}/toggle`, { isAvailable: isActive });

        return { data: { id, ...data } };
    },

    delete: async function <RecordType extends RaRecord = any>(
        params: DeleteParams<RecordType>
    ): Promise<DeleteResult<RecordType>> {
        const { id } = params;
        await apiTickets.delete(`/${id}`);

        return { data: { id } };
    }
};
