import {Component, input, output} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {
  TransactionItemValueComponent
} from '~/features/transactions/components/transaction-item-value/transaction-item-value.component';

@Component({
  selector: 'app-transaction-item',
  imports: [MatCardModule, MatButton, MatIcon, TransactionItemValueComponent],
  templateUrl: './transaction-item.component.html',
  styleUrl: './transaction-item.component.scss'
})
export class TransactionItemComponent {
  public transaction = input.required<Transaction>();
  public edit = output<Transaction>();
  public remove = output<Transaction>();
}
