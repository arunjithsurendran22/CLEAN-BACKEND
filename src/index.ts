import express from 'express';
import expressConfig from './frameworks/web-server/express';
import routes from './frameworks/web-server/routes/routes';
import config from './config/config';
import serverConfig from './frameworks/web-server/server';
import errorMiddleware from './frameworks/web-server/error-middleware';
import connection from './frameworks/database/mongodb/connection';
import mongoose from 'mongoose';

const app = express();

// Configure express app
expressConfig(app);

// Routes for each endpoint
routes(app);

// Database connection
connection(mongoose, config).connectToMongo();

// Use the error handling middleware
app.use(errorMiddleware); 

// Start server
serverConfig(app, config).startServer();

// Initialize schedular
//any schedular functions
