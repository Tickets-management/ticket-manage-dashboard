import { FunctionField, NumberField } from 'react-admin';

/** Formats français, quel que soit le navigateur */
export const LOCALE = 'fr-FR';

/** Prix en ariary : 20 000 Ar (aligné à droite comme les autres nombres) */
export const AriaryField = ({ source, label }: { source: string; label?: string; textAlign?: 'right' }) => (
  <NumberField
    source={source}
    label={label}
    textAlign="right"
    locales={LOCALE}
    options={{ style: 'currency', currency: 'MGA', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }}
  />
);

/** Heure sans les secondes : 20:00 */
export const TimeField = ({ source, label, sortable }: { source: string; label?: string; sortable?: boolean }) => (
  <FunctionField
    source={source}
    label={label}
    sortable={sortable}
    render={(record: Record<string, unknown>) => String(record?.[source] ?? '').slice(0, 5)}
  />
);
