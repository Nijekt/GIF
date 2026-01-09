import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.main';
import { Observable } from 'rxjs';
import { IResponse } from '../../core/interfaces/response.interface';
import { IGif } from '../interfaces/gifs.interfaces';

@Injectable({
  providedIn: 'root',
})
export class GifsService {
  http$ = inject(HttpClient);

  trending(
    limit: number = 25,
    offset: number = 0
  ): Observable<IResponse<IGif[]>> {
    return this.http$.get<IResponse<IGif[]>>(
      `${environment.apiUrl}/trending?limit=${limit}&offset=${offset}`
    );
  }

  search(q: string, limit: number = 25): Observable<IResponse<IGif[]>> {
    return this.http$.get<IResponse<IGif[]>>(
      `${environment.apiUrl}/search?q=${q}&limit=${limit}`
    );
  }

  getById(id: string): Observable<IResponse<IGif>> {
    return this.http$.get<IResponse<IGif>>(`${environment.apiUrl}/${id}`);
  }

  getRandom(): Observable<IResponse<IGif>> {
    return this.http$.get<IResponse<IGif>>(`${environment.apiUrl}/random`);
  }
}
