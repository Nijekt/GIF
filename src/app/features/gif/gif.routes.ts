import { Routes } from '@angular/router';
import { GifListComponent } from './pages/gif-list/gif-list.component';
import { DetailsComponent } from './pages/details/details.component';

export const routes: Routes = [
  {
    path: '',
    component: GifListComponent,
  },
  {
    path: 'gif/:id',
    component: DetailsComponent,
  },
];
