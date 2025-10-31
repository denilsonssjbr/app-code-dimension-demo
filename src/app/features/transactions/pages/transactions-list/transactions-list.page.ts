import {Component, inject, OnInit, signal} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';

import {BalanceComponent} from '~/features/home/components/balance/balance.component';
import {NoTransactionsComponent} from '~/features/transactions/components/no-transactions/no-transactions.component';
import {TransactionItemComponent} from '~/features/transactions/components/transaction-item/transaction-item.component';
import {TransactionService} from '~/core/services/transaction.service';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {FeedbackService} from '~/shared/services/feedback.service';
import {MatDialog} from '@angular/material/dialog';
import {
  ConfirmDeleteTransactionComponent
} from '~/features/transactions/components/confirm-delete-transaction/confirm-delete-transaction.component';
import {filter, take} from 'rxjs';

@Component({
  selector: 'app-transactions-list',
  imports: [
    BalanceComponent,
    NoTransactionsComponent,
    TransactionItemComponent,
    MatButton,
    RouterLink
  ],
  templateUrl: './transactions-list.page.html',
  styleUrl: './transactions-list.page.scss'
})
export class TransactionsListPage implements OnInit {
  private readonly transactionService = inject(TransactionService);
  private readonly router = inject(Router);
  private readonly feedbackService = inject(FeedbackService);
  private readonly dialog = inject(MatDialog);

  protected transactions = signal<Transaction[]>([]);

  public ngOnInit(): void {
    this.getAllTransactions();
  }
  private getAllTransactions(): void {
    this.transactionService.getAll().subscribe({
      next: (transactions: Transaction[]) => {
        this.transactions.set(transactions);
      },
      error: (error) => console.log(error)
    });
  }

  protected async edit(transaction: Transaction): Promise<void> {
    await this.router.navigate(['/dashboard/transactions/create-or-edit/' + transaction.id]);
  }

  protected async remove(transaction: Transaction): Promise<void> {
    this.openConfirmDeleteDialog(transaction.id.toString());
  }

  protected openConfirmDeleteDialog(transactionId: string): void {
    this.dialog.open(ConfirmDeleteTransactionComponent, {})
      .afterClosed()
      .pipe(filter((response: boolean) => response))
      .subscribe({
        next: (response: boolean) => {
          this.transactionService.removeById(transactionId).subscribe({
            next: () => {
              this.feedbackService.success("Transação removida com sucesso!");
              this.getAllTransactions();
            }
          });
        }
      });
  }
}

