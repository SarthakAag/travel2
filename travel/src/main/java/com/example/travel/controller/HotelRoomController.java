package com.example.travel.controller;

import com.example.travel.dto.UserRoomView;
import com.example.travel.model.HotelRoom;
import com.example.travel.model.HotelRoomType;
import com.example.travel.repository.HotelRoomRepository;
import com.example.travel.repository.HotelRoomTypeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class HotelRoomController {

    private final HotelRoomRepository roomRepo;
    private final HotelRoomTypeRepository typeRepo;

    public HotelRoomController(
            HotelRoomRepository roomRepo,
            HotelRoomTypeRepository typeRepo
    ) {
        this.roomRepo = roomRepo;
        this.typeRepo = typeRepo;
    }

    // ✅ USER: Get room types with image + availability
    @GetMapping("/{hotelId}/rooms")
    public List<UserRoomView> getRooms(@PathVariable String hotelId) {

        List<HotelRoomType> types =
                typeRepo.findByHotelId(hotelId);

        return types.stream()
                .map(type -> {

                    long available =
                            roomRepo.countByHotelIdAndRoomTypeAndBookedFalse(
                                    hotelId,
                                    type.getType()
                            );

                    return new UserRoomView(
                            type.getType(),
                            type.getPrice(),
                            type.getImageUrl(),
                            available
                    );
                })
                .collect(Collectors.toList()); // ✅ Java-safe
    }

    // ✅ USER: Book a physical room
    @PostMapping("/rooms/{roomId}/book")
    public void bookRoom(@PathVariable String roomId) {

        HotelRoom room = roomRepo.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found"));

        if (room.isBooked()) {
            throw new RuntimeException("Room already booked");
        }

        room.setBooked(true);
        roomRepo.save(room);
    }
}
