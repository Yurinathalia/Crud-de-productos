import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../../core/services/product';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {

  @Input() products: Product[] = [];
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<Product>();

  onDelete(id: number): void {
    this.delete.emit(id);
  }

  onEdit(product: Product): void {
    this.edit.emit(product);
  }
}
