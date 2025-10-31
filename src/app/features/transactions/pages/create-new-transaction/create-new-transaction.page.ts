import {Component, computed, inject, input, signal} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatButtonToggle, MatButtonToggleGroup} from '@angular/material/button-toggle';
import {MatError, MatFormField, MatPrefix} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {TransactionService} from '~/core/services/transaction.service';
import {MatSnackBar} from '@angular/material/snack-bar';
import {ActivatedRoute, Router} from '@angular/router';
import {NgxMaskDirective} from 'ngx-mask';

import {TransactionPayloadDto} from '~/shared/transaction/interfaces/transaction.dto';
import {TransactionType} from '~/shared/transaction/enums/transaction-type';
import {MatSnackBarType} from '~/features/home/components/snackbar-content/snackbar-content.component';
import {FeedbackService} from '~/shared/services/feedback.service';
import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';
import {Observable, tap} from 'rxjs';

interface TransactionData {
  type: TransactionType;
  label: string;
}

@Component({
  selector: 'app-create-new-transaction',
  imports: [
    MatButton,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatPrefix,
    NgxMaskDirective,
    ReactiveFormsModule
  ],
  templateUrl: './create-new-transaction.page.html',
  styleUrl: './create-new-transaction.page.scss'
})
export class CreateNewTransactionPage {
  private readonly transactionService = inject(TransactionService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly feedbackService = inject(FeedbackService);
  public transaction = input<Transaction>();
  protected isEditAction = computed(() => Boolean(this.transaction()));

  protected isLoading = signal<boolean>(false);

  protected transactionsType = signal<TransactionData[]>([
    { label: 'Income', type: 'income' },
    { label: 'Outcome', type: 'outcome' }
  ]);
  protected form = computed(() => new FormGroup({
    type: new FormControl(this.transaction()?.type ?? '', {
      validators: [Validators.required],
    }),
    title: new FormControl(this.transaction()?.title ?? '', {
      validators: [Validators.required],
    }),
    value: new FormControl<number>(this.transaction()?.value ?? 0, {
      validators: [Validators.required, Validators.minLength(0)],
    }),
  }));

  /*
  protected get transaction(): Transaction {
    return this.activatedRoute.snapshot.data['transaction'] as Transaction;
  }
  */

  protected isInvalidFormControl (control: FormControl, errorCode: string, path?: (string | number)[] | string): boolean {
    return (control.pristine || control.dirty) && control.touched && control.hasError(errorCode, path);
  }

  protected invalidControl (controlName: string, errorCode: string, path?: (string | number)[] | string): boolean {
    const control = this.form().get(controlName);
    if (!control) {
      throw new Error('Invalid control!');
    }
    return (control.pristine || control.dirty) && control.touched && control.hasError(errorCode, path);
  }
  protected onFormSubmit(): void  {
    if (this.form().invalid) {
      return;
    }
    const payload: TransactionPayloadDto = {
      title: this.form().value.title as string,
      type: this.form().value.type as TransactionType,
      value: this.form().value.value as number
    };
    this.createOrEdit(payload).subscribe({
      next: async (result: TransactionPayloadDto) => {
        await this.router.navigate(['/']);
      },
      error: () => {}
    });

  }
  protected openSnackBar(title: string, message: string, type: MatSnackBarType) {
    this.feedbackService.success("Transação Solicitada com sucesso!", "success");
    /*
    return this.snackBar.openFromComponent(
      SnackbarContentComponent, {
        duration: 2500,
        verticalPosition: 'top',
        horizontalPosition: 'end',
        panelClass: 'snack-bar-success-feedback',
        data: {
          title,
          message,
          type
        } as MatSnackBarData
      }
    );

     */
  }

  private createOrEdit(payload: TransactionPayloadDto): Observable<Transaction> {
    if (this.isEditAction()) {
      return this.transactionService
        .updateTransaction(payload, this.transaction()!.id.toString())
        .pipe(tap(() => this.feedbackService.success('Transação alterada com sucesso!')));
    } else {
      return this.transactionService.createNewTransaction(payload)
        .pipe(tap(() => this.feedbackService.success("Transação criada com sucesso!'")));
    }
  }
}
