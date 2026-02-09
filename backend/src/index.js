import express from 'express';
import dotenv from 'dotenv';

import { connectDB } from '../lib/db.js';

dotenv.config();
import authRoutes from '../routes/auth.routes.js';

const app = express();

const port = process.env.PORT 
app.use('/api/auth', authRoutes) 
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB();
});