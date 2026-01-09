import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  signal,
} from '@angular/core';
import { GifsService } from '../../../../shared/services/gifs.service';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, finalize, map } from 'rxjs';
import { IGif } from '../../../../shared/interfaces/gifs.interfaces';
import { DatePipe } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FileService } from '../../../../shared/services/file.service';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-details',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    DatePipe,
    MatMenuModule,
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsComponent implements OnInit {
  gif = signal<IGif | null>(null);

  loading = signal(false);

  constructor(
    private readonly gifService: GifsService,
    private readonly route: ActivatedRoute,
    private readonly destroy$: DestroyRef,
    private readonly snackBar: MatSnackBar,
    private readonly fileService: FileService
  ) {}

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntilDestroyed(this.destroy$))
      .subscribe((params) => {
        const id = params['id'];
        if (id) {
          this.getGif(id);
        }
      });
  }

  getGif(id: string) {
    this.loading.set(true);

    this.gifService
      .getById(id)
      .pipe(
        map((res) => res.data),
        catchError(() => []),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroy$)
      )
      .subscribe((res) => {
        if (res) {
          this.gif.set(res);
        }
      });
  }

  copyLink(url: string) {
    this.fileService.copyToClipboard(url);
  }

  downloadGif(url: string, title: string) {
    this.fileService.downloadFile(url, title);
  }

  goToExternal(url: string) {
    window.open(url, '_blank');
  }
}
