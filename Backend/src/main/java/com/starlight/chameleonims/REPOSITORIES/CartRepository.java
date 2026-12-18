package com.starlight.chameleonims.REPOSITORIES;

import org.springframework.data.jpa.repository.JpaRepository;

import com.starlight.chameleonims.Cart;

public interface CartRepository extends JpaRepository <Cart, String> {
    
    Cart findByUserId(String userId);

}
