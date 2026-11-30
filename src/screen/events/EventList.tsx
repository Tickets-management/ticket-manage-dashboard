import { Datagrid, DateField, List, SelectInput, TextField, TextInput } from 'react-admin';
import StatusUpdateButton from './StatusUpdateButton';
import { TimeField } from '../shared/format';
import { EventStatusField } from './eventStatus';
import { EVENT_STATUS_CHOICES } from './eventStatusChoices';

const eventFilters = [
  <TextInput key="q" source="q" label="Rechercher un titre" alwaysOn />,
  <SelectInput key="status" source="status" label="Statut" choices={EVENT_STATUS_CHOICES} />,
  <TextInput key="location" source="location" label="Lieu" />,
];

export const EventList = () => (
  <List filters={eventFilters} sort={{ field: 'date', order: 'ASC' }}>
    <Datagrid rowClick="show">
      <TextField source="eventId" label="ID" />
      <TextField source="title" label="Titre" />
      <DateField source="date" label="Date" locales="fr-FR" />
      <TimeField source="time" label="Heure" />
      <TextField source="location" label="Lieu" />
      <EventStatusField label="Statut" sortable={false} />
      <TextField source="organizer" label="Organisateur" sortable={false} />
      <DateField source="createdAt" label="Créé le" locales="fr-FR" />
      <StatusUpdateButton label="Changer le statut" />
    </Datagrid>
  </List>
);
