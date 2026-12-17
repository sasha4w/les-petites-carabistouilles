export interface IResponse {
  statusCode: number;
  body: unknown;
  headers?: Record<string, string>;
}
