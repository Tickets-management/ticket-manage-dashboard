import { Edit, minValue, NumberInput, required, SelectField, SimpleForm } from 'react-admin';
import { TICKET_TYPE_CHOICES } from './ticketType';

export const TicketEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <SelectField source="type" label="Type" choices={TICKET_TYPE_CHOICES} />
      <NumberInput source="price" label="Prix (Ar)" validate={[required(), minValue(0)]} />
      <NumberInput source="availableQuantity" label="Billets disponibles" validate={[required(), minValue(0)]} />
      <NumberInput source="maxPerUser" label="Limite par personne" validate={[required(), minValue(1)]} />
    </SimpleForm>
  </Edit>
);
