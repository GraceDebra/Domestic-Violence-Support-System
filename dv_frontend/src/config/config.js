const config = {
  development: {
    CHAT_API_BASE_URL: 'http://localhost:5000',
    RISK_ASSESSMENT_API_BASE_URL: 'http://localhost:5001'
  },
  production: {
    CHAT_API_BASE_URL: 'https://your-chat-api-domain.com',
    RISK_ASSESSMENT_API_BASE_URL: 'https://your-risk-assessment-api-domain.com'
  }
};

const currentConfig = config[process.env.NODE_ENV] || config.development;

export default currentConfig;