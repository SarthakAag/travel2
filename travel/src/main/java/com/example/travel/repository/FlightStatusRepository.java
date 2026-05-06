package com.example.travel.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.FlightStatus;

public interface FlightStatusRepository
        extends MongoRepository<FlightStatus, String> {

    FlightStatus findByFlightId(String flightId);

    List<FlightStatus> findByFlightIdIn(List<String> flightIds);
}
