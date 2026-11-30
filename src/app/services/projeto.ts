import { inject, Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, throwError} from "rxjs";
import {catchError} from "rxjs/operators";
import {Projeto} from "../Models/projeto.model";

@Injectable({
  providedIn: 'root',
})
export class ProjetoService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/projetos';

  listar(): Observable<Projeto[]> {
    return this.http.get<Projeto[]>(this.apiUrl).pipe(catchError(this.tratarErro));
  }

  buscarPorId(id: number): Observable<Projeto> {
    return this.http.get<Projeto>(`${this.apiUrl}/${id}`).pipe(catchError(this.tratarErro));
  }

  cadastrar(obj: Projeto): Observable<Projeto> {
    return this.http.post<Projeto>(this.apiUrl, obj).pipe(catchError(this.tratarErro));
  }

  atualizar(id: number, obj: Projeto): Observable<Projeto> {
    return this.http.put<Projeto>(`${this.apiUrl}/${id}`, obj).pipe(catchError(this.tratarErro));
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError(this.tratarErro));
  }
  
  executarRegra(id: number, params:{notaInovacao: number, notaApresentacao: number}): Observable<Projeto> {
    return this.http.patch<Projeto>(`${this.apiUrl}/${id}/avaliar`, params).pipe(catchError(this.tratarErro));
  }

  private tratarErro(error: HttpErrorResponse) {
    const msg = error.error?.message || 'Erro ao executar a operação no servidor.';
    return throwError(() => new Error(msg));  
  }

}
