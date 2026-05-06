package com.example.travel.service;

import org.springframework.stereotype.Service;

import com.example.travel.model.HotelRoom;
import com.example.travel.repository.HotelRoomRepository;

@Service
public class HotelRoomService {

    private final HotelRoomRepository repo;

    public HotelRoomService(HotelRoomRepository repo) {
        this.repo = repo;
    }

    // ✅ BOOK A PHYSICAL ROOM
    public synchronized HotelRoom bookRoom(String roomId) {

        HotelRoom room = repo.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found"));

        if (room.isBooked()) {
            throw new RuntimeException("Room already booked");
        }

        room.setBooked(true);
        return repo.save(room);
    }

    // ✅ ADMIN: ADD ROOM
    public HotelRoom addRoom(HotelRoom room) {
        room.setBooked(false);
        return repo.save(room);
    }

    // ✅ ADMIN: DELETE ROOM
    public void deleteRoom(String roomId) {
        repo.deleteById(roomId);
    }
}
