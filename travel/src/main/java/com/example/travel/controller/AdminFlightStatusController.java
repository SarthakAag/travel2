package com.example.travel.controller;

import com.example.travel.model.FlightStatus;
import com.example.travel.service.FlightStatusService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/flight-status")
@CrossOrigin(origins = "*")
public class AdminFlightStatusController {

    private final FlightStatusService service;

    public AdminFlightStatusController(FlightStatusService service) {
        this.service = service;
    }

    // ===============================
    // ADMIN UPDATE FLIGHT STATUS
    // ===============================
    @PutMapping("/{flightId}/status")
    public FlightStatus updateStatus(
            @PathVariable String flightId,
            @RequestBody FlightStatus updated
    ) {
        return service.adminUpdateStatus(flightId, updated);
    }
}
