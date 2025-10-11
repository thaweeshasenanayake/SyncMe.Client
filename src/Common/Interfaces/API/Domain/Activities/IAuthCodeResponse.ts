export interface IAuthCodeResponse {
  code: string;
  scope: string;
  state?: string;
}
