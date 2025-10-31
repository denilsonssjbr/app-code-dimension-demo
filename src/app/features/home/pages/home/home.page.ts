import {Component, inject, OnInit, signal} from '@angular/core';

import {BalanceComponent} from '~/features/home/components/balance/balance.component';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {TransactionService} from '~/core/services/transaction.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [BalanceComponent, RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePage implements OnInit {
  private readonly transactionService = inject(TransactionService);
  protected transactions = signal<Transaction[]>([]);
  public ngOnInit(): void {
    this.transactionService.getAll().subscribe({
      next: (transactions: Transaction[]) => {
        this.transactions.set(transactions);
      },
      error: (error) => console.log(error)
    });
  }
}
