import { CommonModule } from '@angular/common';
import { isNgContainer } from '@angular/compiler';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-detalhes-produto',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './detalhes-produto.html',
  styleUrl: './detalhes-produto.css',
})
export class DetalhesProduto {
    id: number = 0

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
    ];

    produtoSelecionado: any;

    constructor(private route: ActivatedRoute) {}

      ngOnInit()  {
        this.id = Number(this.route.snapshot.paramMap.get('id'));

        this.produtoSelecionado = this.produtos.find(p => p.id === this.id);
      }

}
