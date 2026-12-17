import { Injectable } from '@angular/core';
import { CartItem, Product } from '../models/shop.models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'shop_cart';

  getItems(): CartItem[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  addToCart(product: Product): void {
    const items = this.getItems();
    const existing = items.find(i => i.product.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }

    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  removeItem(productId: number): void {
    const items = this.getItems().filter(i => i.product.id !== productId);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  clearCart(): void {
    localStorage.removeItem(this.storageKey);
  }

  getTotalCount(): number {
    return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice(): number {
    return this.getItems().reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }
}
