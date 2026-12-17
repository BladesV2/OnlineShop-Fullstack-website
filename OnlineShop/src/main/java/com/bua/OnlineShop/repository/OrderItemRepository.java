package com.bua.OnlineShop.repository;

import com.bua.OnlineShop.model.OrderItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {
    Page<OrderItem> findByOrderId(int orderId, Pageable pageable);
}
