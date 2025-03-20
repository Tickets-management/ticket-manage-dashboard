import { Button, DateInput, Edit, NumberInput, SaveButton, ShowButton, SimpleForm, TextInput, Toolbar, TopToolbar } from 'react-admin';

export const UserEdit = () => (
    <Edit>
      <SimpleForm>
        <TextInput disabled label='Id' source='id' />
        <TextInput source='name' />
        <TextInput source='email' />
        <DateInput source='created_at' />
        <TextInput source='role.role_name' />
      </SimpleForm>
    </Edit>
);