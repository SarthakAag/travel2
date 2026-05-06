package com.example.travel.dto;

import com.example.travel.model.RoomType;

public class UserRoomView {

    private RoomType type;
    private double price;
    private String imageUrl;
    private long available;

    public UserRoomView(
            RoomType type,
            double price,
            String imageUrl,
            long available
    ) {
        this.type = type;
        this.price = price;
        this.imageUrl = imageUrl;
        this.available = available;
    }

    public RoomType getType() {
        return type;
    }

    public double getPrice() {
        return price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public long getAvailable() {
        return available;
    }
}
