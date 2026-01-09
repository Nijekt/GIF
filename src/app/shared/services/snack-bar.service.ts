import { inject, Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackBarService {
  private readonly snackBar = inject(MatSnackBar);

  private readonly defaultConfig: MatSnackBarConfig = {
    duration: 3000,
    horizontalPosition: 'right',
    verticalPosition: 'bottom',
  };

  show(message: string, action: string = 'Close', config?: MatSnackBarConfig) {
    this.snackBar.open(message, action, { ...this.defaultConfig, ...config });
  }

  error(message: string) {
    this.show(message);
  }

  success(message: string) {
    this.show(message);
  }
}
