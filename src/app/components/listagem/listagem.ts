import { Component, OnInit, inject } from '@angular/core';
import {CommonModule} from "@angular/common";
import {RouterModule} from "@angular/router";
import {ProjetoService} from "../../services/projeto";
import {Projeto} from "../../Models/projeto.model";

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css',
})
export class Listagem implements OnInit {
  private service = inject(ProjetoService);

  projetos: Projeto[] = [];
  mensagemSucesso: string = '';
  mensagemErro: string = '';

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.service.listar().subscribe({
      next: (dados) => this.projetos = dados,
      error: (err) => this.exibirErro(err.message)
    });
  }

  acionarRegra(id?: number): void {
    if (!id) return;
    const n1= Number(prompt('Nota de inovação (0 a 10):'));
    const n2= Number(prompt('Nota de apresentação (0 a 10):'));

    if (!isNaN(n1) && !isNaN(n2)) {
      this.service.executarRegra(id, { notaInovacao: n1, notaApresentacao: n2 }).subscribe({
        next: () => {
          this.exibirSucesso('Avaliação registrada e média calculada com sucesso!');
          this.carregarDados();
        },
        error: (err) => this.exibirErro(err.message)
      });
    }
  }

  deletar(id?: number): void {
    if (id && confirm('Deseja realmente excluir este projeto?')) {
      this.service.excluir(id).subscribe({
        next: () => {
          this.exibirSucesso('Projeto excluído com sucesso!');
          this.carregarDados();
        },
        error: (err) => this.exibirErro(err.message)
      });
    }
  }
  exibirSucesso(msg: string): void {
    this.mensagemSucesso = msg;
    this.mensagemErro = '';
    setTimeout(() => this.mensagemSucesso = '', 4000);
  }

  exibirErro(msg: string): void {
    this.mensagemErro = msg;
    this.mensagemSucesso = '';
    setTimeout(() => this.mensagemErro = '', 5000);
  }
}
