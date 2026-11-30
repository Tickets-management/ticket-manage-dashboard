import { searchSx, selectSx, dateSx } from '../shared/filterSx';
import { Datagrid, DateInput, List, NumberField, SearchInput, SelectInput } from 'react-admin';
import { AmountField, ChipField, DateTimeField, PersonField, TwoLineField } from '../shared/cells';
import { RESERVATION_STATUS, TICKET_TYPE } from '../shared/statusMaps';
import { useEventChoices } from '../shared/useEventChoices';
import { ResponsiveList } from '../shared/ResponsiveList';
import { SoftChip } from '../shared/SoftChip';

const ariary = (value: number) => `${value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')} Ar`;
import { RESERVATION_STATUS_CHOICES } from './reservationStatus';
import { TICKET_TYPE_CHOICES } from '../tickets/ticketType';

export const ReservationList = () => {
  const eventChoices = useEventChoices();
  const reservationFilters = [
    <SearchInput key="q" source="q" placeholder="Rechercher un client" sx={searchSx} alwaysOn />,
    <SelectInput
      key="status"
      source="status"
      label="Statut"
      choices={RESERVATION_STATUS_CHOICES}
      sx={selectSx}
      alwaysOn
    />,
    <SelectInput key="eventId" source="eventId" label="Événement" choices={eventChoices} sx={selectSx} alwaysOn />,
    <DateInput key="reservationDate_gte" source="reservationDate_gte" label="Du" sx={dateSx} alwaysOn />,
    <DateInput key="reservationDate_lte" source="reservationDate_lte" label="Au" sx={dateSx} alwaysOn />,
    <SelectInput
      key="ticketType"
      source="ticketType"
      label="Type de billet"
      choices={TICKET_TYPE_CHOICES}
      sx={selectSx}
    />,
  ];

  return (
    <List filters={reservationFilters} sort={{ field: 'reservationDate', order: 'DESC' }} perPage={10}>
      <ResponsiveList
        primary={(record) => record.clientName}
        secondary={(record) =>
          `${record.eventTitle} · ${TICKET_TYPE[record.ticketType]?.[0] ?? record.ticketType} × ${record.ticketQuantity} · ${ariary(record.amount)}`
        }
        tertiary={(record) => {
          const [label, tone] = RESERVATION_STATUS[record.status] ?? [record.status, 'neutral'];
          return <SoftChip label={label} tone={tone} />;
        }}
      >
        <Datagrid rowClick="show">
          <PersonField
            source="clientName"
            label="Client"
            nameSource="clientName"
            emailSource="clientEmail"
            sortBy="clientName"
          />
          <TwoLineField
            source="eventTitle"
            label="Événement"
            primary="eventTitle"
            secondary="ticketType"
            secondaryMap={TICKET_TYPE}
            sortBy="eventTitle"
          />
          <NumberField source="ticketQuantity" label="Places" />
          <AmountField source="amount" label="Montant" sortBy="amount" />
          <DateTimeField source="reservationDate" label="Réservée le" sortBy="reservationDate" />
          <ChipField source="status" map={RESERVATION_STATUS} label="Statut" sortBy="status" />
        </Datagrid>
      </ResponsiveList>
    </List>
  );
};
