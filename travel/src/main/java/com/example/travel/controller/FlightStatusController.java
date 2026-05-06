package com.example.travel.controller;

import com.example.travel.model.FlightStatus;
import com.example.travel.service.FlightStatusService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flights/status")
@CrossOrigin(origins = "*")
public class FlightStatusController {

    private final FlightStatusService service;

    public FlightStatusController(FlightStatusService service) {
        this.service = service;
    }

    // ===============================
    // Track single flight by FLIGHT ID
    // ===============================
    @GetMapping("/{flightId}")
    public FlightStatus getStatusById(@PathVariable String flightId) {
        return service.getByFlightId(flightId);
    }

    // ====================================
    // Track single flight by FLIGHT NUMBER
    // ====================================
    @GetMapping("/by-number/{flightNumber}")
    public FlightStatus getStatusByFlightNumber(
            @PathVariable String flightNumber
    ) {
        return service.getByFlightNumber(flightNumber);
    }

    // ===============================
    // Track multiple flights (dashboard)
    // ===============================
    @PostMapping("/bulk")
    public List<FlightStatus> getMultiple(
            @RequestBody List<String> flightIds
    ) {
        return service.getMultiple(flightIds);
    }
}
