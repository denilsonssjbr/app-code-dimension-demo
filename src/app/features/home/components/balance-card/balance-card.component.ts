import {Component, computed, input} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {NgxMaskPipe} from 'ngx-mask';
import {DecimalPipe} from '@angular/common';

export type CardType = 'income' | 'outcome' | 'balance';
export type ValueCssClass = 'income' | 'outcome' | 'zero';

@Component({
  selector: 'app-balance-card',
  imports: [MatCardModule, NgxMaskPipe, DecimalPipe],
  templateUrl: './balance-card.component.html',
  styleUrl: './balance-card.component.scss'
})
export class BalanceCardComponent {
  type = input.required<CardType>();
  label = input.required<string>();
  value= input.required<number>();

  protected readonly cssClass = computed<ValueCssClass>(() => {
    switch (this.type()) {
      case 'income':
        return 'income';
      case 'outcome':
        return 'outcome';
      default:
        if (this.value() === 0) {
          return 'zero';
        }
        return this.value() > 0 ? 'income' : 'outcome';
    }
  });
}
