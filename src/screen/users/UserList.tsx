import { Datagrid, DateField, List, TextField } from 'react-admin';

export const UserList = () => {
  return (
    <List sx={{width: 100}}>
      <Datagrid>
        <TextField source='idUser' />
        <TextField source='name' />
        <TextField source='email' />
        <DateField source='createdAt' />
        <TextField source='role' />
      </Datagrid>
    </List>
  );
};