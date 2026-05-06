'use client';

type Room = {
  id: string;
  roomNumber: string;
  roomType: 'STANDARD' | 'DELUXE' | 'SUITE';
  pricePerNight: number;
  maxGuests: number;
  images: string[];
  booked: boolean;
};

export default function RoomCard({
  room,
  selected,
  onSelect,
}: {
  room: Room;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      style={{
        ...card,
        borderColor: selected ? '#2563eb' : '#e5e7eb',
        opacity: room.booked ? 0.6 : 1,
      }}
    >
      {/* IMAGE */}
      <img
        src={room.images?.[0] || '/room-placeholder.jpg'}
        alt={room.roomType}
        style={image}
      />

      {/* INFO */}
      <h4>{room.roomType}</h4>
      <p style={muted}>Room #{room.roomNumber}</p>
      <p>👤 Up to {room.maxGuests} guests</p>

      <p style={price}>₹{room.pricePerNight} / night</p>

      {/* UPSALE TAG */}
      {room.roomType !== 'STANDARD' && (
        <span style={badge}>Premium</span>
      )}

      {/* ACTION */}
      <button
        disabled={room.booked}
        onClick={onSelect}
        style={{
          ...btn,
          background: selected ? '#2563eb' : '#eef2ff',
          color: selected ? '#fff' : '#1e40af',
        }}
      >
        {room.booked ? 'Booked' : selected ? 'Selected' : 'Select Room'}
      </button>
    </div>
  );
}

/* ===== styles ===== */

const card: React.CSSProperties = {
  background: '#fff',
  borderRadius: 16,
  padding: 14,
  border: '2px solid',
  boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
};

const image: React.CSSProperties = {
  width: '100%',
  height: 160,
  objectFit: 'cover',
  borderRadius: 12,
  marginBottom: 10,
};

const price: React.CSSProperties = {
  fontWeight: 700,
  marginTop: 6,
};

const muted: React.CSSProperties = {
  color: '#6b7280',
  fontSize: 13,
};

const badge: React.CSSProperties = {
  display: 'inline-block',
  background: '#fde68a',
  color: '#92400e',
  fontSize: 12,
  padding: '4px 8px',
  borderRadius: 999,
  marginTop: 6,
};

const btn: React.CSSProperties = {
  marginTop: 10,
  width: '100%',
  padding: '10px',
  border: 'none',
  borderRadius: 10,
  cursor: 'pointer',
  fontWeight: 600,
};
