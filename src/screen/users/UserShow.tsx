import { Show, SimpleShowLayout, TextField, DateField } from 'react-admin';

export const UserShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source='id' />
        <TextField source='name' />
        <TextField source='email' />
        <DateField source='created_at' />
        <TextField source='role.role_name' />
      </SimpleShowLayout>
    </Show>
  );
};