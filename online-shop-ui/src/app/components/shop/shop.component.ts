import { Component, OnInit } from '@angular/core';
import { Category, Product } from '../../models/shop.models';
import { ShopService } from '../../services/shop.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedCategoryId: number = 0;
  searchTerm: string = '';
  addedProductId: number | null = null;

  pageNumber: number = 0;
  pageSize: number = 6;
  totalPages: number = 0;
  totalElements: number = 0;

  constructor(
    private shopService: ShopService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.shopService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }

  loadProducts(): void {
    const request$ = this.selectedCategoryId === 0
      ? this.shopService.getProducts(this.pageNumber, this.pageSize)
      : this.shopService.getProductsByCategory(this.selectedCategoryId, this.pageNumber, this.pageSize);

    request$.subscribe(res => {
      this.products = res.content;
      this.totalPages = res.totalPages;
      this.totalElements = res.totalElements;
    });
  }

  get filteredProducts(): Product[] {
    if (!this.searchTerm.trim()) return this.products;
    const term = this.searchTerm.toLowerCase();
    return this.products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      (p.description && p.description.toLowerCase().includes(term))
    );
  }

  filterByCategory(categoryId: number): void {
    this.selectedCategoryId = categoryId;
    this.pageNumber = 0;
    this.loadProducts();
  }

  changePage(newPage: number): void {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.pageNumber = newPage;
      this.loadProducts();
    }
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedProductId = product.id;
    setTimeout(() => (this.addedProductId = null), 1000);
  }

  hasValidImage(url: string | null | undefined): boolean {
    if (!url) return false;
    return !url.includes('unsplash.com') && !url.includes('unsplash.jpg');
  }
}
