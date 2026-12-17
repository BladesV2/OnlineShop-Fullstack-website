package com.bua.OnlineShop.service;

import com.bua.OnlineShop.model.Order;
import com.bua.OnlineShop.model.OrderItem;
import com.bua.OnlineShop.model.Product;
import com.bua.OnlineShop.repository.OrderItemRepository;
import com.bua.OnlineShop.repository.OrderRepository;
import com.bua.OnlineShop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public Order checkout(int userId, List<OrderItem> items) {
        double total = 0;

        for (OrderItem item : items) {
            Product product = productRepository.findById(item.getProductId()).orElseThrow();
            item.setUnitPrice(product.getPrice());
            total += product.getPrice() * item.getQuantity();

            product.setStock(Math.max(0, product.getStock() - item.getQuantity()));
            productRepository.save(product);
        }

        Order order = new Order();
        order.setUserId(userId);
        order.setTotalAmount(total);
        order.setStatus("PENDING");
        Order savedOrder = orderRepository.save(order);

        for (OrderItem item : items) {
            item.setOrderId(savedOrder.getId());
            orderItemRepository.save(item);
        }

        return savedOrder;
    }

    @Override
    public Page<Order> getOrdersByUserId(int userId, int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return orderRepository.findByUserId(userId, pageable);
    }

    @Override
    public Page<OrderItem> getOrderItems(int orderId, int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return orderItemRepository.findByOrderId(orderId, pageable);
    }
    @Override
    public Order refundOrder(int orderId) {
        Order order = orderRepository.findById(orderId).orElseThrow();

        if ("REFUNDED".equals(order.getStatus())) {
            return order; // Already refunded
        }

        List<OrderItem> items = orderItemRepository.findByOrderId(orderId, Pageable.unpaged()).getContent();
        for (OrderItem item : items) {
            productRepository.findById(item.getProductId()).ifPresent(product -> {
                product.setStock(product.getStock() + item.getQuantity());
                productRepository.save(product);
            });
        }

        order.setStatus("REFUNDED");
        return orderRepository.save(order);
    }}