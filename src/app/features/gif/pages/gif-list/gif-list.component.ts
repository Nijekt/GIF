import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  signal,
} from '@angular/core';
import { GifsService } from '../../../../shared/services/gifs.service';
import { catchError, debounceTime, finalize, map } from 'rxjs';
import { IGif } from '../../../../shared/interfaces/gifs.interfaces';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInput, MatFormField } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { GifCardComponent } from '../../components/gif-card/gif-card.component';

@Component({
  selector: 'app-gif-list',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    MatFormField,
    MatProgressSpinner,
    GifCardComponent,
  ],
  templateUrl: './gif-list.component.html',
  styleUrl: './gif-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifListComponent implements OnInit {
  gif = signal<IGif[]>([]);

  loading = signal(false);

  offset = 0;
  limit = 20;

  searchControl = new FormControl<string | null>(null);

  constructor(
    private readonly gifService: GifsService,
    private readonly destroy$: DestroyRef,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadTrending();

    this.searchControl.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroy$))
      .subscribe((value) => {
        if (value) {
          this.search(value);
        } else {
          this.gif.set([]);
          this.loadTrending();
        }
      });
  }

  loadTrending(): void {
    this.loading.set(true);

    this.gifService
      .trending(this.limit, this.offset)
      .pipe(
        map((res) => res.data),
        catchError(() => []),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroy$)
      )
      .subscribe((res) => {
        if (res) {
          this.gif.update((prev) => [...prev, ...res]);
          this.offset += res.length;
        }
      });
  }

  loadMore(): void {
    if (!this.loading()) {
      this.loadTrending();
    }
  }

  onGifClick(gif: IGif) {
    this.router.navigate(['gif', gif.id]);
  }

  search(values: string): void {
    this.offset = 0;
    this.gifService
      .search(values, this.limit)
      .pipe(
        map((res) => res.data),
        catchError(() => []),
        takeUntilDestroyed(this.destroy$)
      )
      .subscribe((res) => {
        if (res) {
          this.gif.set(res);
        }
      });
  }

  openRandom(): void {
    this.gifService.getRandom().subscribe((res) => this.onGifClick(res.data));
  }
}
