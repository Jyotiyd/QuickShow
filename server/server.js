import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
import { clerkMiddleware } from '@clerk/express';
import { serve } from 'inngest/express';
import { inngest, functions } from './inngest/index.js';
import serverless from 'serverless-http';

const app = express();

// Connect DB (for serverless, usually done per invocation)
await connectDB();

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

// API routes
app.get('/', (req, res) => res.send('Server is now live'));
app.use('/api/inngest', serve({ client: inngest, functions }));

// Export as serverless handler
export default app;
export const handler = serverless(app);
