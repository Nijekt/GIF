import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { IGif } from '../../../../shared/interfaces/gifs.interfaces';

@Component({
  selector: 'app-gif-card',
  imports: [],
  templateUrl: './gif-card.component.html',
  styleUrl: './gif-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifCardComponent {
  @Input({ required: true }) gif!: IGif;

  @Output() gifClick = new EventEmitter<IGif>();

  onGifClick(gif: IGif) {
    this.gifClick.emit(gif);
  }
}
