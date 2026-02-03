package com.dehati.ecom.backend.service;

import org.springframework.http.ResponseEntity;

public interface CartService  {

    ResponseEntity<Object> add(String username, Long variantId, int qty);

    ResponseEntity<Object> getMyCart(String username);

    ResponseEntity<Object> updateCartQuantity(Long itemId, int qty);

    ResponseEntity<Object> removeFromCart(Long itemId);
}
