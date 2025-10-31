import {inject, Injectable} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {
  ConfirmDeleteTransactionComponent
} from '~/features/transactions/components/confirm-delete-transaction/confirm-delete-transaction.component';
import {filter} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationDialogService {
  private readonly dialog = inject(MatDialog);
  open() {
    this.dialog.open(ConfirmDeleteTransactionComponent, {})
      .afterClosed()
      .pipe(filter((response: boolean) => response));
  }
}
