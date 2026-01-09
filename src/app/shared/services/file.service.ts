import { Injectable } from '@angular/core';
import { SnackBarService } from './snack-bar.service';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  constructor(private readonly snackBar: SnackBarService) {}

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      this.snackBar.success('Link copied successfully');
    });
  }

  downloadFile(url: string, fileName: string): void {
    fetch(url)
      .then((res) => res.blob())
      .then((blob) => {
        const a = document.createElement('a');
        const objectUrl = URL.createObjectURL(blob);

        a.href = objectUrl;
        a.download = fileName;
        a.click();

        URL.revokeObjectURL(objectUrl);
        this.snackBar.success('Gif downloaded successfully');
      })
      .catch((err) => {
        this.snackBar.error('Failed to download file');
      });
  }
}
