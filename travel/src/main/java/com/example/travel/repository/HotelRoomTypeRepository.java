package com.example.travel.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.HotelRoomType;

public interface HotelRoomTypeRepository
        extends MongoRepository<HotelRoomType, String> {

    // ✅ Get all room types of a hotel
    List<HotelRoomType> findByHotelId(String hotelId);
}
