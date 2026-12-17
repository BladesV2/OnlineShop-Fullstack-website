import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from '../../models/shop.models';
import { ShopService } from '../../services/shop.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  categories: Category[] = [];

  newCategory = { name: '', description: '' };
  newProduct = {
    name: '',
    description: '',
    price: 0,
    stock: 10,
    imageUrl: '',
    categoryId: 1
  };

  constructor(private shopService: ShopService, private router: Router) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.shopService.getCategories().subscribe(data => {
      this.categories = data;
      if (this.categories.length > 0) {
        this.newProduct.categoryId = this.categories[0].id;
      }
    });
  }

  onAddCategory(): void {
    this.shopService.createCategory(this.newCategory).subscribe({
      next: () => {
        alert('Category added via JWT!');
        this.newCategory = { name: '', description: '' };
        this.loadCategories();
      },
      error: () => alert('Login required (JWT missing or invalid).')
    });
  }

  onAddProduct(): void {
    this.shopService.createProduct(this.newProduct).subscribe({
      next: () => {
        alert('Product added to MySQL!');
        this.router.navigate(['/shop']);
      },
      error: () => alert('Login required (JWT missing or invalid).')
    });
  }
}
