import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterModule],
  standalone: true,
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})

export class Cadastro {
  cliente = {
    nome: '',
    email: '',
    senha: ''
  }
    salvar() {
      const clientes = JSON.parse(localStorage.getItem('clientes') || '[]');
      clientes.push(this.cliente);
      localStorage.setItem('clientes', JSON.stringify(clientes));
      alert('Cliente Cadastrado com Sucesso!');
      this.cliente = {nome: '', email: '', senha: ''};
    }
}
