import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MeuForm } from '../meu-form/meu-form';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule, MeuForm],
  templateUrl: './data-binding.html',
  //styleUrl: './data-binding.css',
  styles: [
    `
      .highlight {
        background-color: yellow;
        font-weight: bold;
      }
    `,
  ],
})
export class DataBinding implements OnInit {
  url: string = 'https://angular.io';
  cursoAngular: boolean = true;
  urlImagem = 'http://lorempixel.com.br/400/200';

  valorAtual: string = '';
  valorSalvo: string = '';

  isMouseOver: boolean = false;

  nome: string = 'abc';

  pessoa: any = {
    nome: 'def',
    idade: 20,
  };

  getValor() {
    return 1;
  }

  getCurtirCurso() {
    return true;
  }

  botaoClicado() {
    alert('Botão clicado!');
  }

  onKeyUp(event: KeyboardEvent) {
    this.valorAtual = (<HTMLInputElement>event.target).value;
  }

  salvarValor(valor: string) {
    this.valorSalvo = valor;
  }

  onMouseOverOut() {
    this.isMouseOver = !this.isMouseOver;
  }

  constructor() {}
  ngOnInit() {}
}
