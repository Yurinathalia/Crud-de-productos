import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../../core/services/product';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {

  @Input() product!: Product;
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<Product>();

  onDelete(): void {
    this.delete.emit(this.product.id);
  }

  onEdit(): void {
    this.edit.emit(this.product);
  }
}