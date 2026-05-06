'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';

type FlightStatus = {
  flightId: string;
  status: string;
  delayReason?: string;
  scheduledDeparture?: string;
  revisedDeparture?: string;
  scheduledArrival?: string;
  estimatedArrival?: string;
  updatedAt?: string;
};

export default function FlightStatusByNumberPage() {
  const { flightNumber } = useParams<{ flightNumber: string }>();
  const [status, setStatus] = useState<FlightStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const lastStatusRef = useRef<string | null>(null);

  useEffect(() => {
    if ('Notification' in window) {
      Notification.requestPermission();
    }
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/flights/status/by-number/${flightNumber}`,
        { cache: 'no-store' }
      );

      if (!res.ok) throw new Error();

      const data: FlightStatus = await res.json();

      if (
        lastStatusRef.current &&
        lastStatusRef.current !== data.status &&
        Notification.permission === 'granted'
      ) {
        new Notification('✈️ Flight Status Update', {
          body: `Flight ${flightNumber} is now ${data.status}`,
        });
      }

      lastStatusRef.current = data.status;
      setStatus(data);
      setError(null);
    } catch {
      setError('FLIGHT STATUS NOT AVAILABLE');
      setStatus(null);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, [flightNumber]);

  if (error) {
    return (
      <div style={styles.center}>
        <div style={styles.errorCard}>❌ {error}</div>
      </div>
    );
  }

  if (!status) {
    return (
      <div style={styles.center}>
        <div style={styles.loading}>Loading live flight status…</div>
      </div>
    );
  }

  const statusColor =
    status.status === 'DELAYED'
      ? '#dc2626'
      : status.status === 'BOARDING'
      ? '#f59e0b'
      : status.status === 'DEPARTED'
      ? '#2563eb'
      : '#16a34a';

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>✈️ Live Flight Status</h1>
          <span style={{ ...styles.badge, background: statusColor }}>
            {status.status}
          </span>
        </div>

        <p style={styles.flightNo}>
          Flight Number: <b>{flightNumber}</b>
        </p>

        <div style={styles.infoGrid}>
          {status.estimatedArrival && (
            <Info
              label="Estimated Arrival"
              value={new Date(status.estimatedArrival).toLocaleString()}
            />
          )}

          {status.scheduledArrival && (
            <Info
              label="Scheduled Arrival"
              value={new Date(status.scheduledArrival).toLocaleString()}
            />
          )}

          {status.delayReason && (
            <Info label="Delay Reason" value={status.delayReason} />
          )}
        </div>

        <p style={styles.updated}>
          Last updated at{' '}
          {status.updatedAt
            ? new Date(status.updatedAt).toLocaleTimeString()
            : '—'}
        </p>

        <p style={styles.auto}>⏱ Auto-updates every 30 seconds</p>
      </div>
    </div>
  );
}

/* ================= UI COMPONENT ================= */

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.infoCard}>
      <p style={styles.infoLabel}>{label}</p>
      <p style={styles.infoValue}>{value}</p>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f5f6fa',
    padding: 16,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    background: '#fff',
    width: '100%',
    maxWidth: 520,
    padding: 24,
    borderRadius: 18,
    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
  },
  badge: {
    color: '#fff',
    padding: '6px 12px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  flightNo: {
    marginBottom: 16,
    color: '#374151',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 12,
  },
  infoCard: {
    background: '#f9fafb',
    padding: 14,
    borderRadius: 12,
    border: '1px solid #e5e7eb',
  },
  infoLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 4,
  },
  infoValue: {
    fontWeight: 600,
    fontSize: 15,
  },
  updated: {
    marginTop: 16,
    fontSize: 13,
    color: '#6b7280',
  },
  auto: {
    marginTop: 8,
    fontSize: 13,
    color: '#2563eb',
  },
  errorCard: {
    padding: 20,
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: 12,
    fontWeight: 600,
  },
  loading: {
    padding: 20,
    background: '#eef2ff',
    color: '#1e40af',
    borderRadius: 12,
    fontWeight: 600,
  },
};
