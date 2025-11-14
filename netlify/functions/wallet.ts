import { Handler } from '@netlify/functions';

interface DepositRequest {
  amount: number;
  method: string;
  userId: string;
}

interface WithdrawRequest {
  amount: number;
  method: string;
  address: string;
  userId: string;
}

const handler: Handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const path = event.path.replace('/.netlify/functions/wallet', '');

  try {
    if (event.httpMethod === 'POST') {
      const body = JSON.parse(event.body || '{}');

      // Deposit endpoint
      if (path === '/deposit') {
        const { amount, method, userId } = body as DepositRequest;

        if (!amount || !method || !userId) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ error: 'Amount, method, and userId required' }),
          };
        }

        const transaction = {
          id: Date.now().toString(),
          userId,
          type: 'deposit',
          amount,
          method,
          status: 'completed',
          timestamp: new Date().toISOString(),
        };

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true, transaction }),
        };
      }

      // Withdraw endpoint
      if (path === '/withdraw') {
        const { amount, method, address, userId } = body as WithdrawRequest;

        if (!amount || !method || !address || !userId) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ error: 'All fields required' }),
          };
        }

        const transaction = {
          id: Date.now().toString(),
          userId,
          type: 'withdrawal',
          amount,
          method,
          address,
          status: 'pending',
          timestamp: new Date().toISOString(),
        };

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true, transaction }),
        };
      }
    }

    // Get transactions
    if (event.httpMethod === 'GET' && path.startsWith('/transactions/')) {
      const userId = path.replace('/transactions/', '');
      
      const mockTransactions = [
        {
          id: '1',
          userId,
          type: 'deposit',
          amount: 500,
          method: 'card',
          status: 'completed',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: '2',
          userId,
          type: 'withdrawal',
          amount: 200,
          method: 'crypto',
          status: 'completed',
          timestamp: new Date(Date.now() - 172800000).toISOString(),
        },
      ];

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, transactions: mockTransactions }),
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
