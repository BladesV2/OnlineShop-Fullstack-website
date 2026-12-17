package com.bua.OnlineShop.service;

import com.bua.OnlineShop.model.Product;
import org.springframework.data.domain.Page;

public interface ProductService {
    Product createProduct(Product product);
    Page<Product> getAllProducts(int pageNumber, int pageSize);
    Page<Product> getProductsByCategory(int categoryId, int pageNumber, int pageSize);
    Product getProductById(int id);
    void deleteProduct(int id);
}
