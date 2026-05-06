package com.example.travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.travel.model.Review;
import com.example.travel.model.ReviewTargetType;
import com.example.travel.repository.ReviewRepository;

@RestController
@RequestMapping("/api/admin/hotels")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminHotelReviewController {

    private final ReviewRepository reviewRepository;

    public AdminHotelReviewController(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    // ✅ GET reviews for a hotel
    @GetMapping("/{hotelId}/reviews")
    public List<Review> getHotelReviews(@PathVariable String hotelId) {
        return reviewRepository.findByTargetIdAndTargetType(
            hotelId,
            ReviewTargetType.HOTEL
        );
    }

    // ✅ DELETE review
    @DeleteMapping("/reviews/{reviewId}")
    public void deleteReview(@PathVariable String reviewId) {
        reviewRepository.deleteById(reviewId);
    }
}
