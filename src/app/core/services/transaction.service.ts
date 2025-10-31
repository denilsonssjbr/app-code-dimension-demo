import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {TransactionPayloadDto} from '~/shared/transaction/interfaces/transaction.dto';
import {API_URL} from '~/environment/env';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly rootUrl = API_URL;

  public getAll(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.rootUrl}/transactions`);
  }

  public createNewTransaction(payload: TransactionPayloadDto): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.rootUrl}/transactions`, payload)
  }

  public updateTransaction(payload: TransactionPayloadDto, transactionId: string): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.rootUrl}/transactions/${transactionId}`, payload)
  }

  public getById(transactionId: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.rootUrl}/transactions/${transactionId}`);
  }

  public removeById(transactionId: string): Observable<Object> {
    return this.http.delete(`${this.rootUrl}/transactions/${transactionId}`);
  }
}
