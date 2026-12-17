import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Order, OrderItem, PageResponse, Product } from '../models/shop.models';

@Injectable({
  providedIn: 'root'
})
export class ShopService {
  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  createCategory(category: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(`${this.apiUrl}/categories`, category);
  }

  getProducts(pageNumber: number = 0, pageSize: number = 6): Observable<PageResponse<Product>> {
    return this.http.get<PageResponse<Product>>(
      `${this.apiUrl}/products?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
  }

  getProductsByCategory(categoryId: number, pageNumber: number = 0, pageSize: number = 6): Observable<PageResponse<Product>> {
    return this.http.get<PageResponse<Product>>(
      `${this.apiUrl}/products/category/${categoryId}?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/products/${id}`);
  }

  checkout(userId: number, items: OrderItem[]): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/orders/checkout/${userId}`, items);
  }

  getUserOrders(userId: number, pageNumber: number = 0, pageSize: number = 5): Observable<PageResponse<Order>> {
    return this.http.get<PageResponse<Order>>(
      `${this.apiUrl}/orders/user/${userId}?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
  }

  getOrderItems(orderId: number, pageNumber: number = 0, pageSize: number = 10): Observable<PageResponse<OrderItem>> {
    return this.http.get<PageResponse<OrderItem>>(
      `${this.apiUrl}/orders/${orderId}/items?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
  }
    refundOrder(orderId: number): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/orders/${orderId}/refund`, {});
  }

}
