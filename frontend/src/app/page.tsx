'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function HomePage() {
  const [flightId, setFlightId] = useState('');
  const router = useRouter();

  const trackFlight = () => {
    if (!flightId.trim()) {
      alert('Please enter a Flight ID');
      return;
    }
    router.push(`/flights/status/${flightId}`);
  };

  return (
    <main className={styles.container}>
      <div className={styles.overlay}>
        <h1 className={styles.title}>✈️ Travel Booking App</h1>

        <p className={styles.subtitle}>
          Book flights and track live flight status in real time.
        </p>

        {/* 🔥 LIVE FLIGHT STATUS SECTION */}
        <div className={styles.trackerCard}>
          <h3 className={styles.cardTitle}>
            Live Flight Status
          </h3>

          <p className={styles.cardDesc}>
            Enter your Flight ID to get real-time updates
            including delays, boarding status, and ETA.
          </p>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder="Enter Flight ID (e.g. AI-101)"
              value={flightId}
              onChange={e => setFlightId(e.target.value)}
            />
          </div>

          <button
            className={styles.trackBtn}
            onClick={trackFlight}
          >
             Track Flight
          </button>
          <button
  onClick={() => router.push('/dashboard')}
  className={styles.trackBtn}
  style={{ marginTop: 12 }}
>
  Open Dashboard
</button>


          <p className={styles.helperText}>
            No login required • Auto updates every 30s
          </p>
        </div>
      </div>
    </main>
  );
}
