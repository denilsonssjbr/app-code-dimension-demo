import {Component, inject, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {TransactionType} from '~/shared/transaction/enums/transaction-type';
import {NgxMaskDirective} from 'ngx-mask';
import {JsonPipe} from '@angular/common';
import {MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition} from '@angular/material/snack-bar';

import {TransactionService} from '~/core/services/transaction.service';
import {TransactionPayloadDto} from '~/shared/transaction/interfaces/transaction.dto';
import {
  MatSnackBarData, MatSnackBarType,
  SnackbarContentComponent
} from '~/features/home/components/snackbar-content/snackbar-content.component';
import {Router} from '@angular/router';

interface TransactionData {
  type: TransactionType;
  label: string;
}

@Component({
  selector: 'app-create-new-transaction',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatButtonToggleModule,
    NgxMaskDirective,
    JsonPipe
  ],
  templateUrl: './create-new-transaction.page.html',
  styleUrl: './create-new-transaction.page.scss'
})
export class CreateNewTransactionPage {
  private readonly transactionService = inject(TransactionService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  protected isLoading = signal<boolean>(false);

  protected transactionsType = signal<TransactionData[]>([
    { label: 'Income', type: 'income' },
    { label: 'Outcome', type: 'outcome' }
  ]);
  protected form = new FormGroup({
    type: new FormControl('', {
      validators: [Validators.required],
    }),
    title: new FormControl('', {
      validators: [Validators.required],
    }),
    value: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.minLength(0)],
    }),
  });

  protected isInvalidFormControl (control: FormControl, errorCode: string, path?: (string | number)[] | string): boolean {
   return (control.pristine || control.dirty) && control.touched && control.hasError(errorCode, path);
  }

  protected invalidControl (controlName: string, errorCode: string, path?: (string | number)[] | string): boolean {
    const control = this.form.get(controlName);
    if (!control) {
      throw new Error('Invalid control!');
    }
    return (control.pristine || control.dirty) && control.touched && control.hasError(errorCode, path);
  }
  protected onFormSubmit(): void  {
    if (this.form.invalid) {
      return;
    }
    const payload: TransactionPayloadDto = {
      title: this.form.value.title as string,
      type: this.form.value.type as TransactionType,
      value: this.form.value.value as number
    };
    this.transactionService.createNewTransaction(payload).subscribe({
      next: (result: TransactionPayloadDto) => {
        this.openSnackBar("Deu Bom ","Recurso Encontrado", 'success').afterDismissed().subscribe({
          next: async () => {
            await this.router.navigate(['/']);
          }
        });
      },
      error: error => this.openSnackBar("Erro 500", "Deu ruim", 'error'),
    });
  }
  protected openSnackBar(title: string, message: string, type: MatSnackBarType) {
    return this.snackBar.openFromComponent(
      SnackbarContentComponent, {
        duration: 2500,
        verticalPosition: 'top',
        horizontalPosition: 'end',
        data: {
          title,
          message,
          type
        } as MatSnackBarData
      }
    );
  }
}
