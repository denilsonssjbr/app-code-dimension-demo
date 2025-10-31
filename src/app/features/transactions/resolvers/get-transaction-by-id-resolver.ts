import { ResolveFn } from '@angular/router';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {inject} from '@angular/core';
import {TransactionService} from '~/core/services/transaction.service';

export const getTransactionByIdResolver: ResolveFn<Transaction> = (route, state) => {
  const transactionService = inject(TransactionService);
  const id = route.paramMap.get('id') as string;
  return transactionService.getById(id);
};
