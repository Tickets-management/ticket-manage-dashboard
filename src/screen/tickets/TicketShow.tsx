import { EditButton, NumberField, Show, SimpleShowLayout, SelectField, TextField, TopToolbar } from 'react-admin';
import { AriaryField } from '../shared/format';
import { TICKET_TYPE_CHOICES } from './ticketType';

export const TicketShow = () => (
  <Show actions={<TopToolbar><EditButton /></TopToolbar>}>
    <SimpleShowLayout>
      <TextField source="ticketId" label="ID" />
      <SelectField source="type" label="Type" choices={TICKET_TYPE_CHOICES} />
      <AriaryField source="price" label="Prix" />
      <NumberField source="availableQuantity" label="Disponibles" locales="fr-FR" />
      <NumberField source="maxPerUser" label="Limite / personne" locales="fr-FR" />
      <NumberField source="soldQuantity" label="Vendus" locales="fr-FR" />
    </SimpleShowLayout>
  </Show>
);
