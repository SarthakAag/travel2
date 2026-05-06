'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

type FlightStatus = {
  flightId: string;
  status: string;
  delayReason?: string;
  estimatedArrival: string;
  updatedAt: string;
};

export default function FlightStatusPage() {
  const { flightId } = useParams();
  const [status, setStatus] = useState<FlightStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/flights/status/${flightId}`
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      setStatus(data);
      setError(null);
    } catch {
      setError('Flight status not available');
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, [flightId]);

  if (error) {
    return <div style={{ padding: 24, color: 'red' }}>❌ {error}</div>;
  }

  if (!status) {
    return <div style={{ padding: 24 }}>Loading live status…</div>;
  }

  const color =
    status.status === 'DELAYED'
      ? 'red'
      : status.status === 'BOARDING'
      ? 'orange'
      : 'green';

  return (
    <div style={{ padding: 24 }}>
      <h1>✈️ Live Flight Status</h1>

      <p><b>Flight ID:</b> {status.flightId}</p>

      <p>
        <b>Status:</b>{' '}
        <span style={{ color, fontWeight: 600 }}>
          {status.status}
        </span>
      </p>

      {status.delayReason && (
        <p><b>Reason:</b> {status.delayReason}</p>
      )}

      <p>
        <b>Estimated Arrival:</b>{' '}
        {new Date(status.estimatedArrival).toLocaleString()}
      </p>

      <p style={{ fontSize: 13, color: '#666' }}>
        Last updated at{' '}
        {new Date(status.updatedAt).toLocaleTimeString()}
      </p>

      <p style={{ marginTop: 12, color: '#2563eb' }}>
        ⏱ Auto-updates every 30 seconds
      </p>
    </div>
  );
}
