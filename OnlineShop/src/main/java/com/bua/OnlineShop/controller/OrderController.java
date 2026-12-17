package com.bua.OnlineShop.controller;

import com.bua.OnlineShop.model.Order;
import com.bua.OnlineShop.model.OrderItem;
import com.bua.OnlineShop.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/checkout/{userId}")
    public ResponseEntity<Order> checkout(@PathVariable int userId, @RequestBody List<OrderItem> items) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.checkout(userId, items));
    }

    @GetMapping("/user/{userId}")
    public Page<Order> getUserOrders(
            @PathVariable int userId,
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {
        return orderService.getOrdersByUserId(userId, pageNumber, pageSize);
    }

    @GetMapping("/{orderId}/items")
    public Page<OrderItem> getOrderItems(
            @PathVariable int orderId,
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {
        return orderService.getOrderItems(orderId, pageNumber, pageSize);
    }
    @PatchMapping("/{orderId}/refund")
    public Order refundOrder(@PathVariable int orderId) {
        return orderService.refundOrder(orderId);
    }

}
