import {inject, Injectable} from '@angular/core';
import {MatSnackBar, MatSnackBarConfig, MatSnackBarRef} from '@angular/material/snack-bar';

export interface ComponentType<T> {
  new(...args: any[]): T
}

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private readonly snackBar = inject(MatSnackBar);

  public success(message: string, type = 'success') {
    this.snackBar.open(message, type, { panelClass: `snack-bar-${type}-feedback` });
  }

  public openFromComponent<T, D = any>(
    component: ComponentType<T>,
    config?: MatSnackBarConfig<D>,
  ): MatSnackBarRef<T> {
    return this.snackBar.openFromComponent(component, config);
  }
}
