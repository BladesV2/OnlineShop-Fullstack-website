import { Component, OnInit } from '@angular/core';
import { Order, OrderItem } from '../../models/shop.models';
import { AuthService } from '../../services/auth.service';
import { ShopService } from '../../services/shop.service';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
  orders: Order[] = [];
  selectedOrderItems: OrderItem[] = [];
  selectedOrderId: number | null = null;

  pageNumber: number = 0;
  pageSize: number = 5;
  totalPages: number = 0;

  constructor(
    private authService: AuthService,
    private shopService: ShopService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    const userId = this.authService.getUserId();
    this.shopService.getUserOrders(userId, this.pageNumber, this.pageSize).subscribe(res => {
      this.orders = res.content;
      this.totalPages = res.totalPages;
    });
  }

  viewItems(orderId: number): void {
    this.selectedOrderId = orderId;
    this.shopService.getOrderItems(orderId, 0, 10).subscribe(res => {
      this.selectedOrderItems = res.content;
    });
  }

  refundOrder(orderId: number): void {
    if (!confirm(`Are you sure you want to refund Order #${orderId}?`)) return;

    this.shopService.refundOrder(orderId).subscribe({
      next: () => {
        alert(`Order #${orderId} refunded and product stock restored!`);
        this.loadOrders();
      },
      error: () => alert('Refund failed. Make sure you are logged in.')
    });
  }

  changePage(newPage: number): void {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.pageNumber = newPage;
      this.loadOrders();
    }
  }
}
