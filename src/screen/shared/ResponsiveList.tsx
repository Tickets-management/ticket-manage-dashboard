import type { ReactElement, ReactNode } from 'react';
import { useMediaQuery, type Theme } from '@mui/material';
import { SimpleList, type RaRecord } from 'react-admin';

interface ResponsiveListProps {
  /** Tableau affiché sur ordinateur et tablette */
  children: ReactElement;
  /** Version mobile : une ligne par élément */
  primary: (record: RaRecord) => ReactNode;
  secondary: (record: RaRecord) => ReactNode;
  tertiary?: (record: RaRecord) => ReactNode;
}

/** Tableau sur grand écran, liste compacte (titre, sous-titre, info à droite) sur mobile */
export const ResponsiveList = ({ children, primary, secondary, tertiary }: ResponsiveListProps) => {
  const isSmall = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
  return isSmall ? (
    <SimpleList primaryText={primary} secondaryText={secondary} tertiaryText={tertiary} linkType="show" />
  ) : (
    children
  );
};
