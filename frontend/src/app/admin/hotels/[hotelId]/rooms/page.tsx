'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

type Room = {
  id: string;
  type: string;
  price: number;
  imageUrl: string;
  booked: boolean;
};

export default function AdminRoomsPage() {
  const { hotelId } = useParams<{ hotelId: string }>();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [form, setForm] = useState({
    type: 'STANDARD',
    price: '',
    imageUrl: '',
  });

  const loadRooms = async () => {
    const res = await fetch(
      `http://localhost:8080/api/admin/hotels/${hotelId}/rooms`
    );
    setRooms(await res.json());
  };

  const addRoom = async () => {
    await fetch(
      `http://localhost:8080/api/admin/hotels/${hotelId}/rooms`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
        }),
      }
    );

    setForm({ type: 'STANDARD', price: '', imageUrl: '' });
    loadRooms();
  };

  const deleteRoom = async (roomId: string) => {
    await fetch(
      `http://localhost:8080/api/admin/hotels/rooms/${roomId}`,
      { method: 'DELETE' }
    );
    loadRooms();
  };

  useEffect(() => {
    if (hotelId) loadRooms();
  }, [hotelId]);

  return (
    <div style={{ padding: 40 }}>
      <h1>Manage Hotel Rooms</h1>

      {/* ===== ADD ROOM ===== */}
      <div style={card}>
        <h3>Add Room</h3>

        <select
          value={form.type}
          onChange={e => setForm({ ...form, type: e.target.value })}
          style={input}
        >
          <option>STANDARD</option>
          <option>DELUXE</option>
          <option>SUITE</option>
        </select>

        <input
          placeholder="Price per night"
          type="number"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          style={input}
        />

        <input
          placeholder="Room image URL"
          value={form.imageUrl}
          onChange={e => setForm({ ...form, imageUrl: e.target.value })}
          style={input}
        />

        <button onClick={addRoom} style={primaryButton}>
          ➕ Add Room
        </button>
      </div>

      {/* ===== ROOM LIST ===== */}
      <div style={grid}>
        {rooms.map(room => (
          <div key={room.id} style={roomCard}>
            <img src={room.imageUrl} style={image} />

            <div style={{ padding: 12 }}>
              <h4>{room.type}</h4>
              <p>₹{room.price}</p>
              <p style={{ color: room.booked ? 'red' : 'green' }}>
                {room.booked ? 'Booked' : 'Available'}
              </p>

              <button
                onClick={() => deleteRoom(room.id)}
                style={dangerButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const card = {
  background: '#fff',
  padding: 20,
  borderRadius: 14,
  maxWidth: 420,
  marginBottom: 32,
};

const input = {
  width: '100%',
  padding: 10,
  marginBottom: 10,
};

const primaryButton = {
  padding: 10,
  width: '100%',
  background: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
  gap: 20,
};

const roomCard = {
  background: '#fff',
  borderRadius: 14,
  overflow: 'hidden',
};

const image = {
  width: '100%',
  height: 160,
  objectFit: 'cover' as const,
};

const dangerButton = {
  marginTop: 8,
  width: '100%',
  padding: 8,
  background: '#ef4444',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
};
