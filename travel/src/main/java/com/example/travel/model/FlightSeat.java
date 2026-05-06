package com.example.travel.model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "flight_seats")
public class FlightSeat {

    @Id
    private String id;

    private String flightNumber;
    private String seatNumber;

    private String seatType; // ECONOMY, PREMIUM, BUSINESS
    private double price;

    private boolean booked;

    // 🔐 NEW FIELDS
    private boolean locked;
    private String lockedBy; // userId
    private LocalDateTime lockedAt;

    // ---------- GETTERS & SETTERS ----------

    public String getId() { return id; }

    public String getFlightNumber() { return flightNumber; }
    public void setFlightNumber(String flightNumber) {
        this.flightNumber = flightNumber;
    }

    public String getSeatNumber() { return seatNumber; }
    public void setSeatNumber(String seatNumber) {
        this.seatNumber = seatNumber;
    }

    public String getSeatType() { return seatType; }
    public void setSeatType(String seatType) {
        this.seatType = seatType;
    }

    public double getPrice() { return price; }
    public void setPrice(double price) {
        this.price = price;
    }

    public boolean isBooked() { return booked; }
    public void setBooked(boolean booked) {
        this.booked = booked;
    }

    public boolean isLocked() { return locked; }
    public void setLocked(boolean locked) {
        this.locked = locked;
    }

    public String getLockedBy() { return lockedBy; }
    public void setLockedBy(String lockedBy) {
        this.lockedBy = lockedBy;
    }

    public LocalDateTime getLockedAt() { return lockedAt; }
    public void setLockedAt(LocalDateTime lockedAt) {
        this.lockedAt = lockedAt;
    }
}
