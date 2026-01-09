export interface IResponse<T> {
  pagination: IPagination;
  meta: IMeta;
  data: T;
}

export interface IPagination {
  total_count: number;
  count: number;
  offset: number;
}

export interface IMeta {
  status: number;
  msg: string;
}
