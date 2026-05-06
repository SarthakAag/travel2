'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

type Flight = {
  id: string;
  flightNumber: string;
};

type FlightStatus = {
  flightId: string;
  status: string;
  delayReason?: string;
  estimatedArrival?: string;
};

const STATUS_OPTIONS = [
  'ON_TIME',
  'BOARDING',
  'DELAYED',
  'DEPARTED',
  'ARRIVED',
];

export default function AdminFlightStatusPage() {
  const searchParams = useSearchParams();
  const preselectedFlightId = searchParams.get('flightId');

  const [flights, setFlights] = useState<Flight[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<string>(
    preselectedFlightId || ''
  );
  const [status, setStatus] = useState<FlightStatus>({
    flightId: preselectedFlightId || '',
    status: 'ON_TIME',
  });
  const [message, setMessage] = useState<string | null>(null);

 
  // ✅ LOAD FLIGHTS FROM ADMIN API (FIXED)
  useEffect(() => {
    fetch('http://localhost:8080/api/admin/flights', {
      cache: 'no-store',
    })
      .then(res => res.json())
      .then(data =>
        setFlights(Array.isArray(data) ? data : [])
      );
  }, []);

  // ================= AUTO-SELECT FROM URL =================
  useEffect(() => {
    if (preselectedFlightId) {
      setSelectedFlight(preselectedFlightId);
    }
  }, [preselectedFlightId]);

  // ================= LOAD FLIGHT STATUS =================
  useEffect(() => {
    if (!selectedFlight) return;

    fetch(
      `http://localhost:8080/api/flights/status/${selectedFlight}`
    )
      .then(res => res.json())
      .then(data =>
        setStatus({
          flightId: selectedFlight,
          status: data.status,
          delayReason: data.delayReason || '',
          estimatedArrival: data.estimatedArrival || '',
        })
      );
  }, [selectedFlight]);

  // ================= UPDATE STATUS =================
  const updateStatus = async () => {
    await fetch(
      `http://localhost:8080/api/admin/flight-status/${selectedFlight}/status`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(status),
      }
    );

    setMessage('✅ Flight status updated successfully');
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>✈️ Admin – Flight Status</h1>

        {/* ===== SELECT FLIGHT ===== */}
        <select
          style={styles.input}
          value={selectedFlight}
          onChange={e => setSelectedFlight(e.target.value)}
        >
          <option value="">Select Flight</option>
          {flights.map(f => (
            <option key={f.id} value={f.id}>
              {f.flightNumber}
            </option>
          ))}
        </select>

        {selectedFlight && (
          <>
            {/* ===== STATUS ===== */}
            <select
              style={styles.input}
              value={status.status}
              onChange={e =>
                setStatus({
                  ...status,
                  status: e.target.value,
                })
              }
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {/* ===== DELAY REASON ===== */}
            {status.status === 'DELAYED' && (
              <input
                style={styles.input}
                placeholder="Delay Reason"
                value={status.delayReason}
                onChange={e =>
                  setStatus({
                    ...status,
                    delayReason: e.target.value,
                  })
                }
              />
            )}

            {/* ===== ETA ===== */}
            <input
              type="datetime-local"
              style={styles.input}
              value={status.estimatedArrival
  ? status.estimatedArrival.slice(0, 16)
  : ''}

              onChange={e =>
                setStatus({
                  ...status,
                  estimatedArrival: e.target.value,
                })
              }
            />

            <button
              style={styles.button}
              onClick={updateStatus}
            >
              Update Status
            </button>
          </>
        )}

        {message && (
          <p style={styles.success}>{message}</p>
        )}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f5f6fa',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    background: '#fff',
    width: '100%',
    maxWidth: 480,
    padding: 24,
    borderRadius: 16,
    boxShadow: '0 16px 32px rgba(0,0,0,0.08)',
  },
  title: {
    marginBottom: 20,
    fontSize: 22,
    fontWeight: 700,
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    marginBottom: 12,
    borderRadius: 8,
    border: '1px solid #d1d5db',
  },
  button: {
    width: '100%',
    padding: 12,
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontWeight: 600,
    cursor: 'pointer',
  },
  success: {
    marginTop: 12,
    color: '#16a34a',
    fontWeight: 600,
  },
};
