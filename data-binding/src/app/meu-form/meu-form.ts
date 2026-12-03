import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-meu-form',
  imports: [FormsModule],
  templateUrl: './meu-form.html',
  styleUrl: './meu-form.css',
})
export class MeuForm {
  nome = 'abc';

  pessoa = {
    nome: 'def',
    idade: 20,
  };
}
