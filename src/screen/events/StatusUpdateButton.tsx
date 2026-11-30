import { Button, useNotify, useRecordContext, useRefresh, useUpdate } from 'react-admin';
import type { EventStatus } from '../../provider/event-data-provider';

/** Publier ou annuler un événement depuis la liste (PATCH /events/{id}/status) */
const StatusUpdateButton = (_props: { label?: string }) => {
  const record = useRecordContext<{ id: number; status: EventStatus }>();
  const [update, { isPending }] = useUpdate();
  const notify = useNotify();
  const refresh = useRefresh();

  if (!record) return null;

  const changeStatus = (status: EventStatus) => (event: React.MouseEvent) => {
    event.stopPropagation(); // ne pas ouvrir la fiche de l'événement
    update(
      'events',
      { id: record.id, data: { status }, previousData: record },
      {
        mutationMode: 'pessimistic',
        onSuccess: () => {
          notify(status === 'Published' ? 'Événement publié' : 'Événement annulé', { type: 'success' });
          refresh();
        },
        onError: (error) => notify((error as Error).message, { type: 'error' }),
      },
    );
  };

  return (
    <>
      <Button
        label="Publier"
        color="success"
        disabled={isPending || record.status === 'Published'}
        onClick={changeStatus('Published')}
      />
      <Button
        label="Annuler"
        color="error"
        disabled={isPending || record.status === 'Canceled'}
        onClick={changeStatus('Canceled')}
      />
    </>
  );
};

export default StatusUpdateButton;
