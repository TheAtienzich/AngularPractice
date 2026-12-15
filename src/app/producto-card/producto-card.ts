import { ChangeDetectorRef, Component, inject, signal, computed } from '@angular/core';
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

  nuevoProducto: Producto = { id: 0, nombre: '', precio: 0, src: '', stock: 0 };

  mostrar(texto: string) {
    console.log(texto);
  }
  /*#changeDetector = inject(ChangeDetectorRef);

  changeImage(fileInput: HTMLInputElement) {
    // Referencia directa al input
    if (!fileInput.files?.length) return;
      const reader = new FileReader();
      reader.readAsDataURL(fileInput.files[0]);
      reader.addEventListener('loadend', () => {
        this.nuevoProducto.src= reader.result as string; // Cambio asíncrono
        this.#changeDetector.markForCheck(); // Marcamos componente como dirty
      });
    }
  }*/
  showImage = signal(true); //Signal Normal

  count = signal(0);
  esPar = computed(() => this.count() % 2 == 0);
}
