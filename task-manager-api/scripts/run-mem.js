const { MongoMemoryServer } = require('mongodb-memory-server');

async function start() {
  console.log('Starting In-Memory MongoDB Server for live testing...');
  const mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  console.log(`In-Memory MongoDB started at: ${mongoUri}`);

  process.env.MONGO_URI = mongoUri;

  // Load the main server module to start listening
  require('../server');
}

start().catch((err) => {
  console.error('Failed to start development server:', err);
  process.exit(1);
});
