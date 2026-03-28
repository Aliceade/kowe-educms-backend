require('dotenv').config();
const app = require('./src/app');
const { testConnection } = require('./src/config/database');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const startServer = async () => {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`🚀 KOWE EduCMS running on port ${PORT}`);
  });
};

startServer();