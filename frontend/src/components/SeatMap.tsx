'use client';

import { useEffect, useState } from 'react';

type Seat = {
  id: string;
  seatNumber: string;
  seatType: 'ECONOMY' | 'PREMIUM' | 'BUSINESS';
  price: number;
  booked: boolean;
  locked?: boolean;
  lockedBy?: string;
};

const API =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export default function SeatMap({
  flightNumber,
  onSelect,
}: {
  flightNumber: string;
  onSelect: (seat: Seat) => void;
}) {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState('');

  const user =
    typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('user') || 'null')
      : null;

  const loadSeats = () => {
    fetch(`${API}/api/seats/flight/${flightNumber}`)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setSeats)
      .catch(() =>
        setError('Seat map not available for this flight')
      );
  };

  useEffect(() => {
    loadSeats();

    const interval = setInterval(loadSeats, 5000); // 🔄 refresh every 5s

    return () => clearInterval(interval);
  }, [flightNumber]);

  const lockSeat = async (seat: Seat) => {
    if (!user) {
      alert('Please login to select seat');
      return;
    }

    try {
      const res = await fetch(`${API}/api/seats/lock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          flightNumber,
          seatNumber: seat.seatNumber,
          userId: user.id,
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Seat unavailable');
      }

      setSelected(seat.seatNumber);
      onSelect(seat);
      loadSeats();
    } catch (err: any) {
      alert(err.message || 'Seat temporarily locked');
    }
  };

  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (seats.length === 0) return <p>Loading seats...</p>;

  return (
    <div>
      <h3>Select Your Seat</h3>

      <div style={grid}>
        {seats.map(seat => {
          const isSelected = selected === seat.seatNumber;
          const isLocked =
            seat.locked && seat.lockedBy !== user?.id;

          return (
            <button
              key={seat.id}
              disabled={seat.booked || isLocked}
              onClick={() => lockSeat(seat)}
              style={{
                ...seatStyle,
                background: seat.booked
                  ? '#6b7280'
                  : isLocked
                  ? '#fca5a5'
                  : isSelected
                  ? '#2563eb'
                  : seat.seatType === 'BUSINESS'
                  ? '#fde68a'
                  : seat.seatType === 'PREMIUM'
                  ? '#bfdbfe'
                  : '#e5e7eb',
                color: isSelected ? '#fff' : '#000',
              }}
            >
              {seat.seatNumber}

              <div style={{ fontSize: 11 }}>
                ₹{seat.price}
              </div>
            </button>
          );
        })}
      </div>

      <Legend />
    </div>
  );
}

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(6, 1fr)',
  gap: 10,
  marginTop: 16,
};

const seatStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 8,
  border: '1px solid #ccc',
  fontWeight: 600,
};

function Legend() {
  return (
    <div style={{ marginTop: 16, fontSize: 13 }}>
      <p>🟨 Business</p>
      <p>🟦 Premium</p>
      <p>⬜ Economy</p>
      <p>⬛ Booked</p>
      <p>🟥 Locked</p>
    </div>
  );
}