package com.example.travel.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.travel.model.Flight;
import com.example.travel.model.FlightStatus;
import com.example.travel.repository.FlightRepository;
import com.example.travel.repository.FlightStatusRepository;

@Service
public class FlightStatusSimulator {

    private final FlightRepository flightRepository;
    private final FlightStatusRepository statusRepository;
    private final PushNotificationService pushService;

    private static final String[] STATUSES =
            {"ON_TIME", "BOARDING", "DELAYED", "DEPARTED", "ARRIVED"};

    private static final String[] DELAY_REASONS =
            {"Weather", "Technical issue", "Air traffic", "Crew delay"};

    private final Random random = new Random();

    public FlightStatusSimulator(
            FlightRepository flightRepository,
            FlightStatusRepository statusRepository,
            PushNotificationService pushService
    ) {
        this.flightRepository = flightRepository;
        this.statusRepository = statusRepository;
        this.pushService = pushService;
    }

    // ⏱ runs every 60 seconds
    @Scheduled(fixedRate = 60000)
    public void simulate() {

        List<Flight> flights = flightRepository.findAll();

        for (Flight flight : flights) {

            FlightStatus status =
                    statusRepository.findByFlightId(flight.getId());

            if (status == null || status.isManuallyUpdated()) continue;

            String newStatus = STATUSES[random.nextInt(STATUSES.length)];
            status.setStatus(newStatus);

            if ("DELAYED".equals(newStatus)) {
                status.setDelayReason(
                        DELAY_REASONS[random.nextInt(DELAY_REASONS.length)]
                );
                status.setEstimatedArrival(
                        status.getEstimatedArrival().plusMinutes(30)
                );
            }

            status.setUpdatedAt(LocalDateTime.now());
            statusRepository.save(status);

            // 🔔 notify users
            pushService.notifyFlightUpdate(
                    flight.getFlightNumber(),
                    status
            );
        }
    }
}
