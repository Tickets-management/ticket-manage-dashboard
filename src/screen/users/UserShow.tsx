import { Show, SimpleShowLayout, TextField, DateField } from 'react-admin';

export const UserShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source='idUser' />
        <TextField source='name' />
        <TextField source='email' />
        <DateField source='createdAt' />
        <TextField source='role' />
      </SimpleShowLayout>
    </Show>
  );
};