package com.dehati.ecom.backend.repository;

import com.dehati.ecom.backend.entity.Order;

import com.dehati.ecom.backend.enums.OrderStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;


@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // This fetches a paginated list of orders for a specific user email
    Page<Order> findByUser_Email(String email, Pageable pageable);


    // Fixed the LIKE syntax using CONCAT for cross-database compatibility
    @Query("SELECT o FROM Order o WHERE (:orderId IS NULL OR o.orderId = :orderId) " +
            "AND (:email IS NULL OR o.user.email LIKE CONCAT('%', :email, '%'))")
    Page<Order> searchOrders(@Param("orderId") Long orderId,
                             @Param("email") String email,
                             Pageable pageable);


    // For Admin: Filter all orders by status
    Page<Order> findByStatus(OrderStatus status, Pageable pageable);


    // For Customer: Filter "My Orders" by status
    Page<Order> findByUser_EmailAndStatus(String email, OrderStatus status, Pageable pageable);


 }
