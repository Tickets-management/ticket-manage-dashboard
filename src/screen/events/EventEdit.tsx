import { DateInput, Edit, required, SelectInput, SimpleForm, TextInput, TimeInput } from 'react-admin';
import { EVENT_STATUS_CHOICES } from './eventStatusChoices';

export const EventEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextInput source="title" label="Titre" validate={required()} fullWidth />
      <TextInput source="description" label="Description" multiline minRows={3} fullWidth />
      <DateInput source="date" label="Date" validate={required()} />
      <TimeInput source="time" label="Heure" validate={required()} />
      <TextInput source="location" label="Lieu" validate={required()} fullWidth />
      <SelectInput source="status" label="Statut" choices={EVENT_STATUS_CHOICES} validate={required()} />
    </SimpleForm>
  </Edit>
);
