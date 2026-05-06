package com.example.travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.model.Flight;
import com.example.travel.repository.FlightRepository;
import com.example.travel.service.FlightSeatService;
import com.example.travel.service.FlightStatusService; // ✅ NEW

@RestController
@RequestMapping("/api/admin/flights")
@CrossOrigin(origins = "*")
public class AdminFlightController {

    private final FlightRepository flightRepository;
    private final FlightStatusService flightStatusService;
    private final FlightSeatService flightSeatService; // ✅ NEW

    public AdminFlightController(
            FlightRepository flightRepository,
            FlightStatusService flightStatusService,
            FlightSeatService flightSeatService // ✅ NEW
    ) {
        this.flightRepository = flightRepository;
        this.flightStatusService = flightStatusService;
        this.flightSeatService = flightSeatService;
    }

    // ✅ ADD flight (ADMIN)
    @PostMapping(consumes = "application/json")
    public Flight addFlight(@RequestBody Flight flight) {

        // Save flight
        Flight savedFlight = flightRepository.save(flight);

        // ✅ Create initial live status safely
        flightStatusService.initStatusForFlight(savedFlight.getId());

        // ✅ AUTO-GENERATE SEATS (BY FLIGHT NUMBER)
        flightSeatService.generateSeats(savedFlight.getFlightNumber());

        return savedFlight;
    }

    // ✅ VIEW all flights (ADMIN)
    @GetMapping
    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    // ✅ GET flight by ID (ADMIN)
    @GetMapping("/{id}")
    public Flight getFlightById(@PathVariable String id) {
        return flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found"));
    }

    // ✅ GET flight by flight number (ADMIN)
    @GetMapping("/by-number/{flightNumber}")
    public Flight getFlightByNumber(@PathVariable String flightNumber) {
        return flightRepository.findByFlightNumber(flightNumber)
                .orElseThrow(() -> new RuntimeException("Flight not found"));
    }

    // ✅ DELETE flight (ADMIN)
    @DeleteMapping("/{id}")
    public void deleteFlight(@PathVariable String id) {
        flightRepository.deleteById(id);
    }

    // ✅ UPDATE flight (ADMIN)
    @PutMapping("/{id}")
    public Flight updateFlight(
            @PathVariable String id,
            @RequestBody Flight updatedFlight
    ) {
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        flight.setFlightNumber(updatedFlight.getFlightNumber());
        flight.setSource(updatedFlight.getSource());
        flight.setDestination(updatedFlight.getDestination());
        flight.setDate(updatedFlight.getDate());
        flight.setPrice(updatedFlight.getPrice());

        return flightRepository.save(flight);
    }
}
