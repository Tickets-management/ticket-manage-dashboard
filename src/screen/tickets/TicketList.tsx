import { searchSx, selectSx } from '../shared/filterSx';
import {
  Datagrid,
  EditButton,
  List,
  NumberField,
  SearchInput,
  SelectInput,
  TextField,
  useRecordContext,
} from 'react-admin';
import { Box } from '@mui/material';
import { AriaryField } from '../shared/format';
import { ChipField } from '../shared/cells';
import { SoftChip } from '../shared/SoftChip';
import { TICKET_TYPE } from '../shared/statusMaps';
import { useEventChoices } from '../shared/useEventChoices';
import { ResponsiveList } from '../shared/ResponsiveList';

const ariary = (value: number) => `${value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')} Ar`;
import { TICKET_TYPE_CHOICES } from './ticketType';

/** Places disponibles, avec une pastille « Épuisé » quand il n'en reste plus */
const AvailabilityField = (_props: { label?: string; sortBy?: string }) => {
  const record = useRecordContext<{ availableQuantity: number }>();
  if (!record) return null;
  return record.availableQuantity === 0 ? (
    <SoftChip label="Épuisé" tone="error" />
  ) : (
    <Box component="span" sx={{ fontWeight: 600 }}>
      {record.availableQuantity.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')}
    </Box>
  );
};

export const TicketList = () => {
  const eventChoices = useEventChoices();
  const ticketFilters = [
    <SearchInput key="q" source="q" placeholder="Rechercher un événement" sx={searchSx} alwaysOn />,
    <SelectInput key="eventId" source="eventId" label="Événement" choices={eventChoices} sx={selectSx} alwaysOn />,
    <SelectInput key="type" source="type" label="Type" choices={TICKET_TYPE_CHOICES} sx={selectSx} alwaysOn />,
    <SelectInput
      key="availability"
      source="availability"
      label="Disponibilité"
      choices={[
        { id: 'available', name: 'En vente' },
        { id: 'soldout', name: 'Épuisé' },
      ]}
      sx={selectSx}
      alwaysOn
    />,
  ];

  return (
    <List filters={ticketFilters} sort={{ field: 'eventTitle', order: 'ASC' }} perPage={10}>
      <ResponsiveList
        primary={(record) => record.eventTitle}
        secondary={(record) => `${TICKET_TYPE[record.type]?.[0] ?? record.type} · ${ariary(record.price)}`}
        tertiary={(record) =>
          record.availableQuantity === 0 ? (
            <SoftChip label="Épuisé" tone="error" />
          ) : (
            `${record.availableQuantity} places`
          )
        }
      >
        <Datagrid rowClick="show">
          <TextField source="eventTitle" label="Événement" sx={{ fontWeight: 700 }} />
          <ChipField source="type" map={TICKET_TYPE} label="Type" sortBy="type" />
          <AriaryField source="price" label="Prix" textAlign="right" />
          <AvailabilityField label="Disponibles" sortBy="availableQuantity" />
          <NumberField source="maxPerUser" label="Limite / personne" locales="fr-FR" />
          <EditButton />
        </Datagrid>
      </ResponsiveList>
    </List>
  );
};
