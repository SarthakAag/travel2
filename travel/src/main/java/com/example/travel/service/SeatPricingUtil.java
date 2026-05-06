package com.example.travel.service;

public class SeatPricingUtil {

    public static double getUpsellAmount(String seatType) {
        switch (seatType) {
            case "BUSINESS":
                return 4000;
            case "PREMIUM":
                return 1500;
            default:
                return 0;
        }
    }
}
