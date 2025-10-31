import {Component, inject, signal} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-confirm-delete-transaction',
  imports: [
    MatDialogModule,
    MatFormField,
    MatInput,
    MatButton,
    MatLabel,
    FormsModule
  ],
  templateUrl: './confirm-delete-transaction.component.html',
  styleUrl: './confirm-delete-transaction.component.scss'
})
export class ConfirmDeleteTransactionComponent {
  dialogRef = inject(MatDialogRef<ConfirmDeleteTransactionComponent>);
}
