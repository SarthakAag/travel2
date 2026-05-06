package com.example.travel.service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.travel.model.Flight;
import com.example.travel.model.FlightSeat;
import com.example.travel.repository.FlightRepository;
import com.example.travel.repository.FlightSeatRepository;

import jakarta.annotation.PostConstruct;

@Service
public class FlightSeatService {

    private final FlightSeatRepository seatRepository;
    private final FlightRepository flightRepository;

    public FlightSeatService(
            FlightSeatRepository seatRepository,
            FlightRepository flightRepository
    ) {
        this.seatRepository = seatRepository;
        this.flightRepository = flightRepository;
    }

    // ======================================
    // ✅ RUNS AUTOMATICALLY ON APP START
    // ======================================
    @PostConstruct
    public void initAllSeats() {
        generateSeatsForAllFlights();
    }

    // ======================================
    // GENERATE SEATS FOR ALL FLIGHTS
    // ======================================
    public void generateSeatsForAllFlights() {
        List<Flight> flights = flightRepository.findAll();

        for (Flight flight : flights) {
            generateSeats(flight.getFlightNumber());
        }
    }

    // ======================================
    // GENERATE SEATS FOR ONE FLIGHT
    // ======================================
    public void generateSeats(String flightNumber) {

        // ⛔ Prevent duplicate seats
        if (!seatRepository.findByFlightNumber(flightNumber).isEmpty()) {
            return;
        }

        List<FlightSeat> seats = new ArrayList<>();

        createSeats(seats, flightNumber, 1, 3, "BUSINESS", 3000);
        createSeats(seats, flightNumber, 4, 8, "PREMIUM", 1500);
        createSeats(seats, flightNumber, 9, 30, "ECONOMY", 0);

        seatRepository.saveAll(seats);
    }

    private void createSeats(
            List<FlightSeat> seats,
            String flightNumber,
            int startRow,
            int endRow,
            String type,
            double price
    ) {
        for (int row = startRow; row <= endRow; row++) {
            for (char col = 'A'; col <= 'F'; col++) {

                FlightSeat seat = new FlightSeat();
                seat.setFlightNumber(flightNumber);
                seat.setSeatNumber(row + String.valueOf(col));
                seat.setSeatType(type);
                seat.setPrice(price);
                seat.setBooked(false);
                seat.setLocked(false);

                seats.add(seat);
            }
        }
    }

    // ======================================
    // GET SEATS FOR ONE FLIGHT (USER)
    // ======================================
    public List<FlightSeat> getSeatsByFlightNumber(String flightNumber) {
        return seatRepository.findByFlightNumber(flightNumber);
    }

    // ======================================
    // 🔒 LOCK SEAT WHEN USER SELECTS
    // ======================================
    public FlightSeat lockSeat(
            String flightNumber,
            String seatNumber,
            String userId
    ) {

        FlightSeat seat = seatRepository
                .findByFlightNumberAndSeatNumber(flightNumber, seatNumber);

        if (seat == null) {
            throw new RuntimeException("Seat not found");
        }

        if (seat.isBooked()) {
            throw new RuntimeException("Seat already booked");
        }

        if (seat.isLocked()) {
            long minutes = ChronoUnit.MINUTES.between(
                    seat.getLockedAt(),
                    LocalDateTime.now()
            );

            if (minutes < 5 && !userId.equals(seat.getLockedBy())) {
                throw new RuntimeException("Seat temporarily locked");
            }
        }

        seat.setLocked(true);
        seat.setLockedBy(userId);
        seat.setLockedAt(LocalDateTime.now());

        return seatRepository.save(seat);
    }

    // ======================================
    // 🧹 AUTO-UNLOCK EXPIRED SEATS
    // ======================================
    @Scheduled(fixedRate = 60000) // every 1 minute
    public void clearExpiredLocks() {

        List<FlightSeat> seats = seatRepository.findAll();

        for (FlightSeat seat : seats) {

            if (seat.isLocked() && !seat.isBooked()) {

                long minutes = ChronoUnit.MINUTES.between(
                        seat.getLockedAt(),
                        LocalDateTime.now()
                );

                if (minutes >= 5) {
                    seat.setLocked(false);
                    seat.setLockedBy(null);
                    seat.setLockedAt(null);
                    seatRepository.save(seat);
                }
            }
        }
    }

    // ======================================
    // ✅ GET SEAT MAPS FOR ALL FLIGHTS (ADMIN)
    // ======================================
    public Map<String, List<FlightSeat>> getAllSeatMaps() {

        Map<String, List<FlightSeat>> result = new HashMap<>();

        List<FlightSeat> allSeats = seatRepository.findAll();

        for (FlightSeat seat : allSeats) {
            result
                .computeIfAbsent(seat.getFlightNumber(), k -> new ArrayList<>())
                .add(seat);
        }

        return result;
    }
}
