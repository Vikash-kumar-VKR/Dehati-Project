package com.dehati.ecom.backend.controller;

import com.dehati.ecom.backend.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer/cart")
public class CartController {

    @Autowired
    private CartService cartService;


    @Operation(summary = "Add To Cart", description = "Add To Cart.")
    @PostMapping("/add-to-cart`")
    public ResponseEntity<Object> add(@AuthenticationPrincipal UserDetails user, @RequestParam Long variantId, @RequestParam int qty) {
        return cartService.add(user.getUsername(), variantId, qty);
    }


    @Operation(summary = "Get Cart", description = "Get Cart.")
    @GetMapping("/get-cart")
    public ResponseEntity<Object> view(@AuthenticationPrincipal UserDetails user) {


        return cartService.getMyCart(user.getUsername());
    }

    @Operation(summary = "Update Cart", description = "Update Cart.")
    @PutMapping("/update-cart/{itemId}")
    public ResponseEntity<Object> update(@PathVariable Long itemId, @RequestParam int qty) {
        return cartService.updateCartQuantity(itemId, qty);
    }

    @Operation(summary = "Delete Cart", description = "Delete Cart.")
    @DeleteMapping("/remove/{itemId}")
    public ResponseEntity<Object> remove(@PathVariable Long itemId) {
        return cartService.removeFromCart(itemId);
    }


}
