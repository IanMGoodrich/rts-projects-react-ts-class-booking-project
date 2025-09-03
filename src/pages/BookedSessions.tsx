import SessionList from '../components/Sessions/SessionList';
import { useSessionsContext } from '../Hooks/sessions-provider';

export default function BookedSessionsPage() {
  const { booked } = useSessionsContext();

  return (
    <main id="sessions-page">
      <header>
        <h2>Booked sessions</h2>
      </header>

      {booked.length > 0 ? (
        <SessionList isBooked='booked' sessions={booked} />
      ) : (
        <p>No bookings yet.</p>
      )}
    </main>
  );
}