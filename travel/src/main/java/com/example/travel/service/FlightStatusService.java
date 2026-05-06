package com.example.travel.service;

import com.example.travel.model.Flight;
import com.example.travel.model.FlightStatus;
import com.example.travel.repository.FlightRepository;
import com.example.travel.repository.FlightStatusRepository;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class FlightStatusService {

    private final FlightStatusRepository repository;
    private final FlightRepository flightRepository;
    private final PushNotificationService pushNotificationService;

    public FlightStatusService(
            FlightStatusRepository repository,
            FlightRepository flightRepository,
            PushNotificationService pushNotificationService
    ) {
        this.repository = repository;
        this.flightRepository = flightRepository;
        this.pushNotificationService = pushNotificationService;
    }

    // =================================================
    // ENSURE STATUS EXISTS FOR ALL FLIGHTS
    // =================================================
    @PostConstruct
    public void ensureStatusExistsForAllFlights() {
        List<Flight> flights = flightRepository.findAll();

        for (Flight flight : flights) {
            if (repository.findByFlightId(flight.getId()) == null) {
                createInitialStatus(flight.getId());
            }
        }
    }
// =========================
// INIT STATUS WHEN FLIGHT IS CREATED (ADMIN)
// =========================
public FlightStatus initStatusForFlight(String flightId) {
    return getOrCreateByFlightId(flightId);
}

    // =========================
    // TRACK BY FLIGHT ID
    // =========================
    public FlightStatus getByFlightId(String flightId) {
        return getOrCreateByFlightId(flightId);
    }

    // =========================
    // TRACK BY FLIGHT NUMBER
    // =========================
    public FlightStatus getByFlightNumber(String flightNumber) {
        Flight flight = flightRepository
                .findByFlightNumber(flightNumber)
                .orElseThrow(() ->
                        new RuntimeException("Flight not found")
                );

        return getOrCreateByFlightId(flight.getId());
    }

    // =========================
    // DASHBOARD (MULTIPLE FLIGHTS)
    // =========================
    public List<FlightStatus> getMultiple(List<String> flightIds) {
        return repository.findByFlightIdIn(flightIds);
    }

    // =========================
    // ADMIN UPDATE STATUS
    // =========================
    public FlightStatus adminUpdateStatus(
            String flightId,
            FlightStatus updated
    ) {
        FlightStatus status = getOrCreateByFlightId(flightId);

        status.setStatus(updated.getStatus());
        status.setDelayReason(updated.getDelayReason());
        status.setEstimatedArrival(updated.getEstimatedArrival());
        status.setManuallyUpdated(true);
        status.setUpdatedAt(LocalDateTime.now());

        FlightStatus saved = repository.save(status);

        // ✅ Get flight number for user-friendly notification
        Flight flight = flightRepository.findById(flightId)
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        // 🔔 PUSH NOTIFICATION (mock or real)
        pushNotificationService.notifyFlightUpdate(
                flight.getFlightNumber(),
                saved
        );

        return saved;
    }

    // =========================
    // INTERNAL HELPERS
    // =========================
    private FlightStatus getOrCreateByFlightId(String flightId) {
        FlightStatus status = repository.findByFlightId(flightId);

        if (status == null) {
            status = createInitialStatus(flightId);
        }

        return status;
    }

    private FlightStatus createInitialStatus(String flightId) {
        FlightStatus status = new FlightStatus();
        status.setFlightId(flightId);
        status.setStatus("ON_TIME");
        status.setScheduledDeparture(LocalDateTime.now().plusHours(2));
        status.setScheduledArrival(LocalDateTime.now().plusHours(5));
        status.setEstimatedArrival(status.getScheduledArrival());
        status.setManuallyUpdated(false);
        status.setUpdatedAt(LocalDateTime.now());

        return repository.save(status);
    }
}
