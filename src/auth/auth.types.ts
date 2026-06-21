export interface GenerateTokenRequest {
  client_id: string;
  secret: string;
}

export interface TokenResponse {
  token: string;
  client_id: string;
  expires_at: string;
}

export interface ValidateTokenRequest {
  token: string;
}

export interface ValidateTokenResponse {
  message: 'SUCCESS';
  status: 'AUTHORIZED';
}
