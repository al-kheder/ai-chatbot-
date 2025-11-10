import dotenv from 'dotenv';
import type { Request, Response } from 'express';
import express from 'express';
import router from './route';

/* App Setup */

dotenv.config();

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies
app.use(router);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
