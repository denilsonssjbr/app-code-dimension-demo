import {Component, computed, input} from '@angular/core';

import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {TransactionType} from '~/shared/transaction/enums/transaction-type';

@Component({
  selector: 'app-transaction-item-value',
  imports: [],
  templateUrl: './transaction-item-value.component.html',
  styleUrl: './transaction-item-value.component.scss',
  host: {
    '[class]': 'cssClass()',
  }
})
export class TransactionItemValueComponent {
  public transaction = input.required<Transaction>();
  protected cssClass = computed<TransactionType>(() => {
    return this.transaction().type;
  });
}
