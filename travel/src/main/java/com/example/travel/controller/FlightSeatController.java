package com.example.travel.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.dto.SeatLockRequest;
import com.example.travel.model.FlightSeat;
import com.example.travel.service.FlightSeatService;

@RestController
@RequestMapping("/api/seats")
@CrossOrigin(origins = "*")
public class FlightSeatController {

    private final FlightSeatService service;

    public FlightSeatController(FlightSeatService service) {
        this.service = service;
    }

    // ✅ Seat map for ONE flight
    @GetMapping("/flight/{flightNumber}")
    public List<FlightSeat> getSeats(
            @PathVariable String flightNumber
    ) {
        return service.getSeatsByFlightNumber(flightNumber);
    }

    // ✅ Seat maps for ALL flights
    @GetMapping("/all")
    public Map<String, List<FlightSeat>> getAllSeatMaps() {
        return service.getAllSeatMaps();
    }

    // ✅ FIXED: LOCK SEAT (JSON BODY)
    @PostMapping(
        value = "/lock",
        consumes = "application/json"
    )
    public FlightSeat lockSeat(
            @RequestBody SeatLockRequest request
    ) {
        return service.lockSeat(
                request.getFlightNumber(),
                request.getSeatNumber(),
                request.getUserId()
        );
    }
}

