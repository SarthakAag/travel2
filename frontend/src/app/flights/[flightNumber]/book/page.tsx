'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import SeatMap from '@/components/SeatMap';

type Seat = {
  id: string;
  seatNumber: string;
  seatType: 'ECONOMY' | 'PREMIUM' | 'BUSINESS';
  price: number;
  booked: boolean;
};

type Flight = {
  flightNumber: string;
  price: number;
};

export default function BookFlightPage() {

  const { flightNumber } = useParams<{ flightNumber: string }>();
  const router = useRouter();

  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(false);

  const user =
    typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('user') || 'null')
      : null;

  /* ================= LOAD FLIGHT ================= */

  useEffect(() => {
    if (!flightNumber) return;

    fetch(`http://localhost:8080/api/flights/number/${flightNumber}`)
      .then(res => res.json())
      .then(setFlight);
  }, [flightNumber]);

  /* ================= BOOK FLIGHT ================= */

  const confirmBooking = async () => {

    if (!user) {
      alert('Please login first');
      router.push('/login');
      return;
    }

    if (!selectedSeat) {
      alert('Please select a seat');
      return;
    }

    setLoading(true);

    try {
      await fetch('http://localhost:8080/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          flightNumber,
          seatNumber: selectedSeat.seatNumber,
          seatPrice: selectedSeat.price,
        }),
      });

      alert(
        `✅ Flight booked!\nSeat: ${selectedSeat.seatNumber}`
      );

      router.push('/my-bookings');

    } catch (err) {
      alert('Booking failed');
    }

    setLoading(false);
  };

  /* ================= PRICE ================= */

  const basePrice = flight?.price || 0;
  const seatPrice = selectedSeat?.price || 0;
  const totalPrice = basePrice + seatPrice;

  return (
    <div style={page}>

      <h1 style={title}>Choose Your Seat</h1>

      {/* SEAT MAP */}

      <SeatMap
        flightNumber={flightNumber}
        onSelect={setSelectedSeat}
      />

      {/* BOOKING SUMMARY */}

      {selectedSeat && (
        <div style={summary}>

          <h3>Booking Summary</h3>

          <p>
            <strong>Flight:</strong> {flightNumber}
          </p>

          <p>
            <strong>Seat:</strong> {selectedSeat.seatNumber}
          </p>

          <p>
            <strong>Seat Type:</strong> {selectedSeat.seatType}
          </p>

          <hr />

          <p>
            Base Price: ₹{basePrice}
          </p>

          <p>
            Seat Price: ₹{seatPrice}
          </p>

          <p style={total}>
            Total: ₹{totalPrice}
          </p>

          <button
            style={confirmBtn}
            onClick={confirmBooking}
            disabled={loading}
          >
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>

        </div>
      )}

    </div>
  );
}

/* ================= STYLES ================= */

const page: React.CSSProperties = {
  paddingTop: 96,
  paddingLeft: 16,
  paddingRight: 16,
  paddingBottom: 40,
  maxWidth: 900,
  margin: '0 auto',
};

const title: React.CSSProperties = {
  fontSize: 'clamp(22px, 3vw, 30px)',
  marginBottom: 20,
};

const summary: React.CSSProperties = {
  marginTop: 24,
  padding: 20,
  borderRadius: 14,
  background: '#f9fafb',
  border: '1px solid #e5e7eb',
};

const total: React.CSSProperties = {
  fontWeight: 800,
  fontSize: 18,
  marginTop: 6,
};

const confirmBtn: React.CSSProperties = {
  marginTop: 14,
  padding: '12px 18px',
  background: '#16a34a',
  color: '#fff',
  border: 'none',
  borderRadius: 10,
  fontWeight: 700,
  cursor: 'pointer',
};