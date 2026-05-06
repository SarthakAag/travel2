'use client';

import { useEffect, useState } from 'react';

type Room = {
  id: string;
  type: string;
  price: number;
  imageUrl: string;
};

export default function RoomGrid({
  hotelId,
  onSelect,
}: {
  hotelId: string;
  onSelect?: (room: Room) => void;
}) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRooms = async () => {
    setLoading(true);
    const res = await fetch(
      `http://localhost:8080/api/hotels/${hotelId}/rooms`
    );
    const data = await res.json();
    setRooms(data);
    setLoading(false);
  };

  const bookRoom = async (room: Room) => {
    await fetch(
      `http://localhost:8080/api/hotels/rooms/${room.id}/book`,
      { method: 'POST' }
    );

    onSelect?.(room);
    loadRooms(); // 🔥 refresh → booked room disappears
  };

  useEffect(() => {
    if (hotelId) {
      loadRooms();
    }
  }, [hotelId]);

  if (loading) {
    return <p>Loading rooms...</p>;
  }

  if (rooms.length === 0) {
    return <p>No rooms available</p>;
  }

  return (
    <div style={grid}>
      {rooms.map(room => (
        <div key={room.id} style={card}>
          <img
            src={room.imageUrl}
            alt={room.type}
            style={image}
          />

          <div style={{ padding: 16 }}>
            <h3>{room.type}</h3>
            <p style={{ fontWeight: 600 }}>
              ₹{room.price} / night
            </p>

            <button
              onClick={() => bookRoom(room)}
              style={button}
            >
              Book Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================= STYLES ================= */

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
  gap: 24,
};

const card: React.CSSProperties = {
  background: '#fff',
  borderRadius: 16,
  overflow: 'hidden',
  boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
};

const image: React.CSSProperties = {
  width: '100%',
  height: 180,
  objectFit: 'cover',
};

const button: React.CSSProperties = {
  marginTop: 12,
  width: '100%',
  padding: '10px',
  background: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
};
