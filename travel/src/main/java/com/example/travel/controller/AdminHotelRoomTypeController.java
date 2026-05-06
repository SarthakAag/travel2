package com.example.travel.controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.dto.RoomTypeRequest;
import com.example.travel.model.HotelRoom;
import com.example.travel.model.HotelRoomType;
import com.example.travel.repository.HotelRoomRepository;
import com.example.travel.repository.HotelRoomTypeRepository;

@RestController
@RequestMapping("/api/admin/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminHotelRoomTypeController {

    private final HotelRoomTypeRepository roomTypeRepo;
    private final HotelRoomRepository roomRepo;

    public AdminHotelRoomTypeController(
            HotelRoomTypeRepository roomTypeRepo,
            HotelRoomRepository roomRepo
    ) {
        this.roomTypeRepo = roomTypeRepo;
        this.roomRepo = roomRepo;
    }

    // ✅ ADMIN: Add room type WITH IMAGE + COUNT
    @PostMapping("/{hotelId}/room-types")
    public void addRoomType(
            @PathVariable String hotelId,
            @RequestBody RoomTypeRequest request
    ) {
        // 1️⃣ Save room type (image + price)
        HotelRoomType type = new HotelRoomType();
        type.setHotelId(hotelId);
        type.setType(request.getType());
        type.setPrice(request.getPrice());
        type.setImageUrl(request.getImageUrl());

        roomTypeRepo.save(type);

        // 2️⃣ Create physical rooms
        for (int i = 0; i < request.getCount(); i++) {
            HotelRoom room = new HotelRoom();
            room.setHotelId(hotelId);
            room.setRoomType(request.getType());
            room.setBooked(false);

            roomRepo.save(room);
        }
    }
}
