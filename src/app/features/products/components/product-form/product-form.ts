import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Product } from '../../../../core/services/product';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm implements OnChanges {

  @Input() productToEdit: Product | null = null;
  @Output() create = new EventEmitter<{ nombre: string; precio: number }>();
  @Output() update = new EventEmitter<{ id: number; nombre: string; precio: number }>();

  nombre: string = '';
  precio: number | null = null;
  isEditing: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productToEdit'] && this.productToEdit) {
      this.nombre = this.productToEdit.nombre;
      this.precio = this.productToEdit.precio;
      this.isEditing = true;
    }
  }

  get isFormValid(): boolean {
    return (
      this.nombre.trim().length > 0 &&
      this.precio !== null &&
      this.precio > 0
    );
  }

  onSubmit(): void {
    if (!this.isFormValid) return;

    if (this.isEditing && this.productToEdit) {
      this.update.emit({
        id: this.productToEdit.id,
        nombre: this.nombre.trim(),
        precio: this.precio!,
      });
    } else {
      this.create.emit({
        nombre: this.nombre.trim(),
        precio: this.precio!,
      });
    }

    this.resetForm();
  }

  resetForm(): void {
    this.nombre = '';
    this.precio = null;
    this.isEditing = false;
  }

}
