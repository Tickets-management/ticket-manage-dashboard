import { Create, DateInput, required, SimpleForm, TextInput, TimeInput } from 'react-admin';

/** Nouvel événement : créé en brouillon, avec l'administrateur connecté comme organisateur */
const EventCreate = () => (
  <Create redirect="list" title="Créer un événement">
    <SimpleForm>
      <TextInput source="title" label="Titre" validate={required()} fullWidth />
      <TextInput source="description" label="Description" multiline minRows={3} fullWidth />
      <DateInput source="date" label="Date" validate={required()} />
      <TimeInput source="time" label="Heure" validate={required()} />
      <TextInput source="location" label="Lieu" validate={required()} fullWidth />
    </SimpleForm>
  </Create>
);

export default EventCreate;
