import { useEventStore } from '../../store/eventStore';
import { useCreate } from 'react-admin';
import { useState } from 'react';

const EventCreate = () => {
  const {
    title, description, date, time, location,
    setTitle, setDescription, setDate, setTime, setLocation, reset
  } = useEventStore();

  const [create] = useCreate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const eventData = { title, description, date, time, location }
    console.log("Les données à envoyer: ", eventData);
    

    try {
      await create('events', {
        data: eventData,
      });

      alert('Event created with success!'+ eventData);
      reset(); // Réinitialiser le formulaire après la création

    } catch (error) {
      console.error('Error while creating event :', error);
      alert('Error while the creation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded bg-white shadow-md">
      <h2 className="text-xl font-bold mb-4">Créer un événement</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded "
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {loading ? 'Creation...' : 'Create event'}
        </button>
      </form>
    </div>
  );
};

export default EventCreate;
