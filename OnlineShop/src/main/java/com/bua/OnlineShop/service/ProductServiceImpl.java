package com.bua.OnlineShop.service;

import com.bua.OnlineShop.model.Product;
import com.bua.OnlineShop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    @Override
    public Page<Product> getAllProducts(int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return productRepository.findAll(pageable);
    }

    @Override
    public Page<Product> getProductsByCategory(int categoryId, int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return productRepository.findByCategoryId(categoryId, pageable);
    }

    @Override
    public Product getProductById(int id) {
        return productRepository.findById(id).orElseThrow();
    }

    @Override
    public void deleteProduct(int id) {
        productRepository.deleteById(id);
    }
}
