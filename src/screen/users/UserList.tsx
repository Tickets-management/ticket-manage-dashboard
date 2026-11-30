import { searchSx, selectSx, dateSx } from '../shared/filterSx';
import { Datagrid, DateField, DateInput, List, SearchInput, SelectInput } from 'react-admin';
import { ChipField, PersonField } from '../shared/cells';
import { ROLE } from '../shared/statusMaps';
import { ResponsiveList } from '../shared/ResponsiveList';
import { SoftChip } from '../shared/SoftChip';
import { ROLE_CHOICES } from './userRole';

const userFilters = [
  <SearchInput key="q" source="q" placeholder="Nom ou email" sx={searchSx} alwaysOn />,
  <SelectInput key="role" source="role" label="Rôle" choices={ROLE_CHOICES} sx={selectSx} alwaysOn />,
  <DateInput key="createdAt_gte" source="createdAt_gte" label="Inscrit du" sx={dateSx} alwaysOn />,
  <DateInput key="createdAt_lte" source="createdAt_lte" label="au" sx={dateSx} alwaysOn />,
];

export const UserList = () => (
  <List filters={userFilters} sort={{ field: 'name', order: 'ASC' }} perPage={10}>
    <ResponsiveList
      primary={(record) => record.name}
      secondary={(record) => record.email}
      tertiary={(record) => {
        const [label, tone] = ROLE[record.role] ?? [record.role, 'neutral'];
        return <SoftChip label={label} tone={tone} />;
      }}
    >
      <Datagrid rowClick="show">
        <PersonField source="name" label="Utilisateur" nameSource="name" emailSource="email" sortBy="name" />
        <ChipField source="role" map={ROLE} label="Rôle" sortBy="role" />
        <DateField source="createdAt" label="Inscrit le" locales="fr-FR" />
      </Datagrid>
    </ResponsiveList>
  </List>
);
