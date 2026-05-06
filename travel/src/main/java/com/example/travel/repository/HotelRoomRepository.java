package com.example.travel.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.travel.model.HotelRoom;
import com.example.travel.model.RoomType;

public interface HotelRoomRepository
        extends MongoRepository<HotelRoom, String> {

    // ✅ ADMIN: get all rooms of a hotel
    List<HotelRoom> findByHotelId(String hotelId);

    // ✅ USER: count available rooms per type
    long countByHotelIdAndRoomTypeAndBookedFalse(
            String hotelId,
            RoomType roomType
    );
}
