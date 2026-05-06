package com.example.travel.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.travel.model.FlightSeat;
import com.example.travel.model.PriceHistory;
import com.example.travel.repository.FlightSeatRepository;
import com.example.travel.repository.PriceHistoryRepository;

@Service
public class DynamicPricingService {

    private final FlightSeatRepository seatRepository;
    private final PriceHistoryRepository priceHistoryRepository;

    public DynamicPricingService(
            FlightSeatRepository seatRepository,
            PriceHistoryRepository priceHistoryRepository) {

        this.seatRepository = seatRepository;
        this.priceHistoryRepository = priceHistoryRepository;
    }

    // ====================================
    // REAL TIME PRICE UPDATE
    // ====================================
    @Scheduled(fixedRate = 300000) // every 5 minutes
    public void updatePrices() {

        List<FlightSeat> seats = seatRepository.findAll();

        for (FlightSeat seat : seats) {

            double basePrice = seat.getPrice();
            double newPrice = calculateDynamicPrice(seat);

            seat.setPrice(newPrice);
            seatRepository.save(seat);

            savePriceHistory(seat, newPrice);
        }
    }

    private double calculateDynamicPrice(FlightSeat seat) {

        double price = seat.getPrice();

        if (seat.isBooked()) {
            price = price * 1.10;
        }

        if ("BUSINESS".equals(seat.getSeatType())) {
            price = price * 1.20;
        }

        return price;
    }

    private void savePriceHistory(FlightSeat seat, double price) {

        PriceHistory history = new PriceHistory();
        history.setFlightNumber(seat.getFlightNumber());
        history.setSeatType(seat.getSeatType());
        history.setPrice(price);
        history.setTimestamp(LocalDateTime.now());

        priceHistoryRepository.save(history);
    }
}