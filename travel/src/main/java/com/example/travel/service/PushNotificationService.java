package com.example.travel.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.travel.model.FlightStatus;
import com.example.travel.model.PushSubscription;
import com.example.travel.repository.PushSubscriptionRepository;

import nl.martijndwars.webpush.Notification;
import nl.martijndwars.webpush.PushService;


@Service
public class PushNotificationService {

    private final PushSubscriptionRepository repository;
    private final PushService pushService;

    public PushNotificationService(
            PushSubscriptionRepository repository,
            @Value("${push.vapid.public}") String publicKey,
            @Value("${push.vapid.private}") String privateKey,
            @Value("${push.vapid.subject}") String subject
    ) throws Exception {

        this.repository = repository;

        this.pushService = new PushService();
        this.pushService.setPublicKey(publicKey);
        this.pushService.setPrivateKey(privateKey);
        this.pushService.setSubject(subject);
    }

    // ✅ BASE METHOD (WAS MISSING)
    public void notifyAllUsers(String title, String body) {
        List<PushSubscription> subs = repository.findAll();

        for (PushSubscription sub : subs) {
            try {
                Notification notification = new Notification(
                        sub.getEndpoint(),
                        sub.getP256dh(),
                        sub.getAuth(),
                        String.format(
                                "{\"title\":\"%s\",\"body\":\"%s\"}",
                                title,
                                body
                        )
                );
                pushService.send(notification);
            } catch (Exception ignored) {
            }
        }
    }

    // ✅ FLIGHT-SPECIFIC NOTIFICATION
    public void notifyFlightUpdate(String flightNumber, FlightStatus status) {

        String message = "Status: " + status.getStatus();

        if ("DELAYED".equals(status.getStatus())) {
            message += "\nReason: " + status.getDelayReason();
        }

        if (status.getEstimatedArrival() != null) {
            message += "\nETA: " + status.getEstimatedArrival();
        }

        notifyAllUsers(
                "✈️ Flight " + flightNumber,
                message
        );
    }
}
