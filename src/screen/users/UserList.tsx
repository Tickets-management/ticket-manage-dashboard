import { Datagrid, DateField, List, TextField } from 'react-admin';

export const UserList = () => {
  return (
    <List>
      <Datagrid>
        <TextField source='id' />
        <TextField source='name' />
        <TextField source='email' />
        <DateField source='created_at' />
        <TextField source='role.role_name' />
      </Datagrid>
    </List>
  );
};