import { DateField, Edit, required, SelectInput, SimpleForm, TextField } from 'react-admin';
import { ROLE_CHOICES } from './userRole';

/** Seul le rôle est modifiable : le nom et l'email appartiennent à l'utilisateur */
export const UserEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextField source="name" label="Nom" />
      <TextField source="email" label="Email" />
      <DateField source="createdAt" label="Inscrit le" locales="fr-FR" />
      <SelectInput source="role" label="Rôle" choices={ROLE_CHOICES} validate={required()} />
    </SimpleForm>
  </Edit>
);
