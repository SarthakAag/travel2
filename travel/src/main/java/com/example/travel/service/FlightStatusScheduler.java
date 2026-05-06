package com.example.travel.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.travel.model.FlightStatus;
import com.example.travel.repository.FlightStatusRepository;

@Service
public class FlightStatusScheduler {

    private final FlightStatusRepository repository;
    private final Random random = new Random();

    public FlightStatusScheduler(FlightStatusRepository repository) {
        this.repository = repository;
    }

    // ============================
    // MOCK REAL-TIME FLIGHT STATUS
    // ============================
    @Scheduled(fixedRate = 30000) // every 30 seconds
    public void simulateStatus() {
        List<FlightStatus> statuses = repository.findAll();

        for (FlightStatus status : statuses) {

            // 🔴 DO NOT override admin updates
            if (status == null || status.isManuallyUpdated()) {
    continue;
}

            status.setStatus(getRandomStatus());
            status.setUpdatedAt(LocalDateTime.now());
            repository.save(status);
        }
    }

    // ============================
    // RANDOM STATUS GENERATOR
    // ============================
    private String getRandomStatus() {
        String[] options = {
                "ON_TIME",
                "BOARDING",
                "DELAYED",
                "DEPARTED"
        };
        return options[random.nextInt(options.length)];
    }
}
