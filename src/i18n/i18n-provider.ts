import polyglotI18nProvider from 'ra-i18n-polyglot';
import french from 'ra-language-french';

/** Textes propres au dashboard, par-dessus la traduction française de React Admin */
const messages = {
  ...french,
  ra: {
    ...french.ra,
    auth: {
      ...french.ra.auth,
      username: 'Email', // l'API identifie les comptes par leur email
    },
  },
};

/** Interface de React Admin en français (boutons, pagination, messages, page de connexion) */
export const i18nProvider = polyglotI18nProvider(() => messages, 'fr', [{ locale: 'fr', name: 'Français' }], {
  allowMissing: true,
});
