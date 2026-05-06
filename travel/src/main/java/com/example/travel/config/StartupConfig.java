package com.example.travel.config;

import com.example.travel.service.FlightStatusService;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class StartupConfig {

    private final FlightStatusService service;

    public StartupConfig(FlightStatusService service) {
        this.service = service;
    }

    @PostConstruct
    public void init() {
        service.ensureStatusExistsForAllFlights();
    }
}
