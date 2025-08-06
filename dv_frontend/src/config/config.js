const config = {
  development: {
    CHAT_API_BASE_URL: 'http://localhost:5000',
    RISK_ASSESSMENT_API_BASE_URL: 'http://localhost:5001'
  },
  production: {
    CHAT_API_BASE_URL: 'https://dv-chatbot.onrender.com',
    RISK_ASSESSMENT_API_BASE_URL: 'https://dvss-backend.onrender.com'
  }
};

const currentConfig = config[process.env.NODE_ENV] || config.development;

export default currentConfig;