package com.starlight.chameleonims.CONTROLLERS;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.Cart;
import com.starlight.chameleonims.Costume;
import com.starlight.chameleonims.REPOSITORIES.CartRepository;
import com.starlight.chameleonims.REPOSITORIES.CostumeRepository;
import com.starlight.chameleonims.REPOSITORIES.UserRepository;


@RestController
@RequestMapping("/api/Costumes")
public class CartController {
    
    private final CartRepository cartRepository;

    private final CostumeRepository costumeRepository;

    private final UserRepository userRepository;

    public CartController(CartRepository cartRepository, CostumeRepository costumeRepository, UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.costumeRepository = costumeRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/User/{userId}")
    public Cart getCartByUserId(@RequestParam String userId) {

        return cartRepository.findByUserId(userId);

    }

    @PatchMapping("/add/{userId}")
    public ResponseEntity<?> addToCart(@RequestParam String userId, @RequestBody String costumeId, @RequestBody Integer quantity) {

        if (userId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not provided");

        if (costumeId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume not provided");

        if (quantity == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Quantity not provided");

        Cart cart = cartRepository.findByUserId(userId);

        Costume costumeToAdd = costumeRepository.findById(costumeId).orElse(null);

        if (costumeToAdd == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume doesnt exist");

        Map<String, Integer> cartItems = cart.getCartItems();
        
        cartItems.put(costumeToAdd.getCostumeId(), quantity);

        return ResponseEntity.ok("Item added to cart");

    }
    
}
