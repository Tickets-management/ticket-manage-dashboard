import { DateField, SelectField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { ROLE_CHOICES } from './userRole';

export const UserShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="idUser" label="ID" />
      <TextField source="name" label="Nom" />
      <TextField source="email" label="Email" />
      <DateField source="createdAt" label="Inscrit le" showTime locales="fr-FR" />
      <SelectField source="role" label="Rôle" choices={ROLE_CHOICES} />
    </SimpleShowLayout>
  </Show>
);
