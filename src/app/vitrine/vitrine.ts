import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vitrine',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './vitrine.html',
  styleUrl: './vitrine.css',
})
export class Vitrine {
  produtos = [
    {
      id: 1,
      nome: 'Camiseta Básica Branca',
      preco: 50,
      imagem: 'img/camiseta.png'
    },
    {
      id: 2,
      nome: 'Calça Jeans Slim Azul',
      preco: 90,
      imagem: 'img/calca.png'
    },
    {
      id: 3,
      nome: 'Bermuda Moletom Preta',
      preco: 60,
      imagem: 'img/bermuda.png'
    },
    {
      id: 4,
      nome: 'Casaco Moletom Canguru Verde Escuro',
      preco: 120,
      imagem: 'img/casaco.png'
    },
    {
      id: 5,
      nome: 'Boné Cinza Nyc',
      preco: 50,
      imagem: 'img/bone.png'
    },
    {
      id: 6,
      nome: 'Tênis Casual Adidas Branco',
      preco: 250,
      imagem: 'img/tenis.png'
    }

  ]
}
