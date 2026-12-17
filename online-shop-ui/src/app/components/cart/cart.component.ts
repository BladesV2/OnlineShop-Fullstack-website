import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { ShopService } from '../../services/shop.service';
import { OrderItem } from '../../models/shop.models';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  isSubmitting = false;

  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private shopService: ShopService,
    private router: Router
  ) {}

  removeItem(productId: number): void {
    this.cartService.removeItem(productId);
  }

  checkout(): void {
    if (!this.authService.isLoggedIn()) {
      alert('Please log in first to place an order!');
      this.router.navigate(['/login']);
      return;
    }

    const userId = this.authService.getUserId();
    const orderItems: OrderItem[] = this.cartService.getItems().map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    }));

    this.isSubmitting = true;
    this.shopService.checkout(userId, orderItems).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.cartService.clearCart();
        alert('Order placed successfully using your JWT token!');
        this.router.navigate(['/orders']);
      },
      error: () => {
        this.isSubmitting = false;
        alert('Checkout failed. Make sure your session is valid.');
      }
    });
  }
}
