export type ResponseApi<T> = T & {
  total: number;
  skip: number;
  limit: number;
};
