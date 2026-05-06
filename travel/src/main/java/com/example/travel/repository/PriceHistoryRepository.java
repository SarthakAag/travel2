package com.example.travel.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.PriceHistory;

public interface PriceHistoryRepository
        extends MongoRepository<PriceHistory, String> {

    List<PriceHistory> findByFlightNumber(String flightNumber);
}