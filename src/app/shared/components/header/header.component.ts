import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
  MatOption,
} from '@angular/material/autocomplete';
import { MatInput, MatFormField, MatLabel } from '@angular/material/input';
import { IGif } from '../../interfaces/gifs.interfaces';
import { GifsService } from '../../services/gifs.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, catchError, debounceTime } from 'rxjs';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    MatInput,
    MatFormField,
    MatAutocompleteModule,
    MatOption,
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  gifs = signal<IGif[]>([]);

  constructor(
    private readonly gifService: GifsService,
    private readonly destroy$: DestroyRef,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  searchControl = new FormControl<string | null>(null);

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroy$))
      .subscribe((value) => {
        if (value) {
          this.search(value);
        }
      });
  }

  search(values: string): void {
    this.gifService
      .search(values, 5)
      .pipe(
        map((res) => res.data),
        catchError(() => []),
        takeUntilDestroyed(this.destroy$)
      )
      .subscribe((res) => {
        if (res) {
          this.gifs.set(res);
        }
      });
  }

  onGifSelected(event: MatAutocompleteSelectedEvent): void {
    const gif = event.option.value;

    this.searchControl.setValue(gif.title, { emitEvent: false });

    this.router.navigate(['/gif', gif.id], { relativeTo: this.route.root });
  }
}
