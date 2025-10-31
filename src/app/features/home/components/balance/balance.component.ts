import {Component, computed, input} from '@angular/core';

import {BalanceCardComponent} from '~/features/home/components/balance-card/balance-card.component';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';

@Component({
  selector: 'app-balance',
  imports: [
    BalanceCardComponent
  ],
  templateUrl: './balance.component.html',
  styleUrl: './balance.component.scss'
})
export class BalanceComponent {
  public transactions = input.required<Transaction[]>();

  protected totalIncomes = computed(() => {
    return this.transactions()
      .filter(transaction => transaction.type === 'income')
      .reduce((total, item) => total + item.value, 0);
  });

  protected totalOutcomes = computed(() => {
    return this.transactions()
      .filter(transaction => transaction.type === 'outcome')
      .reduce((total, item) => total + item.value, 0);
  });

  protected balance = computed(() => {
    return this.totalIncomes() - this.totalOutcomes();
  });
}
