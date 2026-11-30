import { Datagrid, EditButton, List, NumberField, SelectField, TextField } from 'react-admin';
import { AriaryField } from '../shared/format';
import { TICKET_TYPE_CHOICES } from './ticketType';

export const TicketList = () => (
  <List sort={{ field: 'eventTitle', order: 'ASC' }}>
    <Datagrid rowClick="show">
      <TextField source="eventTitle" label="Événement" />
      <SelectField source="type" label="Type" choices={TICKET_TYPE_CHOICES} />
      <AriaryField source="price" label="Prix" textAlign="right" />
      <NumberField source="availableQuantity" label="Disponibles" locales="fr-FR" />
      <NumberField source="maxPerUser" label="Limite / personne" locales="fr-FR" />
      <NumberField source="soldQuantity" label="Vendus" locales="fr-FR" />
      <EditButton />
    </Datagrid>
  </List>
);
