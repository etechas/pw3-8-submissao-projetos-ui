import {Component, OnInit, inject } from '@angular/core';
import {CommonModule} from "@angular/common";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ActivatedRoute, Router, RouterModule } from "@angular/router";
import {ProjetoService} from "../../services/projeto";
import {Projeto} from "../../Models/projeto.model"; 


@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProjetoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form: FormGroup = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    areaConhecimento: ['', Validators.required]
  });

  idEdicao?: number;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEdicao = Number(id);
     this.service.buscarPorId(this.idEdicao).subscribe(projeto => {
        this.form.patchValue(projeto);
      });
    }
  }

    salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dados = this.form.value;

    if(this.idEdicao){
      this.service.atualizar(this.idEdicao, dados).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => alert(err.message)
      });
    } else {
      this.service.cadastrar(dados).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => alert(err.message)
      });
    }
  }
}

