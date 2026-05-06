package com.example.travel.controller;

import com.example.travel.model.PushSubscription;
import com.example.travel.repository.PushSubscriptionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/push")
@CrossOrigin(origins = "*")
public class PushController {

    private final PushSubscriptionRepository repo;

    public PushController(PushSubscriptionRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/subscribe")
    public void subscribe(@RequestBody Map<String, Object> payload) {

        @SuppressWarnings("unchecked")
        Map<String, String> keys =
                (Map<String, String>) payload.get("keys");

        PushSubscription sub = new PushSubscription();
        sub.setEndpoint((String) payload.get("endpoint"));
        sub.setP256dh(keys.get("p256dh"));
        sub.setAuth(keys.get("auth"));

        repo.save(sub);
    }
}
