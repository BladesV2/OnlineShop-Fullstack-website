package com.bua.OnlineShop.service;

import com.bua.OnlineShop.model.Order;
import com.bua.OnlineShop.model.OrderItem;
import org.springframework.data.domain.Page;
import java.util.List;

public interface OrderService {
    Order checkout(int userId, List<OrderItem> items);
    Page<Order> getOrdersByUserId(int userId, int pageNumber, int pageSize);
    Page<OrderItem> getOrderItems(int orderId, int pageNumber, int pageSize);
    Order refundOrder(int orderId);
}
