import { CreateParams, CreateResult, GetListParams, GetListResult, GetOneParams, GetOneResult, Identifier, QueryFunctionContext, RaRecord, UpdateParams, UpdateResult } from 'react-admin';
import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/events"

export const eventDataProvider = {
    getList: async function <RecordType extends RaRecord = any>(
      params: GetListParams & QueryFunctionContext
    ): Promise<GetListResult<RecordType>> {
      try {
        const response = await axios.get(`${API_BASE_URL}/event/paginate`);
        console.log("Reponse API getList:", response.data);
    
        if (!response.data || !Array.isArray(response.data.content)) {
          console.error("Incorrect data ! Expected: { data: [...] }, Received:", response.data);
          return { data: [], total: 0 };
        }
    
        const content = response.data.content.map((eventData: any) => ({
          id: eventData.eventId, // React-Admin nécessite un champ 'id'
          eventId: eventData.eventId,
          date: eventData.date, 
          description: eventData.description,
          location: eventData.location,
          status: eventData.status,
          time: eventData.time,
          title: eventData.title,
          id_organizer: eventData.id_organizer ? { name: eventData.id_organizer.name } : { name: "N/A" }, // Gérer le cas où id_organizer est null
          createdAt: eventData.created_at,
        }));

        return {
          data: content, // Renvoi des données transformées
          total: response.data.totalElements, // Total des événements
        };
      } catch (error) {
        console.log("Error while fetching events data: ", error);
        return { data: [], total: 0 };
      }
    },


    getOne: async function <RecordType extends RaRecord = any>(
      params: GetOneParams<RecordType> & QueryFunctionContext
    ): Promise<GetOneResult<RecordType>> {
      try {
        const { id } = params;
        const response = await axios.get(`${API_BASE_URL}/event/${id}`);
        
        const eventData = response.data;
    
        // Adapter la réponse pour React-Admin
        const formattedData = {
          id: eventData.eventId, // React-Admin exige un champ 'id'
          eventId: eventData.eventId,
          date: eventData.date, 
          description: eventData.description,
          location: eventData.location,
          status: eventData.status,
          time: eventData.time,
          title: eventData.title,
          id_organizer: eventData.id_organizer ? { name: eventData.id_organizer.name } : { name: "N/A" },
          createdAt: eventData.created_at,
        } as unknown as RecordType;
    
        return { data: formattedData };

      } catch (error) {
        console.error(`Error while fetching event ${params.id}:`, error);
        return { data: {} as RecordType };
      }
    },
    
    update: async function <RecordType extends RaRecord = any>(
      params: UpdateParams<RecordType>
    ): Promise<UpdateResult<RecordType>> {
      try {
        const { id, data } = params;
    
        // Transformer les données en format json
        const requestBody = {
          title: data.title || "",
          description: data.description || "",
          date: data.date || "",
          location: data.location || "",
          time: data.time || "",
        }

        console.log(requestBody);
        
          
    
        const response = await axios.put(`${API_BASE_URL}/${id}`, requestBody,
          {
            headers: { "Content-Type": "application/json", }
          },
        );

        console.log(response);
        
    
        // Adapter la réponse pour React-Admin
        const formattedData = {
          id: response.data.eventId, // React-Admin exige un champ 'id'
          title: data.title || "",
          description: data.description || "",
          date: data.date || "",
          location: data.location || "",
          time: data.time || "",

        } as unknown as RecordType;
        
        console.log(formattedData);
        

        return { data: formattedData };

      } catch (error) {
        console.error(`Error while updating event ${params.id}:`, error);
        throw new Error("Error updating event!");
      }
    },
    
    delete: async function <RecordType extends RaRecord = any>(
      params: { id: string | number }
    ): Promise<{ data: RecordType }> {
      try {
        await axios.delete(`${API_BASE_URL}/${params.id}`);
    
        return { data: { id: params.id } as RecordType };
      } catch (error) {
        console.error(`Error while deleting event ${params.id}:`, error);
        throw new Error("Error deleting event!");
      }
    },
    
    create: async function <RecordType extends Omit<RaRecord, 'id'> = any>(
      params: CreateParams<RecordType>
    ): Promise<CreateResult<RecordType & { id: Identifier }>> {
      try {
        const formattedData = {
          title: params.data.title,
          description: params.data.description,
          date: new Date(params.data.date).toISOString().split('T')[0], // YYYY-MM-DD
          time: params.data.time + ":00", // HH:mm:ss
          location: params.data.location,
          status: "DRAFT", // Par défaut
          id_organizer: { eventId: params.data.organizerId } // Remplace par un ID valide de l'organisateur
        };
        
        const response = await axios.post(`${API_BASE_URL}/event`, formattedData);
        console.log("Server response", response.data);
        
        
        return { data: response.data }; // Assurez-vous que le backend renvoie bien un objet contenant un `id`
      } catch (error) {
        console.error("Error while creating event:", error);
        throw new Error("Error creating event!");
      }
    },
    
};