import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  // Correspond au @GetMapping de ton ProductController Java
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  // Correspond au @PostMapping de ton ProductController Java
  createProduct(product: Product, mainImage?: File, colorImages?: Map<string, File>): Observable<Product> {
    const formData = new FormData();
    
    // On doit envoyer le produit sous forme de Blob JSON pour le @RequestPart("product")
    formData.append('product', new Blob([JSON.stringify(product)], {
      type: 'application/json'
    }));
    
    if (mainImage) {
      formData.append('mainImage', mainImage);
    }

    if (colorImages) {
      colorImages.forEach((file, colorCode) => {
        formData.append(`colorImage_${colorCode}`, file);
      });
    }
    
    return this.http.post<Product>(this.apiUrl, formData);
  }
}
