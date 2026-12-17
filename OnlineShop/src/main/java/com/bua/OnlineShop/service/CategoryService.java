package com.bua.OnlineShop.service;

import com.bua.OnlineShop.model.Category;
import java.util.List;

public interface CategoryService {
    Category createCategory(Category category);
    List<Category> getAllCategories();
}
