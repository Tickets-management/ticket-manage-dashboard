import { Datagrid, DateField, List, SelectField, TextField, TextInput } from 'react-admin';
import { ROLE_CHOICES } from './userRole';

const userFilters = [<TextInput key="q" source="q" label="Rechercher un nom" alwaysOn />];

export const UserList = () => (
  <List filters={userFilters} sort={{ field: 'idUser', order: 'ASC' }}>
    <Datagrid rowClick="show">
      <TextField source="idUser" label="ID" />
      <TextField source="name" label="Nom" />
      <TextField source="email" label="Email" />
      <DateField source="createdAt" label="Inscrit le" locales="fr-FR" />
      <SelectField source="role" label="Rôle" choices={ROLE_CHOICES} />
    </Datagrid>
  </List>
);
