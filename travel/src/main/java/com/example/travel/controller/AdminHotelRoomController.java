package com.example.travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.model.HotelRoom;
import com.example.travel.repository.HotelRoomRepository;

@RestController
@RequestMapping("/api/admin/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminHotelRoomController {

    private final HotelRoomRepository repo;

    public AdminHotelRoomController(HotelRoomRepository repo) {
        this.repo = repo;
    }

    // ✅ ADMIN: Get all rooms of a hotel
    @GetMapping("/{hotelId}/rooms")
    public List<HotelRoom> getRooms(@PathVariable String hotelId) {
        return repo.findByHotelId(hotelId);
    }

    // ✅ ADMIN: Add room WITH IMAGE
    @PostMapping("/{hotelId}/rooms")
    public HotelRoom addRoom(
            @PathVariable String hotelId,
            @RequestBody HotelRoom room
    ) {
        room.setHotelId(hotelId);
        room.setBooked(false); // always available initially
        return repo.save(room);
    }

    // ✅ ADMIN: Delete room
    @DeleteMapping("/rooms/{roomId}")
    public void deleteRoom(@PathVariable String roomId) {
        repo.deleteById(roomId);
    }
}
