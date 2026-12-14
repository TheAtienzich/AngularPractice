import { Component } from '@angular/core';
import { Producto } from '../interfaces/producto';
@Component({
  imports: [],
  selector: 'app-producto-card',
  styleUrl: './producto-card.css',
  templateUrl: './producto-card.html',
})
export class ProductoCard {
  productos: Producto[] = [
    { nombre: 'Pollo', precio: 2, src: 'link', stock: 2 },
    { nombre: 'Costilla', precio: 5, src: 'link', stock: 3 },
    { nombre: 'Granola', precio: 8, src: 'link', stock: 0 },
    { nombre: 'Pollo', precio: 12, src: 'link', stock: 5 },
  ];

  mostrar(texto: string) {
    console.log(texto);
  }
}
