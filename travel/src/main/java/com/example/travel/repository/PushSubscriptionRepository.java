package com.example.travel.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.PushSubscription;

public interface PushSubscriptionRepository
        extends MongoRepository<PushSubscription, String> {
}
