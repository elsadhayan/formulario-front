import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, SlickCarouselModule,MatCardModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  imagenes = [
    'assets/ba1.png',
    'assets/ba2.png',
    'assets/ba3.png',
    'assets/ba4.png'
  ];

  noticias: any[]=[];


  slideConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    dots: true,
    arrows: false
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarNoticias();
  }

  cargarNoticias(): void {
    this.http.get<any[]>('http://localhost:8000/api/noticias') // Ajusta la URL si usas otra
      .subscribe({
        next: (data) => this.noticias = data,
        error: (err) => console.error('Error al cargar noticias', err)
      });
  }

}
