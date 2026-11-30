import { searchSx, selectSx, dateSx } from '../shared/filterSx';
import { Datagrid, DateField, DateInput, List, SearchInput, SelectInput, TextField, TextInput } from 'react-admin';
import StatusUpdateButton from './StatusUpdateButton';
import { EVENT_STATUS_CHOICES } from './eventStatusChoices';
import { ChipField, DateTimeField, TwoLineField } from '../shared/cells';
import { EVENT_STATUS } from '../shared/statusMaps';
import { ResponsiveList } from '../shared/ResponsiveList';
import { SoftChip } from '../shared/SoftChip';

const eventFilters = [
  <SearchInput key="q" source="q" placeholder="Rechercher un événement" sx={searchSx} alwaysOn />,
  <SelectInput key="status" source="status" label="Statut" choices={EVENT_STATUS_CHOICES} sx={selectSx} alwaysOn />,
  <DateInput key="date_gte" source="date_gte" label="Du" sx={dateSx} alwaysOn />,
  <DateInput key="date_lte" source="date_lte" label="Au" sx={dateSx} alwaysOn />,
  <TextInput key="location" source="location" label="Lieu" sx={selectSx} />,
];

export const EventList = () => (
  <List filters={eventFilters} sort={{ field: 'date', order: 'ASC' }} perPage={10}>
    <ResponsiveList
      primary={(record) => record.title}
      secondary={(record) =>
        `${new Date(`${record.date}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })} · ${record.location}`
      }
      tertiary={(record) => {
        const [label, tone] = EVENT_STATUS[record.status] ?? [record.status, 'neutral'];
        return <SoftChip label={label} tone={tone} />;
      }}
    >
      <Datagrid rowClick="show">
        <TwoLineField source="title" label="Événement" primary="title" secondary="location" sortBy="title" />
        <DateTimeField source="date" timeSource="time" label="Date" sortBy="date" />
        <ChipField source="status" map={EVENT_STATUS} label="Statut" sortBy="status" />
        <TextField source="organizer" label="Organisateur" />
        <DateField source="createdAt" label="Créé le" locales="fr-FR" />
        <StatusUpdateButton label="Changer le statut" />
      </Datagrid>
    </ResponsiveList>
  </List>
);
