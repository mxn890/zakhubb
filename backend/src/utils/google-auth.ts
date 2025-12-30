import { OAuth2Client } from 'google-auth-library';

// Initialize OAuth2 client
const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  `${process.env.FRONTEND_URL || 'http://localhost:5173'}/auth/google/callback`
);

export interface GoogleUserInfo {
  email: string;
  name: string;
  picture?: string;
  sub: string; // Google ID
}

// Verify Google OAuth token
export const verifyGoogleToken = async (token: string): Promise<GoogleUserInfo> => {
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    
    const payload = ticket.getPayload();
    
    if (!payload) {
      throw new Error('Invalid token payload');
    }
    
    return {
      email: payload.email!,
      name: payload.name!,
      picture: payload.picture,
      sub: payload.sub
    };
  } catch (error) {
    console.error('Google token verification error:', error);
    throw new Error('Failed to verify Google token');
  }
};

// Get Google OAuth URL
export const getGoogleAuthUrl = (): string => {
  const scopes = [
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/userinfo.profile'
  ];
  
  return client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent'
  });
};

// Exchange authorization code for tokens
export const getGoogleTokens = async (code: string) => {
  const { tokens } = await client.getToken(code);
  return tokens;
};

