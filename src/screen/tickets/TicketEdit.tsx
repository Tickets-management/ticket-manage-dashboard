import { Edit, minValue, NumberInput, required, SimpleForm, TextField } from 'react-admin';

export const TicketEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextField source="type" label="Type" />
      <NumberInput source="price" label="Prix (Ar)" validate={[required(), minValue(0)]} />
      <NumberInput source="availableQuantity" label="Billets disponibles" validate={[required(), minValue(0)]} />
      <NumberInput source="maxPerUser" label="Limite par personne" validate={[required(), minValue(1)]} />
    </SimpleForm>
  </Edit>
);
