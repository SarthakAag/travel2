package com.example.travel.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.FlightSeat;

public interface FlightSeatRepository
        extends MongoRepository<FlightSeat, String> {

    List<FlightSeat> findByFlightNumber(String flightNumber);

    FlightSeat findByFlightNumberAndSeatNumber(
            String flightNumber,
            String seatNumber
    );
}
