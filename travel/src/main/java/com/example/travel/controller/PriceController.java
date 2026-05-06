package com.example.travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.model.PriceHistory;
import com.example.travel.repository.PriceHistoryRepository;

@RestController
@RequestMapping("/api/prices")
public class PriceController {

    private final PriceHistoryRepository priceHistoryRepository;

    public PriceController(PriceHistoryRepository priceHistoryRepository) {
        this.priceHistoryRepository = priceHistoryRepository;
    }

    @GetMapping("/history/{flightNumber}")
    public List<PriceHistory> getPriceHistory(
            @PathVariable String flightNumber) {

        return priceHistoryRepository.findByFlightNumber(flightNumber);
    }
}