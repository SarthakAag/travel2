'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Reviews from '@/components/Reviews';
import SeatMap from '@/components/SeatMap';
import PriceHistoryChart from '@/components/PriceHistoryChart';

type Flight = {
  id: string;
  flightNumber: string;
  source: string;
  destination: string;
  date: string;
  price: number;
  averageRating: number;
  reviewCount: number;
};

export default function FlightDetailsPage() {

  const { flightNumber } = useParams<{ flightNumber: string }>();

  const [flight, setFlight] = useState<Flight | null>(null);
  const [selectedSeat, setSelectedSeat] = useState<any>(null);

  // Load flight
  useEffect(() => {
    if (!flightNumber) return;

    fetch(`http://localhost:8080/api/flights/number/${flightNumber}`)
      .then(res => res.json())
      .then(setFlight);
  }, [flightNumber]);

  if (!flight) {
    return (
      <div style={loadingWrap}>
        <div style={loaderCard}>✈️ Loading flight details...</div>
      </div>
    );
  }

  const totalPrice =
    flight.price + (selectedSeat?.price || 0);

  return (
    <div style={page}>

      {/* ================= FLIGHT INFO ================= */}
      <div style={heroCard}>

        <div style={heroTop}>
          <h1 style={title}>{flight.flightNumber}</h1>

          <span style={ratingBadge}>
            ⭐ {flight.averageRating?.toFixed(1) || '0.0'} ·{' '}
            {flight.reviewCount || 0} reviews
          </span>
        </div>

        <p style={route}>
          {flight.source} <span style={arrow}>→</span>{' '}
          {flight.destination}
        </p>

        <div style={infoGrid}>

          <div style={infoBox}>
            <span style={label}>Date</span>
            <p style={value}>{flight.date}</p>
          </div>

          <div style={infoBox}>
            <span style={label}>Base Price</span>
            <p style={price}>₹{flight.price}</p>
          </div>

          <div style={infoBox}>
            <span style={label}>Seat</span>
            <p style={value}>
              {selectedSeat
                ? `${selectedSeat.seatNumber} (${selectedSeat.seatType})`
                : 'Not selected'}
            </p>
          </div>

          <div style={infoBox}>
            <span style={label}>Total Price</span>
            <p style={totalPriceStyle}>₹{totalPrice}</p>
          </div>

        </div>
      </div>


      {/* ================= SEAT SELECTION ================= */}
      <div style={sectionCard}>
        <h2 style={sectionTitle}>🪑 Choose Your Seat</h2>

        <SeatMap
          flightNumber={flight.flightNumber}
          onSelect={seat => setSelectedSeat(seat)}
        />

        {selectedSeat && (
          <div style={seatSummary}>
            Selected Seat:{' '}
            <strong>
              {selectedSeat.seatNumber} · {selectedSeat.seatType}
            </strong>{' '}
            · +₹{selectedSeat.price}
          </div>
        )}
      </div>


      {/* ================= PRICE HISTORY ================= */}
      <div style={sectionCard}>
        <h2 style={sectionTitle}>📈 Price History</h2>

        <PriceHistoryChart
          flightNumber={flight.flightNumber}
        />
      </div>


      {/* ================= REVIEWS ================= */}
      <div style={reviewsSection}>
        <Reviews
          targetId={flight.id}
          targetType="FLIGHT"
        />
      </div>

    </div>
  );
}

/* ================= STYLES ================= */

const page: React.CSSProperties = {
  paddingTop: 96,
  paddingLeft: 16,
  paddingRight: 16,
  paddingBottom: 40,
  background:
    'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const loadingWrap: React.CSSProperties = {
  paddingTop: 120,
  display: 'flex',
  justifyContent: 'center',
};

const loaderCard: React.CSSProperties = {
  background: '#fff',
  padding: 20,
  borderRadius: 14,
  boxShadow: '0 10px 24px rgba(0,0,0,0.08)',
  fontWeight: 600,
};

const heroCard: React.CSSProperties = {
  background: '#ffffff',
  width: '100%',
  maxWidth: 950,
  padding: 28,
  borderRadius: 24,
  border: '1px solid #e5e7eb',
  boxShadow: '0 16px 40px rgba(0,0,0,0.08)',
};

const heroTop: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 12,
};

const title: React.CSSProperties = {
  fontSize: 'clamp(26px, 3.2vw, 36px)',
  fontWeight: 800,
};

const ratingBadge: React.CSSProperties = {
  background: '#fef3c7',
  color: '#92400e',
  padding: '6px 12px',
  borderRadius: 999,
  fontSize: 14,
  fontWeight: 600,
};

const route: React.CSSProperties = {
  marginTop: 14,
  marginBottom: 26,
  fontSize: 18,
  fontWeight: 500,
  color: '#374151',
};

const arrow: React.CSSProperties = {
  margin: '0 8px',
  color: '#2563eb',
};

const infoGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: 20,
};

const infoBox: React.CSSProperties = {
  background: '#f9fafb',
  padding: 16,
  borderRadius: 14,
  border: '1px solid #e5e7eb',
};

const label: React.CSSProperties = {
  fontSize: 12,
  color: '#6b7280',
  textTransform: 'uppercase',
};

const value: React.CSSProperties = {
  marginTop: 4,
  fontSize: 16,
  fontWeight: 600,
};

const price: React.CSSProperties = {
  marginTop: 4,
  fontSize: 20,
  fontWeight: 800,
  color: '#16a34a',
};

const totalPriceStyle: React.CSSProperties = {
  marginTop: 4,
  fontSize: 22,
  fontWeight: 800,
  color: '#2563eb',
};

const sectionCard: React.CSSProperties = {
  background: '#fff',
  width: '100%',
  maxWidth: 950,
  marginTop: 32,
  padding: 24,
  borderRadius: 22,
  border: '1px solid #e5e7eb',
  boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
};

const sectionTitle: React.CSSProperties = {
  marginBottom: 16,
  fontSize: 22,
  fontWeight: 700,
};

const seatSummary: React.CSSProperties = {
  marginTop: 14,
  padding: 12,
  background: '#ecfeff',
  borderRadius: 10,
  border: '1px solid #67e8f9',
  fontWeight: 600,
};

const reviewsSection: React.CSSProperties = {
  width: '100%',
  maxWidth: 950,
  marginTop: 40,
};