import { Datagrid, FunctionField, List, TextField } from 'react-admin';
import StatusUpdateButton from './StatusUpdateButton';
import { useEventStore } from '../../store/eventStore';



export const EventList = () => {
  const { statuses } = useEventStore();

  return (
    <List>
      <Datagrid>
        <TextField source="eventId" label="ID" />
        <TextField source="date" label="Date" />
        <TextField source="description" label="Description" />
        <TextField source="location" label="Lieu" />
        
        <FunctionField
          label="Statut"
          render={(record) => {
            if (!record || !record.eventId) return "Nothing";
            return statuses[record.eventId] || record.status}
          }
        />

        <TextField source="time" label="Heure" />
        <TextField source="title" label="Titre" />
        <TextField source="id_organizer.name" label="Organisateur" />
        <TextField source="createdAt" label="Créé le" />

        <FunctionField
          label="Change status"
          render={(record) => 
            record && record.eventId ? (
              <StatusUpdateButton 
                key={record.eventId}
                eventId={record.eventId} 
                initialStatus={record.status} 
              />) : null
            }
        />
        <TextField source="id_image.url" label="Image" />
      </Datagrid>
    </List>
  );
};