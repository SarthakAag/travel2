'use client';

import { useEffect, useState } from 'react';

/* ================= TYPES ================= */

type Flight = {
  id: string;
  flightNumber: string;
  source: string;
  destination: string;
};

type FlightStatus = {
  flightId: string;
  status: string;
  estimatedArrival?: string;
};

type DashboardRow = {
  id: string;
  flightNumber: string;
  source: string;
  destination: string;
  status: string;
  estimatedArrival?: string;
};

/* ================= PUSH SUBSCRIBE ================= */

async function subscribeToPush() {
  if (!('serviceWorker' in navigator)) {
    alert('Service workers not supported');
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    alert('Notifications blocked');
    return;
  }

  const reg = await navigator.serviceWorker.register('/sw.js');

  const subscription = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: 'BB-riIHzxas8mr2bOeLFGaedVLwHrMUn3FaQfkNffcIT8bYjfd1K5mrJoCbYDFQwzCEIAV4UnUUp4tZ-X4sNzY8', // 🔴 replace
  });

  await fetch('http://localhost:8080/api/push/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(subscription),
  });

  alert('🔔 Flight notifications enabled');
}

/* ================= COMPONENT ================= */

export default function DashboardPage() {
  const [rows, setRows] = useState<DashboardRow[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const flightsRes = await fetch(
        'http://localhost:8080/api/flights',
        { cache: 'no-store' }
      );
      const flights: Flight[] = await flightsRes.json();

      if (!Array.isArray(flights) || flights.length === 0) {
        setRows([]);
        return;
      }

      const flightIds = flights.map(f => f.id);

      const statusRes = await fetch(
        'http://localhost:8080/api/flights/status/bulk',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(flightIds),
        }
      );

      const statuses: FlightStatus[] = await statusRes.json();

      const merged: DashboardRow[] = flights.map(f => {
        const s = statuses.find(st => st.flightId === f.id);
        return {
          id: f.id,
          flightNumber: f.flightNumber,
          source: f.source,
          destination: f.destination,
          status: s?.status ?? 'UNKNOWN',
          estimatedArrival: s?.estimatedArrival,
        };
      });

      setRows(merged);
    } catch (err) {
      console.error('Dashboard load failed', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    const interval = setInterval(loadDashboard, 30000);
    return () => clearInterval(interval);
  }, []);

  /* ================= STATES ================= */

  if (loading) {
    return <div style={styles.center}>Loading live flight dashboard…</div>;
  }

  if (rows.length === 0) {
    return <div style={styles.center}>No flights available.</div>;
  }

  /* ================= UI ================= */

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📊 Live Flight Dashboard</h1>
          <p style={styles.subtitle}>
            Real-time flight tracking & status updates
          </p>
        </div>

        <button style={styles.notifyBtn} onClick={subscribeToPush}>
          🔔 Enable Notifications
        </button>
      </div>

      {/* TABLE */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Flight</th>
              <th style={styles.th}>From</th>
              <th style={styles.th}>To</th>
              <th style={styles.thCenter}>Status</th>
              <th style={styles.thCenter}>ETA</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r, i) => (
              <tr
                key={r.id}
                style={{
                  background: i % 2 === 0 ? '#fff' : '#f9fafb',
                }}
              >
                <td style={styles.flightCell}>{r.flightNumber}</td>
                <td style={styles.td}>{r.source}</td>
                <td style={styles.td}>{r.destination}</td>

                <td style={styles.tdCenter}>
                  <span
                    style={{
                      ...styles.badge,
                      ...statusStyle(r.status),
                    }}
                  >
                    {r.status}
                  </span>
                </td>

                <td style={styles.tdCenter}>
                  {r.estimatedArrival
                    ? new Date(r.estimatedArrival).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={styles.footer}>⏱ Auto-updates every 30 seconds</p>
    </div>
  );
}

/* ================= HELPERS ================= */

function statusStyle(status: string): React.CSSProperties {
  switch (status) {
    case 'DELAYED':
      return { background: '#fee2e2', color: '#991b1b' };
    case 'BOARDING':
      return { background: '#ffedd5', color: '#9a3412' };
    case 'DEPARTED':
      return { background: '#dbeafe', color: '#1e40af' };
    case 'ARRIVED':
      return { background: '#dcfce7', color: '#166534' };
    case 'ON_TIME':
      return { background: '#e0f2fe', color: '#075985' };
    default:
      return { background: '#e5e7eb', color: '#374151' };
  }
}

/* ================= STYLES ================= */

const styles: Record<string, React.CSSProperties> = {
  page: {
    padding: 24,
    paddingTop: 80,
    minHeight: '100vh',
    background: '#f5f6fa',
  },

  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },

  title: {
    fontSize: 'clamp(22px, 3vw, 30px)',
    fontWeight: 800,
  },

  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },

  notifyBtn: {
    padding: '10px 16px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontWeight: 600,
    cursor: 'pointer',
  },

  tableWrapper: {
    overflowX: 'auto',
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
  },

  table: {
    width: '100%',
    minWidth: 720,
    borderCollapse: 'collapse',
  },

  th: {
    padding: '14px 16px',
    textAlign: 'left',
    fontSize: 13,
    fontWeight: 700,
    background: '#f3f4f6',
    whiteSpace: 'nowrap',
  },

  thCenter: {
    padding: '14px 16px',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 700,
    background: '#f3f4f6',
    whiteSpace: 'nowrap',
  },

  td: {
    padding: '14px 16px',
    fontSize: 14,
    whiteSpace: 'nowrap',
  },

  tdCenter: {
    padding: '14px 16px',
    textAlign: 'center',
    whiteSpace: 'nowrap',
  },

  flightCell: {
    padding: '14px 16px',
    fontWeight: 700,
    whiteSpace: 'nowrap',
  },

  badge: {
    padding: '4px 12px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    minWidth: 90,
    display: 'inline-block',
    textAlign: 'center',
  },

  footer: {
    marginTop: 14,
    fontSize: 13,
    color: '#6b7280',
  },

  center: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f6fa',
  },
};
