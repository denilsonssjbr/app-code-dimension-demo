import {Component, inject, OnInit, output} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';

@Component({
  selector: 'app-create-or-edit-transaction',
  imports: [],
  templateUrl: './create-or-edit-transaction.page.html',
  styleUrl: './create-or-edit-transaction.page.scss'
})
export class CreateOrEditTransactionPage implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);

  public ngOnInit(): void {
    console.log(this.activatedRoute.snapshot.data);
  }

  get transaction(): Transaction {
    return this.activatedRoute.snapshot.data['transaction'] as Transaction;
  }
}
