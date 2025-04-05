import { useDataProvider } from "react-admin";
import { useEventStore } from "../../store/eventStore";

const StatusUpdateButton = ({ eventId, initialStatus }: { eventId: number, initialStatus: string }) => {
  const { statuses, updateStatus } = useEventStore();
  const dataProvider = useDataProvider(); // Récupération du dataProvider
  const currentStatus = statuses[eventId] || initialStatus;

  return (
    <div className="flex gap-2">
      <button 
        onClick={() => updateStatus(eventId, "Published", dataProvider)} // Passe dataProvider ici
        disabled={currentStatus === "Publised"}
        className="bg-green-500 text-white px-2 py-1 rounded disabled:opacity-50"
      >
        Published
      </button>
      <button 
        onClick={() => updateStatus(eventId, "Canceled", dataProvider)} // Passe dataProvider ici
        disabled={currentStatus === "Canceled"}
        className="bg-red-500 text-white px-2 py-1 rounded disabled:opacity-50"
      >
        Canceled
      </button>
    </div>
  );
};

export default StatusUpdateButton;
