import { Handler } from '@netlify/functions';

interface LoginRequest {
  email?: string;
  phone?: string;
  password?: string;
  otp?: string;
  provider?: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
  referralCode?: string;
}

const handler: Handler = async (event) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  // Only accept POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  const path = event.path.replace('/.netlify/functions/auth', '');
  
  try {
    const body = JSON.parse(event.body || '{}');

    // Login endpoint
    if (path === '/login') {
      const { email, password } = body as LoginRequest;
      
      if (!email || !password) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Email and password required' }),
        };
      }

      const isAdmin = email.toLowerCase() === 'admin@betgold.com';
      const user = {
        id: '1',
        email,
        name: isAdmin ? 'Admin User' : 'Demo User',
        balance: isAdmin ? 10000 : 1000,
        currency: 'USD',
        kycStatus: isAdmin ? 'approved' : 'pending',
        referralCode: isAdmin ? 'ADMIN000' : 'DEMO123',
        role: isAdmin ? 'admin' : 'user',
        token: `mock-jwt-token-${Date.now()}`,
      };

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, user }),
      };
    }

    // Phone login endpoint
    if (path === '/login/phone') {
      const { phone, otp } = body as LoginRequest;
      
      if (!phone || !otp) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Phone and OTP required' }),
        };
      }

      const user = {
        id: '2',
        phone,
        name: 'Phone User',
        balance: 500,
        currency: 'USD',
        kycStatus: 'pending',
        referralCode: 'PHONE456',
        role: 'user',
        token: `mock-jwt-token-${Date.now()}`,
      };

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, user }),
      };
    }

    // Social login endpoint
    if (path === '/login/social') {
      const { provider } = body as LoginRequest;
      
      if (!provider) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Provider required' }),
        };
      }

      const user = {
        id: '3',
        email: `user@${provider}.com`,
        name: `${provider} User`,
        balance: 750,
        currency: 'USD',
        kycStatus: 'approved',
        referralCode: 'SOCIAL789',
        role: 'user',
        token: `mock-jwt-token-${Date.now()}`,
      };

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, user }),
      };
    }

    // Register endpoint
    if (path === '/register') {
      const { email, password, name } = body as RegisterRequest;
      
      if (!email || !password || !name) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Email, password, and name required' }),
        };
      }

      const user = {
        id: Date.now().toString(),
        email,
        name,
        balance: 100,
        currency: 'USD',
        kycStatus: 'pending',
        referralCode: Math.random().toString(36).substring(7).toUpperCase(),
        role: 'user',
        token: `mock-jwt-token-${Date.now()}`,
      };

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({ success: true, user }),
      };
    }

    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ error: 'Endpoint not found' }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error', message: String(error) }),
    };
  }
};

export { handler };
