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

import com.example.travel.model.Hotel;
import com.example.travel.repository.HotelRepository;

@RestController
@RequestMapping("/api/admin/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminHotelController {

    private final HotelRepository hotelRepository;

    public AdminHotelController(HotelRepository hotelRepository) {
        this.hotelRepository = hotelRepository;
    }

    // ✅ GET all hotels
    @GetMapping
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    // ✅ CREATE hotel
    @PostMapping
    public Hotel addHotel(@RequestBody Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    // ✅ DELETE hotel
    @DeleteMapping("/{id}")
    public void deleteHotel(@PathVariable String id) {
        hotelRepository.deleteById(id);
    }
}
