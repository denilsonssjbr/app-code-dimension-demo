import { Component, Inject, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarModule, MatSnackBarRef } from '@angular/material/snack-bar';
import { MatButton } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type MatSnackBarType = 'success' | 'error' | 'warning' | 'info';

export interface MatSnackBarData {
  message: string;
  title: string;
  type: MatSnackBarType;
}

@Component({
  selector: 'app-snackbar-content',
  imports: [MatSnackBarModule, MatButton, MatIconModule],
  templateUrl: './snackbar-content.component.html',
  styleUrl: './snackbar-content.component.scss'
})
export class SnackbarContentComponent {
  protected readonly snackBarRef = inject(MatSnackBarRef);
  protected matSnackBarData: MatSnackBarData = inject(MAT_SNACK_BAR_DATA);
}
