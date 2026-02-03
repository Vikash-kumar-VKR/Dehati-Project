package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.Cart;
import com.dehati.ecom.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {


    Optional<Cart> findByUser_Email(User user);
    Optional<Cart> findByUser(User user);
}
