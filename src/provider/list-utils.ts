import type { GetListParams, GetListResult, RaRecord } from 'react-admin';

/** Texte comparable : minuscules, sans accents (« Évènement » trouve « evenement ») */
export const normalize = (value: unknown) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Vrai si l'un des textes contient la recherche (insensible à la casse et aux accents) */
export const matchesText = (query: unknown, ...values: unknown[]) =>
  !query || values.some((value) => normalize(value).includes(normalize(query)));

/** Vrai si la date (AAAA-MM-JJ ou ISO) est dans l'intervalle [from, to], bornes incluses */
export const inDateRange = (value: string | null | undefined, from?: string, to?: string) => {
  if (!from && !to) return true;
  if (!value) return false;
  const day = value.slice(0, 10);
  return (!from || day >= from) && (!to || day <= to);
};

/** Valeur d'un champ, y compris imbriqué (« user.name ») */
const read = (record: RaRecord, path: string): unknown =>
  path.split('.').reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[key], record);

/** Tri puis pagination côté navigateur, au format attendu par React Admin */
export const sortAndPaginate = <T extends RaRecord>(records: T[], params: GetListParams): GetListResult<T> => {
  const { page = 1, perPage = 25 } = params.pagination ?? {};
  const { field, order = 'ASC' } = params.sort ?? {};
  const direction = order === 'ASC' ? 1 : -1;

  const sorted = field
    ? [...records].sort((a, b) => {
        const left = read(a, field);
        const right = read(b, field);
        if (left == null) return 1;
        if (right == null) return -1;
        if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction;
        return normalize(left).localeCompare(normalize(right), 'fr') * direction;
      })
    : records;

  return { data: sorted.slice((page - 1) * perPage, page * perPage), total: sorted.length };
};
