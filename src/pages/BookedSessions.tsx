import { useEffect } from 'react';
import SessionList from '../components/Sessions/SessionList';
import { useSessionsContext } from '../Store/sessions-context';

export default function BookedSessionsPage() {
  const { booked } = useSessionsContext();
  // eslint-disable-next-line no-console
  console.log('[BookedSessions] context.booked', booked);

  useEffect(() => {
    console.log(booked);
  }, [booked]);

  return (
    <main id="sessions-page">
      <header>
        <h2>Booked sessions</h2>
      </header>

      {booked.length > 0 ? (
        <SessionList sessions={booked} />
      ) : (
        <p>No bookings yet.</p>
      )}
    </main>
  );
}