
import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

function validateEnv() {
  const required = ['MONGODB_URI', 'JWT_SECRET', 'CLIENT_URL'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }
}

validateEnv();

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(
        `CloudDesk backend listening on http://localhost:${port}`
      );
    });
  })
  .catch((error) => {
    console.error(`Unable to start CloudDesk backend: ${error.message}`);
    process.exit(1);
  });
