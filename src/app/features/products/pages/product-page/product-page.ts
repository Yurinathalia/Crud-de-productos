import { Component } from '@angular/core';
import { ProductService, Product } from '../../../../core/services/product';

@Component({
  selector: 'app-product-page',
  standalone: false,
  templateUrl: './product-page.html',
  styleUrls: ['./product-page.scss'],
})
export class ProductPage {
  productToEdit: Product | null = null;

  constructor(private productService: ProductService) {}

  get products(): Product[] {
    return this.productService.getProducts();
  }

  onCreate(data: { nombre: string; precio: number }): void {
    this.productService.addProduct(data.nombre, data.precio);
  }

  onUpdate(data: { id: number; nombre: string; precio: number }): void {
    this.productService.updateProduct(data.id, data.nombre, data.precio);
    this.productToEdit = null;
  }

  onDelete(id: number): void {
    this.productService.deleteProduct(id);
    if (this.productToEdit && this.productToEdit.id === id) {
      this.productToEdit = null;
    }
  }

  onEdit(product: Product): void {
    this.productToEdit = { ...product };
  }
}