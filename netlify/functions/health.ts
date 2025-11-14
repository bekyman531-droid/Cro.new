import { Handler } from '@netlify/functions';

const handler: Handler = async () => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      status: 'ok',
      message: 'BetGold API is running',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
    }),
  };
};

export { handler };
